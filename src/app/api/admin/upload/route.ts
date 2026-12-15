import { randomUUID } from "node:crypto";
import { DeleteObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import sharp from "sharp";
import { MAX_IMAGE_BYTES, MAX_VIDEO_BYTES, MEDIA_PREFIX } from "@/lib/media";
import { adminSession } from "@/server/auth";
import { db } from "@/server/db";
import { mediaAssets } from "@/server/db/schema";
import { isSameOrigin, readBody } from "@/server/request";
import { storage } from "@/server/storage";
import { applyPropertyVideoWatermark, applyPropertyWatermark } from "@/server/watermark";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return Response.json({ error: "Origin is not allowed." }, { status: 403 });
  if (!await adminSession()) return Response.json({ error: "Sign in again to upload media." }, { status: 401 });
  const target = storage();
  if (!target) return Response.json({ error: "Media storage is not configured." }, { status: 503 });

  const kind = new URL(request.url).searchParams.get("kind");

  if (kind === "property-video") {
    const body = await readBody(request, MAX_VIDEO_BYTES);
    if (body === null) {
      return Response.json({ error: "Choose a video under 80 MB." }, { status: 413 });
    }
    if (body.byteLength < 64) {
      return Response.json({ error: "Choose a valid MP4, MOV, or WebM video." }, { status: 415 });
    }

    let mp4: Buffer;
    try {
      mp4 = await applyPropertyVideoWatermark(body);
    } catch (error) {
      console.error("Video watermarking failed:", error);
      return Response.json(
        { error: "Could not process this video. Use an MP4, MOV, or WebM file under 80 MB." },
        { status: 415 }
      );
    }

    const key = `${randomUUID()}.mp4`;
    const object = { Bucket: target.bucket, Key: key };
    try {
      await target.client.send(
        new PutObjectCommand({ ...object, Body: mp4, ContentType: "video/mp4" }),
        { abortSignal: AbortSignal.timeout(60000) }
      );
      try {
        await db().insert(mediaAssets).values({ key });
      } catch (error) {
        await target.client.send(new DeleteObjectCommand(object), { abortSignal: AbortSignal.timeout(5000) })
          .catch(() => console.error("Could not clean up an unregistered upload."));
        throw error;
      }
      return Response.json({ url: MEDIA_PREFIX + key }, { status: 201 });
    } catch {
      return Response.json({ error: "Video upload failed. Try again." }, { status: 503 });
    }
  }

  const body = await readBody(request, MAX_IMAGE_BYTES);
  if (body === null) return Response.json({ error: "Choose an image under 12 MB." }, { status: 413 });

  let webp: Buffer;
  try {
    const image = sharp(body, { limitInputPixels: 60_000_000 });
    const meta = await image.metadata();
    const supported = meta.format === "jpeg" || meta.format === "png" || meta.format === "webp"
      || (meta.format === "heif" && meta.compression === "av1");
    if (!supported || (meta.pages ?? 1) > 1) throw new Error("Unsupported format");
    webp = await image.rotate().resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 }).toBuffer();
    if (kind === "property") {
      webp = await applyPropertyWatermark(webp);
    }
  } catch {
    return Response.json({ error: "Choose a still JPEG, PNG, WebP, or AVIF image." }, { status: 415 });
  }

  const key = `${randomUUID()}.webp`;
  const object = { Bucket: target.bucket, Key: key };
  try {
    await target.client.send(new PutObjectCommand({ ...object, Body: webp, ContentType: "image/webp" }), {
      abortSignal: AbortSignal.timeout(20000),
    });
    try {
      await db().insert(mediaAssets).values({ key });
    } catch (error) {
      await target.client.send(new DeleteObjectCommand(object), { abortSignal: AbortSignal.timeout(5000) })
        .catch(() => console.error("Could not clean up an unregistered upload."));
      throw error;
    }
    return Response.json({ url: MEDIA_PREFIX + key }, { status: 201 });
  } catch {
    return Response.json({ error: "Photo upload failed. Try again." }, { status: 503 });
  }
}
