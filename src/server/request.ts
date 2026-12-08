import "server-only";
import { siteOrigin } from "./site-url";

export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const railwayDomain = process.env.RAILWAY_PUBLIC_DOMAIN;
  return origin === (siteOrigin() ?? new URL(request.url).origin)
    || Boolean(railwayDomain && origin === `https://${railwayDomain}`);
}

export async function readBody(request: Request, limit: number) {
  if (Number(request.headers.get("content-length")) > limit) return null;
  const reader = request.body?.getReader();
  if (!reader) return Buffer.alloc(0);

  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    for (let result = await reader.read(); !result.done; result = await reader.read()) {
      size += result.value.byteLength;
      if (size > limit) {
        await reader.cancel();
        return null;
      }
      chunks.push(result.value);
    }
    return Buffer.concat(chunks, size);
  } finally {
    reader.releaseLock();
  }
}
