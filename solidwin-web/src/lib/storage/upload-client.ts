"use client";

export interface UploadResult {
  url: string;
  key?: string;
  isFallback?: boolean;
}

function readAsDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(blob);
  });
}

/**
 * Uploads an image or PDF file to Garage S3 via `/api/admin/upload`.
 * If Garage is not yet configured in local dev (HTTP 503), falls back to an inline data URL.
 */
export async function uploadFileToGarage(
  file: Blob | File,
  options: { folder: string; filename?: string }
): Promise<UploadResult> {
  const filename =
    options.filename ||
    (file instanceof File && file.name ? file.name : `upload-${Date.now()}.webp`);

  const formData = new FormData();
  formData.append("file", file, filename);
  formData.append("folder", options.folder);

  const res = await fetch("/api/admin/upload", {
    method: "POST",
    body: formData,
  });

  const data = await res.json().catch(() => ({}));

  if (res.status === 503 && data?.unconfigured) {
    const dataUrl = await readAsDataUrl(file);
    return { url: dataUrl, isFallback: true };
  }

  if (!res.ok || !data?.ok || !data?.url) {
    throw new Error(data?.error || `Upload failed (${res.status})`);
  }

  return { url: data.url, key: data.key };
}
