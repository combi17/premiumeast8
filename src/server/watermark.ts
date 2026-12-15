import "server-only";
import { execFile } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import sharp from "sharp";

const execFileAsync = promisify(execFile);
const requireFromHere = createRequire(import.meta.url);

let assetCache: Promise<{ emblem: Buffer; wordmark: Buffer }> | undefined;
let videoStripCache: Promise<Buffer> | undefined;

function loadBrandAssets() {
  assetCache ??= Promise.all([
    readFile(path.join(process.cwd(), "public/images/logo-emblem.png")),
    readFile(path.join(process.cwd(), "public/images/logo-wordmark.png")),
  ]).then(([emblem, wordmark]) => ({ emblem, wordmark }));
  return assetCache;
}

async function createTintedLayer(
  alphaMask: Buffer,
  width: number,
  height: number,
  rgb: { r: number; g: number; b: number },
  opacity: number,
  blurSigma?: number
) {
  let alpha = sharp(alphaMask, { raw: { width, height, channels: 1 } });
  if (blurSigma) {
    alpha = alpha.blur(blurSigma);
  }
  const scaledAlpha = await alpha
    .linear(opacity, 0)
    .toColourspace("b-w")
    .raw()
    .toBuffer();

  return sharp({
    create: {
      width,
      height,
      channels: 3,
      background: rgb,
    },
  })
    .joinChannel(scaledAlpha, { raw: { width, height, channels: 1 } })
    .png()
    .toBuffer();
}

/**
 * Composites three subtle horizontal Premium East8 lockups across the midline
 * of a property photograph so the image stays clean and editorial while being
 * difficult to crop or reuse without attribution.
 */
export async function applyPropertyWatermark(imageBuffer: Buffer): Promise<Buffer> {
  const base = sharp(imageBuffer);
  const { width, height } = await base.metadata();
  if (!width || !height || width < 180 || height < 120) {
    return imageBuffer;
  }

  const { emblem, wordmark } = await loadBrandAssets();

  // Scale lockup cleanly for both landscape architectural plates and portrait shots
  const lockupWidth = Math.max(
    96,
    Math.min(310, Math.round(Math.min(width * 0.165, height * 0.3)))
  );
  const emblemSize = Math.max(20, Math.round(lockupWidth * 0.22));
  const gap = Math.max(6, Math.round(lockupWidth * 0.055));
  const wordmarkMaxWidth = lockupWidth - emblemSize - gap;

  const [emblemBuf, wordmarkRes] = await Promise.all([
    sharp(emblem)
      .resize({ width: emblemSize, height: emblemSize, fit: "inside" })
      .ensureAlpha()
      .toBuffer(),
    sharp(wordmark)
      .resize({
        width: wordmarkMaxWidth,
        height: Math.round(emblemSize * 0.92),
        fit: "inside",
      })
      .ensureAlpha()
      .toBuffer({ resolveWithObject: true }),
  ]);

  const emblemMeta = await sharp(emblemBuf).metadata();
  const ew = emblemMeta.width ?? emblemSize;
  const eh = emblemMeta.height ?? emblemSize;
  const ww = wordmarkRes.info.width;
  const wh = wordmarkRes.info.height;

  const pad = 8;
  const stampW = ew + gap + ww + pad * 2;
  const stampH = Math.max(eh, wh) + pad * 2;

  const combinedMask = await sharp({
    create: {
      width: stampW,
      height: stampH,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([
      {
        input: emblemBuf,
        left: pad,
        top: Math.round((stampH - eh) / 2),
      },
      {
        input: wordmarkRes.data,
        left: pad + ew + gap,
        top: Math.round((stampH - wh) / 2),
      },
    ])
    .extractChannel("alpha")
    .raw()
    .toBuffer();

  const [shadowLayer, inkLayer] = await Promise.all([
    createTintedLayer(combinedMask, stampW, stampH, { r: 10, g: 12, b: 12 }, 0.36, 2.4),
    createTintedLayer(combinedMask, stampW, stampH, { r: 255, g: 255, b: 255 }, 0.54),
  ]);

  const stamp = await sharp({
    create: {
      width: stampW,
      height: stampH + 2,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([
      { input: shadowLayer, left: 0, top: 2 },
      { input: inkLayer, left: 0, top: 0 },
    ])
    .png()
    .toBuffer();

  const centerY = Math.round((height - (stampH + 2)) / 2);
  const centers = [0.17, 0.5, 0.83];
  const composites = centers
    .map((ratio) => ({
      input: stamp,
      left: Math.round(width * ratio - stampW / 2),
      top: centerY,
    }))
    .filter(({ left }) => left >= 0 && left + stampW <= width);

  if (!composites.length) return imageBuffer;

  return sharp(imageBuffer)
    .composite(composites)
    .webp({ quality: 84 })
    .toBuffer();
}

function resolveFfmpegPath(): string {
  if (process.env.FFMPEG_PATH) return process.env.FFMPEG_PATH;
  try {
    const bundled = requireFromHere("ffmpeg-static") as string | null;
    if (bundled) return bundled;
  } catch {
    // Fall back to system ffmpeg in PATH
  }
  return "ffmpeg";
}

async function createVideoWatermarkStrip(): Promise<Buffer> {
  videoStripCache ??= (async () => {
    const { emblem, wordmark } = await loadBrandAssets();
    const stripWidth = 1600;
    const lockupWidth = 264;
    const emblemSize = Math.round(lockupWidth * 0.22);
    const gap = Math.round(lockupWidth * 0.055);
    const wordmarkMaxWidth = lockupWidth - emblemSize - gap;

    const [emblemBuf, wordmarkRes] = await Promise.all([
      sharp(emblem)
        .resize({ width: emblemSize, height: emblemSize, fit: "inside" })
        .ensureAlpha()
        .toBuffer(),
      sharp(wordmark)
        .resize({
          width: wordmarkMaxWidth,
          height: Math.round(emblemSize * 0.92),
          fit: "inside",
        })
        .ensureAlpha()
        .toBuffer({ resolveWithObject: true }),
    ]);

    const emblemMeta = await sharp(emblemBuf).metadata();
    const ew = emblemMeta.width ?? emblemSize;
    const eh = emblemMeta.height ?? emblemSize;
    const ww = wordmarkRes.info.width;
    const wh = wordmarkRes.info.height;

    const pad = 8;
    const stampW = ew + gap + ww + pad * 2;
    const stampH = Math.max(eh, wh) + pad * 2;

    const combinedMask = await sharp({
      create: {
        width: stampW,
        height: stampH,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      },
    })
      .composite([
        { input: emblemBuf, left: pad, top: Math.round((stampH - eh) / 2) },
        { input: wordmarkRes.data, left: pad + ew + gap, top: Math.round((stampH - wh) / 2) },
      ])
      .extractChannel("alpha")
      .raw()
      .toBuffer();

    const [shadowLayer, inkLayer] = await Promise.all([
      createTintedLayer(combinedMask, stampW, stampH, { r: 10, g: 12, b: 12 }, 0.36, 2.4),
      createTintedLayer(combinedMask, stampW, stampH, { r: 255, g: 255, b: 255 }, 0.54),
    ]);

    const stamp = await sharp({
      create: {
        width: stampW,
        height: stampH + 2,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      },
    })
      .composite([
        { input: shadowLayer, left: 0, top: 2 },
        { input: inkLayer, left: 0, top: 0 },
      ])
      .png()
      .toBuffer();

    const centers = [0.14, 0.5, 0.86];
    return sharp({
      create: {
        width: stripWidth,
        height: stampH + 2,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      },
    })
      .composite(
        centers.map((ratio) => ({
          input: stamp,
          left: Math.max(0, Math.min(stripWidth - stampW, Math.round(stripWidth * ratio - stampW / 2))),
          top: 0,
        }))
      )
      .png()
      .toBuffer();
  })();

  return videoStripCache;
}

/**
 * Burns the Premium East8 midline watermark strip directly into a property video
 * and outputs a web-optimized H.264 / AAC MP4 with faststart metadata.
 */
export async function applyPropertyVideoWatermark(videoBuffer: Buffer): Promise<Buffer> {
  const workDir = await mkdtemp(path.join(os.tmpdir(), "pe8-video-"));
  const inputPath = path.join(workDir, `${randomUUID()}.input`);
  const watermarkPath = path.join(workDir, "watermark.png");
  const outputPath = path.join(workDir, `${randomUUID()}.mp4`);

  try {
    const stripPng = await createVideoWatermarkStrip();
    await Promise.all([
      writeFile(inputPath, videoBuffer),
      writeFile(watermarkPath, stripPng),
    ]);

    const ffmpegPath = resolveFfmpegPath();
    const filterComplex =
      "[0:v]scale='if(gte(iw,ih),min(1920,iw),-2)':'if(gte(iw,ih),-2,min(1920,ih))',scale=trunc(iw/2)*2:trunc(ih/2)*2[base];" +
      "[1:v][base]scale2ref=w=main_w*0.86:h=ow/mdar[wm][base2];" +
      "[base2][wm]overlay=(W-w)/2:(H-h)/2[outv]";

    await execFileAsync(
      ffmpegPath,
      [
        "-y",
        "-i",
        inputPath,
        "-i",
        watermarkPath,
        "-filter_complex",
        filterComplex,
        "-map",
        "[outv]",
        "-map",
        "0:a?",
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-crf",
        "24",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        "128k",
        "-movflags",
        "+faststart",
        "-max_muxing_queue_size",
        "1024",
        outputPath,
      ],
      {
        timeout: 120_000,
        maxBuffer: 10 * 1024 * 1024,
      }
    );

    return await readFile(outputPath);
  } finally {
    await rm(workDir, { recursive: true, force: true }).catch(() => undefined);
  }
}
