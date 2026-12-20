// Image manipulation — built on sharp (native, but a standard, well-vetted
// dependency with prebuilt binaries for all common platforms).

import { rgbToHex, rgbToHsl } from "@/tools/design/color-tools";
import sharp from "sharp";

export type ImageFormat = "jpeg" | "png" | "webp" | "avif";

const FORMAT_CONTENT_TYPE: Record<ImageFormat, string> = {
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
};

export function contentTypeForFormat(format: ImageFormat): string {
  return FORMAT_CONTENT_TYPE[format];
}

function assertFormat(format: string): asserts format is ImageFormat {
  if (!(format in FORMAT_CONTENT_TYPE)) {
    throw new Error(`format must be one of: ${Object.keys(FORMAT_CONTENT_TYPE).join(", ")}`);
  }
}

// Sharp only caps *input* pixel count by default (decompression-bomb
// protection) — nothing stops a caller from requesting an arbitrarily large
// *output* size from a tiny source image (e.g. upscale a 10x10 PNG to
// 50000x50000), which allocates gigabytes of raw pixel data server-side.
// Confirmed: a 10000x10000 output takes well under a second, so this cap is
// generous for real use while keeping worst-case memory bounded.
const MAX_DIMENSION = 10000;

function assertDimension(label: string, value: number) {
  if (value > MAX_DIMENSION) throw new Error(`${label} must be ${MAX_DIMENSION}px or smaller`);
}

// Encoder options that push each format as hard as it goes at the given
// quality — mozjpeg's encoder beats libjpeg at the same quality number,
// "effort" trades CPU time for a smaller file at no quality cost, and PNG's
// palette mode (indexed color) is the single biggest lever available for
// photographic PNGs, similar to what pngquant does.
function maxCompressionOptions(format: ImageFormat, quality: number) {
  switch (format) {
    case "jpeg": return { quality, mozjpeg: true };
    case "webp": return { quality, effort: 6 };
    // PNG is lossless by default. Palette mode (256 colors) is what makes PNGs
    // much smaller, but it visibly bands photos and gradients, so it only
    // kicks in when the user deliberately drags quality down to 60 or below.
    // Careful: in sharp, passing `effort` without `palette: false` silently
    // switches on lossy quantization, so the lossless branch must not use it.
    case "png": return quality <= 60
      ? { quality, effort: 10, compressionLevel: 9, palette: true }
      : { compressionLevel: 9, adaptiveFiltering: true, palette: false };
    default: return { quality };
  }
}

// 82 with mozjpeg is visually indistinguishable from the source for photos at
// normal viewing size while still cutting file size by well over half.
//
// Three things beyond the quality number protect the result:
//  - .rotate() bakes the EXIF orientation into the pixels. Sharp drops EXIF on
//    output, so without this a portrait phone photo (stored landscape with an
//    orientation tag) would come back sideways.
//  - .keepIccProfile() carries the embedded color profile through so colors do
//    not shift.
//  - If the result is not smaller than what was uploaded (an already-optimized
//    file), the original is returned untouched instead of a bigger copy.
export async function compressImage(buffer: ArrayBuffer, quality = 82): Promise<{ bytes: Buffer; format: ImageFormat; originalSize: number; newSize: number }> {
  if (!Number.isFinite(quality) || quality < 1 || quality > 100) throw new Error("quality must be between 1 and 100");
  const input = Buffer.from(buffer);
  const meta = await sharp(input).metadata();
  const sameFormat = meta.format === "png" || meta.format === "webp" || meta.format === "jpeg";
  // Animated images cannot be re-encoded frame-safely here: hand them back as-is.
  if ((meta.pages ?? 1) > 1) {
    const f: ImageFormat = meta.format === "webp" ? "webp" : "png";
    return { bytes: input, format: f, originalSize: input.byteLength, newSize: input.byteLength };
  }
  const format: ImageFormat = meta.format === "png" ? "png" : meta.format === "webp" ? "webp" : meta.hasAlpha ? "png" : "jpeg";
  const bytes = await sharp(input)
    .rotate()
    .keepIccProfile()
    .toFormat(format, maxCompressionOptions(format, quality))
    .toBuffer();
  if (sameFormat && bytes.byteLength >= input.byteLength) {
    return { bytes: input, format, originalSize: input.byteLength, newSize: input.byteLength };
  }
  return { bytes, format, originalSize: input.byteLength, newSize: bytes.byteLength };
}

function normalizeFormat(format?: string): ImageFormat {
  return format === "jpg" ? "jpeg" : (format as ImageFormat) in FORMAT_CONTENT_TYPE ? (format as ImageFormat) : "png";
}

export async function resizeImage(
  buffer: ArrayBuffer,
  opts: { width?: number; height?: number; fit?: "cover" | "contain" | "fill" | "inside" | "outside" }
): Promise<{ bytes: Buffer; format: ImageFormat }> {
  if (!opts.width && !opts.height) throw new Error("Provide at least width or height");
  if (opts.width !== undefined) assertDimension("width", opts.width);
  if (opts.height !== undefined) assertDimension("height", opts.height);
  const meta = await sharp(Buffer.from(buffer)).metadata();
  const format = normalizeFormat(meta.format);
  const bytes = await sharp(Buffer.from(buffer))
    .resize({ width: opts.width, height: opts.height, fit: opts.fit ?? "cover" })
    .toFormat(format)
    .toBuffer();
  return { bytes, format };
}

export async function cropImage(
  buffer: ArrayBuffer,
  opts: { left: number; top: number; width: number; height: number }
): Promise<{ bytes: Buffer; format: ImageFormat }> {
  for (const [key, val] of Object.entries(opts)) {
    if (!Number.isFinite(val) || val < 0) throw new Error(`${key} must be a non-negative number`);
  }
  // width/height of 0 pass the non-negative check above but produce a
  // cryptic native libvips error ("extract_area: parameter width not set")
  // instead of a clear message — reject them up front.
  if (opts.width === 0 || opts.height === 0) throw new Error("width and height must be greater than 0");
  const meta = await sharp(Buffer.from(buffer)).metadata();
  const format = normalizeFormat(meta.format);
  const bytes = await sharp(Buffer.from(buffer))
    .extract({ left: opts.left, top: opts.top, width: opts.width, height: opts.height })
    .toFormat(format)
    .toBuffer();
  return { bytes, format };
}

export async function rotateImage(buffer: ArrayBuffer, angle: number): Promise<{ bytes: Buffer; format: ImageFormat }> {
  if (!Number.isFinite(angle)) throw new Error("angle must be a number");
  const meta = await sharp(Buffer.from(buffer)).metadata();
  const format = normalizeFormat(meta.format);
  const bytes = await sharp(Buffer.from(buffer)).rotate(angle).toFormat(format).toBuffer();
  return { bytes, format };
}

export async function convertImage(buffer: ArrayBuffer, format: string): Promise<Buffer> {
  assertFormat(format);
  return sharp(Buffer.from(buffer)).toFormat(format).toBuffer();
}

export async function svgToRaster(buffer: ArrayBuffer, format: string, width?: number): Promise<Buffer> {
  assertFormat(format);
  if (width !== undefined) assertDimension("width", width);
  let pipeline = sharp(Buffer.from(buffer), { density: 300 });
  if (width) pipeline = pipeline.resize({ width });
  return pipeline.toFormat(format).toBuffer();
}

export interface ImageMetadata {
  format?: string;
  width?: number;
  height?: number;
  space?: string;
  channels?: number;
  hasAlpha?: boolean;
  orientation?: number;
  density?: number;
  sizeBytes: number;
}

export async function getImageMetadata(buffer: ArrayBuffer): Promise<ImageMetadata> {
  const meta = await sharp(Buffer.from(buffer)).metadata();
  return {
    format: meta.format,
    width: meta.width,
    height: meta.height,
    space: meta.space,
    channels: meta.channels,
    hasAlpha: meta.hasAlpha,
    orientation: meta.orientation,
    density: meta.density,
    sizeBytes: buffer.byteLength,
  };
}

export async function stripImageMetadata(buffer: ArrayBuffer): Promise<{ bytes: Buffer; format: ImageFormat }> {
  const meta = await sharp(Buffer.from(buffer)).metadata();
  const format = normalizeFormat(meta.format);
  // Re-encoding without .withMetadata() drops EXIF/GPS/ICC by default.
  const bytes = await sharp(Buffer.from(buffer)).toFormat(format).toBuffer();
  return { bytes, format };
}

export async function pickColorAtPixel(buffer: ArrayBuffer, x: number, y: number): Promise<{ hex: string; r: number; g: number; b: number; hsl: { h: number; s: number; l: number }; x: number; y: number }> {
  if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0) throw new Error("x and y must be non-negative integers");
  // rotate() applies EXIF orientation, so coordinates match what the browser shows.
  const { data, info } = await sharp(Buffer.from(buffer)).rotate().toColorspace("srgb").ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  if (x >= info.width || y >= info.height) throw new Error(`(${x},${y}) is outside the image bounds (${info.width}x${info.height})`);

  const channels = 4; // ensureAlpha() guarantees RGBA
  const idx = (y * info.width + x) * channels;
  const [r, g, b] = [data[idx], data[idx + 1], data[idx + 2]];
  return { hex: rgbToHex(r, g, b), r, g, b, hsl: rgbToHsl(r, g, b), x, y };
}
