import { GetObjectCommand, NoSuchKey } from "@aws-sdk/client-s3";
import { and, eq, or, sql } from "drizzle-orm";
import { MEDIA_KEY, MEDIA_PREFIX, VIDEO_MEDIA_KEY } from "@/lib/media";
import { adminSession } from "@/server/auth";
import { db } from "@/server/db";
import { advisorProfile, articles, properties } from "@/server/db/schema";
import { storage } from "@/server/storage";

const VALID_RANGE = /^bytes=\d*-\d*$/;

export async function GET(request: Request, { params }: RouteContext<"/api/media/[key]">) {
  const { key } = await params;
  const headers: Record<string, string> = {
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  };
  if (!MEDIA_KEY.test(key)) return new Response(null, { status: 404, headers });

  const isVideo = VIDEO_MEDIA_KEY.test(key);
  const url = MEDIA_PREFIX + key;
  const [property, article, advisor] = await Promise.all([
    db()
      .select({ id: properties.id })
      .from(properties)
      .where(
        and(
          eq(properties.published, true),
          or(
            sql`${properties.content} -> 'images' ? ${url}`,
            sql`${properties.content} -> 'videos' ? ${url}`
          )
        )
      )
      .limit(1),
    isVideo
      ? Promise.resolve([])
      : db()
          .select({ id: articles.id })
          .from(articles)
          .where(
            and(
              eq(articles.published, true),
              or(
                sql`${articles.content} ->> 'coverImage' = ${url}`,
                sql`strpos(${articles.content} ->> 'content', ${`(${url})`}) > 0`,
                sql`strpos(${articles.content} ->> 'contentRo', ${`(${url})`}) > 0`
              )
            )
          )
          .limit(1),
    isVideo
      ? Promise.resolve([])
      : db().select({ id: advisorProfile.id }).from(advisorProfile).where(eq(advisorProfile.photo, url)).limit(1),
  ]);
  if (!property.length && !article.length && !advisor.length && !await adminSession()) {
    return new Response(null, { status: 404, headers });
  }

  const target = storage();
  if (!target) return new Response(null, { status: 503, headers });

  const rawRange = isVideo ? request.headers.get("range")?.trim() : undefined;
  const range = rawRange && VALID_RANGE.test(rawRange) ? rawRange : undefined;

  try {
    const object = await target.client.send(
      new GetObjectCommand({
        Bucket: target.bucket,
        Key: key,
        ...(range ? { Range: range } : {}),
      }),
      { abortSignal: AbortSignal.timeout(isVideo ? 30000 : 10000) }
    );

    const responseHeaders: Record<string, string> = {
      ...headers,
      "Content-Type": isVideo ? "video/mp4" : "image/webp",
    };
    if (isVideo) {
      responseHeaders["Accept-Ranges"] = "bytes";
    }
    if (typeof object.ContentLength === "number") {
      responseHeaders["Content-Length"] = String(object.ContentLength);
    }
    if (object.ContentRange) {
      responseHeaders["Content-Range"] = object.ContentRange;
    }

    return new Response(object.Body?.transformToWebStream(), {
      status: range && object.ContentRange ? 206 : 200,
      headers: responseHeaders,
    });
  } catch (error) {
    const statusCode =
      error instanceof NoSuchKey
        ? 404
        : error && typeof error === "object" && "$metadata" in error
          && typeof (error as { $metadata?: { httpStatusCode?: number } }).$metadata?.httpStatusCode === "number"
          && (error as { $metadata: { httpStatusCode: number } }).$metadata.httpStatusCode === 416
          ? 416
          : 503;
    return new Response(null, { status: statusCode, headers });
  }
}
