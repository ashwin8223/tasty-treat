import { createClient } from "@/data/supabase-client";

const BUCKET_NAME = "menu";
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ["jpg", "jpeg", "png", "webp"];
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];

export async function uploadMenuImage(file: File): Promise<string> {
  const extension = file.name.split(".").pop()?.toLowerCase();

  if (!extension || !ALLOWED_EXTENSIONS.includes(extension)) {
    throw new Error("Choose a JPG, PNG, or WebP image.");
  }

  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    throw new Error("Choose a valid JPG, PNG, or WebP image.");
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error("Image size must not exceed 5 MB.");
  }

  const supabase = createClient();

  // Store the image directly in the bucket root.
  const filePath = `${crypto.randomUUID()}.${extension}`;

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filePath, file, {
      cacheControl: "3600",
      contentType: file.type,
      upsert: false,
    });

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);

  return data.publicUrl;
}

export async function deleteMenuImage(imageUrl: string | null): Promise<void> {
  if (!imageUrl) return;

  let filePath: string;

  try {
    const url = new URL(imageUrl);
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

    if (!supabaseUrl || url.origin !== new URL(supabaseUrl).origin) {
      return;
    }

    const marker = `/storage/v1/object/public/${BUCKET_NAME}/`;

    if (!url.pathname.startsWith(marker)) {
      return;
    }

    filePath = decodeURIComponent(url.pathname.slice(marker.length));
  } catch {
    return;
  }

  // Uploaded menu images are stored directly in the bucket root.
  if (!filePath || filePath.includes("/") || filePath.includes("\\")) {
    return;
  }

  const supabase = createClient();

  const { error } = await supabase.storage.from(BUCKET_NAME).remove([filePath]);

  if (error) {
    throw new Error(error.message);
  }
}
