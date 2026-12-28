"use server";

import { randomUUID } from "node:crypto";
import { eq, inArray } from "drizzle-orm";
import { refresh, updateTag } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { INQUIRY_STATUSES, type PriceBasis } from "@/data/content";
import { articleBodyImages } from "@/lib/article-blocks";
import { MEDIA_PREFIX } from "@/lib/media";
import { adminSession, createSession, endSession } from "@/server/auth";
import { ADVISOR_TAG, ARTICLE_TAG, PROPERTY_TAG } from "@/server/content";
import { db } from "@/server/db";
import { adminUsers, advisorProfile, articles, inquiries, mediaAssets, properties } from "@/server/db/schema";
import { notifyAdvisor } from "@/server/inquiry-email";
import { verifyPassword } from "@/server/password.mjs";
import { clientAddress, takeAttempt } from "@/server/rate-limit";
import { advisorInput, articleInput, propertyInput } from "@/server/validation";

const signedOut = { error: "Your session ended. Reload the page and sign in again." };
const invalidId = { error: "This record could not be found." };
const saveFailed = { error: "The change could not be saved. Try again." };
const loginInput = z.object({ email: z.email().max(254), password: z.string().min(1).max(200) });

export async function signIn(_previous: { error: string }, form: FormData) {
  const credentials = loginInput.safeParse({
    email: String(form.get("email") ?? "").trim().toLowerCase(),
    password: form.get("password"),
  });
  const rejected = { error: "Incorrect email or password." };
  if (!credentials.success) return rejected;

  try {
    const { email, password } = credentials.data;
    const requestHeaders = await headers();
    if (!await takeAttempt("admin-ip", clientAddress(requestHeaders), 15, 15)
      || !await takeAttempt("admin-account", email, 8, 15)) {
      return { error: "Too many sign-in attempts. Try again in 15 minutes." };
    }

    const [user] = await db().select().from(adminUsers).where(eq(adminUsers.email, email)).limit(1);
    if (!await verifyPassword(password, user?.passwordHash) || !user) return rejected;
    await createSession(user.id, user.passwordHash);
  } catch {
    return { error: "Sign-in is temporarily unavailable." };
  }
  redirect("/admin");
}

export async function signOut() {
  await endSession();
  redirect("/admin");
}

function validationError(error: z.ZodError) {
  const issue = error.issues[0];
  return { error: `${issue.path.join(".") || "Form"} — ${issue.message}` };
}

function writeError(error: unknown) {
  const cause = error instanceof Error ? error.cause : undefined;
  return cause && typeof cause === "object" && "code" in cause && cause.code === "23505"
    ? { error: "That URL slug is already in use." }
    : saveFailed;
}

async function knownImages(urls: string[]) {
  const keys = [...new Set(urls.map((url) => url.slice(MEDIA_PREFIX.length)))];
  if (!keys.length) return true;
  const rows = await db().select({ key: mediaAssets.key }).from(mediaAssets).where(inArray(mediaAssets.key, keys));
  return keys.length === rows.length;
}

export async function saveProperty(input: unknown) {
  if (!await adminSession()) return signedOut;
  const form = propertyInput.safeParse(input);
  if (!form.success) return validationError(form.error);

  const { id, slug, published, referenceCode, ...rawContent } = form.data;
  const isOffice = rawContent.propertyType === "commercial";
  const isVariableOffice = isOffice && Boolean(rawContent.variableSize);
  const usableAreaOptions = isVariableOffice ? rawContent.usableAreaOptions : undefined;
  const isMonthlyPerUnit = isOffice && rawContent.transactionType === "rent";
  const priceBasis: PriceBasis | undefined = isMonthlyPerUnit
    ? "per_unit"
    : rawContent.transactionType === "sale" && rawContent.priceBasis === "per_unit"
      ? "per_unit"
      : undefined;
  const priceEur = isMonthlyPerUnit
    ? Math.round(rawContent.priceEur * 10) / 10
    : rawContent.priceEur;
  const content = {
    ...rawContent,
    titleRo: rawContent.titleRo || undefined,
    descriptionRo: rawContent.descriptionRo || undefined,
    fullDescriptionRo: rawContent.fullDescriptionRo?.length ? rawContent.fullDescriptionRo : undefined,
    featuresRo: rawContent.featuresRo?.length ? rawContent.featuresRo : undefined,
    priceEur,
    priceBasis,
    rooms: isOffice ? 0 : rawContent.rooms,
    bathrooms: isOffice ? 0 : rawContent.bathrooms,
    usableArea: usableAreaOptions?.length ? usableAreaOptions[0] : rawContent.usableArea,
    variableSize: isVariableOffice ? true : undefined,
    usableAreaOptions,
    videos: rawContent.videos?.length ? rawContent.videos : undefined,
  };
  try {
    if (!await knownImages([...content.images, ...(content.videos ?? [])])) {
      return { error: "One of these media files is missing. Upload it again." };
    }
    const recordId = id ?? randomUUID();
    const values = {
      slug, published, updatedAt: new Date(),
      content: { ...content, referenceCode: referenceCode || "PE-" + recordId.slice(0, 8).toUpperCase() },
    };
    if (id) {
      const rows = await db().update(properties).set(values).where(eq(properties.id, id)).returning({ id: properties.id });
      if (!rows.length) return invalidId;
    } else {
      await db().insert(properties).values({ id: recordId, ...values });
    }
  } catch (error) {
    return writeError(error);
  }
  updateTag(PROPERTY_TAG);
  return {};
}

export async function saveArticle(input: unknown) {
  if (!await adminSession()) return signedOut;
  const form = articleInput.safeParse(input);
  if (!form.success) return validationError(form.error);

  const { id, slug, published, ...content } = form.data;
  try {
    if (content.coverImage && !await knownImages([content.coverImage])) {
      return { error: "The cover image is missing. Upload it again." };
    }
    if (!await knownImages(articleBodyImages([...content.content, ...(content.contentRo ?? [])]))) {
      return { error: "A photo in the article body is missing. Upload it again." };
    }
    const values = { slug, published, updatedAt: new Date(), content };
    if (id) {
      const rows = await db().update(articles).set(values).where(eq(articles.id, id)).returning({ id: articles.id });
      if (!rows.length) return invalidId;
    } else {
      await db().insert(articles).values({ id: randomUUID(), ...values });
    }
  } catch (error) {
    return writeError(error);
  }
  updateTag(ARTICLE_TAG);
  return {};
}

export async function deleteContent(type: "property" | "article", id: string) {
  if (!await adminSession()) return signedOut;
  if (!z.uuid().safeParse(id).success || (type !== "property" && type !== "article")) return invalidId;
  const table = type === "property" ? properties : articles;

  try {
    await db().delete(table).where(eq(table.id, id));
  } catch {
    return saveFailed;
  }
  updateTag(type === "property" ? PROPERTY_TAG : ARTICLE_TAG);
  return {};
}

export async function saveAdvisor(input: unknown) {
  if (!await adminSession()) return signedOut;
  const form = advisorInput.safeParse(input);
  if (!form.success) return validationError(form.error);

  try {
    if (form.data.photo && !await knownImages([form.data.photo])) {
      return { error: "The advisor photo is missing. Upload it again." };
    }
    const values = { ...form.data, updatedAt: new Date() };
    await db().insert(advisorProfile).values({ id: 1, ...values })
      .onConflictDoUpdate({ target: advisorProfile.id, set: values });
  } catch {
    return saveFailed;
  }
  updateTag(ADVISOR_TAG);
  return {};
}

export async function setInquiryStatus(id: string, status: string) {
  if (!await adminSession()) return signedOut;
  const parsedStatus = z.enum(INQUIRY_STATUSES).safeParse(status);
  if (!z.uuid().safeParse(id).success || !parsedStatus.success) return invalidId;

  try {
    const rows = await db().update(inquiries).set({ status: parsedStatus.data, updatedAt: new Date() })
      .where(eq(inquiries.id, id)).returning({ id: inquiries.id });
    if (!rows.length) return invalidId;
  } catch {
    return saveFailed;
  }
  refresh();
  return {};
}

export async function retryInquiryNotification(id: string) {
  if (!await adminSession()) return signedOut;
  if (!z.uuid().safeParse(id).success) return invalidId;

  try {
    const [inquiry] = await db().select().from(inquiries).where(eq(inquiries.id, id)).limit(1);
    if (!inquiry) return invalidId;
    const result = await notifyAdvisor(inquiry);
    refresh();
    if (result === "unconfigured") return { error: "Set up inquiry email before retrying." };
    if (result === "failed") return { error: "The email provider did not accept the alert. Try again." };
    return {};
  } catch {
    return { error: "Could not retry the alert. Try again." };
  }
}
