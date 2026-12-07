"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ImagePlus, Upload, X } from "lucide-react";

interface MenuImageFieldProps {
  image: string | null;
  file: File | null;
  disabled: boolean;
  onChange: (file: File | null) => void;
}

export function MenuImageField({
  image,
  file,
  disabled,
  onChange,
}: MenuImageFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const objectUrlRef = useRef<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  function selectFile(selectedFile: File | null) {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }

    if (selectedFile) {
      objectUrlRef.current = URL.createObjectURL(selectedFile);
    }

    setPreviewUrl(objectUrlRef.current);
    onChange(selectedFile);
  }

  function removeFile() {
    if (inputRef.current) inputRef.current.value = "";
    selectFile(null);
  }

  const preview = previewUrl ?? image;

  return (
    <div className="space-y-2">
      <div
        className="flex min-w-0 items-center gap-2 rounded-lg border p-2"
        style={{ borderColor: "var(--border)" }}
      >
        <input
          ref={inputRef}
          id="menu-image"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          disabled={disabled}
          onChange={(event) => selectFile(event.target.files?.[0] ?? null)}
          className="peer sr-only"
        />

        <label
          htmlFor="menu-image"
          className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-md border px-3 text-xs font-semibold transition-colors hover:bg-black/5 peer-focus-visible:ring-2 peer-focus-visible:ring-(--accent) peer-disabled:cursor-not-allowed peer-disabled:opacity-50"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--text-secondary)",
          }}
        >
          <Upload size={14} />
          Choose file
        </label>

        <span
          className="min-w-0 truncate text-[11px]"
          style={{ color: "var(--text-muted)" }}
          title={file?.name}
        >
          {file?.name ?? "No file selected"}
        </span>
      </div>

      <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>
        JPG, PNG or WebP. Maximum size: 5 MB.
      </p>

      {preview ? (
        <div
          className="flex items-center gap-3 rounded-lg border p-3"
          style={{ borderColor: "var(--border)" }}
        >
          <Image
            src={preview}
            alt="Menu item preview"
            width={64}
            height={64}
            unoptimized
            className="h-16 w-16 rounded-lg object-cover"
          />

          <div className="min-w-0 flex-1">
            <p
              className="text-xs font-semibold"
              style={{ color: "var(--text-primary)" }}
            >
              {file?.name ?? "Current image"}
            </p>
            <p
              className="mt-1 text-[10px]"
              style={{ color: "var(--text-muted)" }}
            >
              {file ? "Will upload when you save." : "Current menu image."}
            </p>
          </div>

          {file && (
            <button
              type="button"
              onClick={removeFile}
              disabled={disabled}
              aria-label="Remove selected image"
              className="rounded-lg p-2 disabled:opacity-50"
              style={{ color: "var(--text-muted)" }}
            >
              <X size={15} />
            </button>
          )}
        </div>
      ) : (
        <div
          className="flex items-center gap-2 rounded-lg border p-3 text-xs"
          style={{
            borderColor: "var(--border)",
            color: "var(--text-muted)",
          }}
        >
          <ImagePlus size={17} />
          No menu image selected.
        </div>
      )}
    </div>
  );
}
