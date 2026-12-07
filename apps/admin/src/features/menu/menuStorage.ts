import { createClient } from "../../data/supabase-client";

const supabase = createClient();
const BUCKET_NAME = "menu";

export async function uploadMenuImage(file: File): Promise<string> {
  const extension = file.name.split(".").pop()?.toLowerCase();

  if (!extension || !["jpg", "jpeg", "png", "webp"].includes(extension)) {
    throw new Error("Choose a JPG, PNG, or WebP image.");
  }

  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    throw new Error("Choose a valid JPG, PNG, or WebP image.");
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Image size must not exceed 5 MB.");
  }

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
    const marker = `/storage/v1/object/public/${BUCKET_NAME}/`;
    const markerIndex = url.pathname.indexOf(marker);

    if (markerIndex === -1) return;

    filePath = decodeURIComponent(
      url.pathname.slice(markerIndex + marker.length),
    );
  } catch {
    return;
  }

  if (!filePath) return;

  const { error } = await supabase.storage.from(BUCKET_NAME).remove([filePath]);

  if (error) {
    throw new Error(error.message);
  }
}
