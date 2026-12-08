import { and, eq } from "drizzle-orm";
import { db } from "@/server/db";
import { inquiries, properties } from "@/server/db/schema";
import { notifyAdvisor } from "@/server/inquiry-email";
import { clientAddress, takeAttempt } from "@/server/rate-limit";
import { isSameOrigin, readBody } from "@/server/request";
import { inquiryInput } from "@/server/validation";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return Response.json({ error: "Origin is not allowed." }, { status: 403 });

  let payload: unknown;
  try {
    const body = await readBody(request, 24 * 1024);
    if (!body) return Response.json({ error: "The inquiry is too large." }, { status: 413 });
    payload = JSON.parse(body.toString("utf8"));
  } catch {
    return Response.json({ error: "Enter the required inquiry details." }, { status: 400 });
  }

  const parsed = inquiryInput.safeParse(payload);
  if (!parsed.success) return Response.json({ error: "Check your name, email, and inquiry details." }, { status: 400 });
  const { id, kind, name, email, message, format, website } = parsed.data;
  const accepted = () => Response.json({ ok: true }, { status: 201 });
  if (website) return accepted();

  try {
    const [existing] = await db().select({ id: inquiries.id }).from(inquiries).where(eq(inquiries.id, id)).limit(1);
    if (existing) return accepted();
    if (!await takeAttempt("inquiry", clientAddress(request.headers), 8, 15)) {
      return Response.json({ error: "Too many inquiries. Try again in 15 minutes." }, { status: 429 });
    }

    const base = { id, kind, name, email, message, format };
    let values: typeof inquiries.$inferInsert;
    if (parsed.data.kind === "consultation") {
      values = { ...base, country: parsed.data.country, mandate: parsed.data.mandate };
    } else {
      const [property] = await db().select().from(properties)
        .where(and(eq(properties.id, parsed.data.propertyId), eq(properties.published, true))).limit(1);
      if (!property) return Response.json({ error: "This listing is no longer available for viewing requests." }, { status: 404 });
      values = { ...base, country: property.content.country, propertyId: property.id, propertyReference: property.content.referenceCode };
    }
    const [saved] = await db().insert(inquiries).values(values).onConflictDoNothing().returning();
    if (saved) {
      await notifyAdvisor(saved).catch(() => console.error("Could not update the inquiry notification status."));
    }
    return accepted();
  } catch {
    return Response.json({ error: "Your inquiry could not be saved. Try again." }, { status: 503 });
  }
}
