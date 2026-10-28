import "@/components/amplify-provider";
import { uploadData, remove } from "aws-amplify/storage";

export const MAX_PHOTOS = 5;
const MAX_INPUT_BYTES = 15 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp"];

export function validateFile(file: File): string | null {
  if (!TYPES.includes(file.type)) return "Photos must be JPEG, PNG, or WebP.";
  if (file.size > MAX_INPUT_BYTES) return "Each photo must be under 15 MB.";
  return null;
}

async function resize(file: File, maxSide = 1280): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * scale);
  const h = Math.round(bmp.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas unavailable");
  ctx.drawImage(bmp, 0, 0, w, h);
  bmp.close();
  return new Promise((res, rej) =>
    canvas.toBlob((b) => (b ? res(b) : rej(new Error("encode failed"))), "image/jpeg", 0.82)
  );
}

export async function uploadPhoto(file: File): Promise<string> {
  const blob = await resize(file);
  const name = `${crypto.randomUUID()}.jpg`;
  const { path } = await uploadData({
    path: ({ identityId }) => `pending/${identityId}/${name}`,
    data: blob,
    options: { contentType: "image/jpeg" },
  }).result;
  return path;
}

export async function deletePhotos(paths: string[]) {
  await Promise.allSettled(paths.map((path) => remove({ path })));
}