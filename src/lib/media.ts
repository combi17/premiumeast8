export const MAX_IMAGE_BYTES = 12 * 1024 * 1024;
export const MAX_VIDEO_BYTES = 80 * 1024 * 1024;
export const MAX_PROPERTY_IMAGES = 20;
export const MAX_PROPERTY_VIDEOS = 6;
export const MEDIA_PREFIX = "/api/media/";
export const IMAGE_MEDIA_KEY = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}\.webp$/;
export const VIDEO_MEDIA_KEY = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}\.mp4$/;
export const MEDIA_KEY = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}\.(?:webp|mp4)$/;

export function isVideoMediaUrl(url: string): boolean {
  return url.startsWith(MEDIA_PREFIX) && VIDEO_MEDIA_KEY.test(url.slice(MEDIA_PREFIX.length));
}
