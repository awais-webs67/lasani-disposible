"use client";

import { useState } from "react";
import ImageKitImage from "@/components/ui/ImageKitImage";
import { cn } from "@/lib/utils";

interface SimpleImage {
  fileId: string;
  url: string;
  alt?: string;
  isPrimary?: boolean;
}

interface ProductImageGalleryProps {
  images: SimpleImage[];
  title: string;
}

export default function ProductImageGallery({ images, title }: ProductImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<SimpleImage>(() => {
    return images.find((img) => img.isPrimary) || images[0];
  });

  if (!images || images.length === 0) {
    return (
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-stone-100 flex items-center justify-center">
        <span className="text-6xl opacity-20">📦</span>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Main Image View */}
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-stone-100">
        <ImageKitImage
          src={selectedImage.url}
          alt={selectedImage.alt || title}
          fill
          objectFit="cover"
          priority
          transforms={{ width: 800, height: 800, quality: 90 }}
        />
      </div>

      {/* Thumbnails list */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
          {images.map((img, i) => {
            const isSelected = selectedImage.fileId === img.fileId;
            return (
              <button
                key={img.fileId || i}
                onClick={() => setSelectedImage(img)}
                className={cn(
                  "relative aspect-square rounded-xl overflow-hidden bg-stone-100 cursor-pointer border-2 transition-all duration-200 outline-none",
                  isSelected
                    ? "border-charcoal ring-2 ring-charcoal/10 opacity-100 scale-[0.98]"
                    : "border-transparent opacity-60 hover:opacity-100 hover:border-stone-300"
                )}
              >
                <ImageKitImage
                  src={img.url}
                  alt={img.alt || `${title} thumbnail ${i + 1}`}
                  fill
                  objectFit="cover"
                  transforms={{ width: 200, height: 200, quality: 75 }}
                  className="w-full h-full"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
