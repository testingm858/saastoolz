// Serves admin-uploaded blog covers from UPLOAD_DIR. Next only serves files
// that were in public/ at build time (those still take precedence over this).

import { readFile } from "fs/promises";
import path from "path";
import { UPLOAD_DIR } from "@/lib/blog-images";

const TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  avif: "image/avif",
};

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  // Plain slug-style names only, so a request can't walk out of the folder.
  const match = file.match(/^[a-z0-9_-]+\.(jpg|png|webp|gif|avif)$/i);
  const data = match ? await readFile(path.join(UPLOAD_DIR, file)).catch(() => null) : null;
  if (!match || !data) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(data), { headers: { "Content-Type": TYPES[match[1].toLowerCase()] } });
}
