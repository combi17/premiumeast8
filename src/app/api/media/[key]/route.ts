import { GetObjectCommand, NoSuchKey } from "@aws-sdk/client-s3";
import { and, eq, sql } from "drizzle-orm";
import { MEDIA_KEY, MEDIA_PREFIX } from "@/lib/media";
import { adminSession } from "@/server/auth";
import { db } from "@/server/db";
import { advisorProfile, articles, properties } from "@/server/db/schema";
import { storage } from "@/server/storage";

export async function GET(_request: Request, { params }: RouteContext<"/api/media/[key]">) {
  const { key } = await params;
  const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
  if (!MEDIA_KEY.test(key)) return new Response(null, { status: 404, headers });

  const url = MEDIA_PREFIX + key;
  const [property, article, advisor] = await Promise.all([
    db().select({ id: properties.id }).from(properties).where(and(eq(properties.published, true),
      sql`${properties.content} -> 'images' ? ${url}`)).limit(1),
    db().select({ id: articles.id }).from(articles).where(and(eq(articles.published, true),
      sql`${articles.content} ->> 'coverImage' = ${url}`)).limit(1),
    db().select({ id: advisorProfile.id }).from(advisorProfile).where(eq(advisorProfile.photo, url)).limit(1),
  ]);
  if (!property.length && !article.length && !advisor.length && !await adminSession()) {
    return new Response(null, { status: 404, headers });
  }

  const target = storage();
  if (!target) return new Response(null, { status: 503, headers });
  try {
    const image = await target.client.send(new GetObjectCommand({ Bucket: target.bucket, Key: key }), {
      abortSignal: AbortSignal.timeout(10000),
    });
    return new Response(image.Body?.transformToWebStream(), {
      headers: { ...headers, "Content-Type": "image/webp" },
    });
  } catch (error) {
    return new Response(null, { status: error instanceof NoSuchKey ? 404 : 503, headers });
  }
}
