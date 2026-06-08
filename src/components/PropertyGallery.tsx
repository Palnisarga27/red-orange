'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

interface PropertyGalleryProps {
  images: string[];
  projectName: string;
}

export default function PropertyGallery({ images, projectName }: PropertyGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  const nextImg = () => {
    setActiveIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevImg = () => {
    setActiveIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div className="space-y-4">
      {/* Large Display Container */}
      <div className="relative aspect-16/9 w-full overflow-hidden rounded-2xl border border-neutral-100 bg-neutral-100 shadow-sm group">
        <img
          src={images[activeIdx]}
          alt={`${projectName} View ${activeIdx + 1}`}
          className="h-full w-full object-cover transition-all duration-500"
        />

        {/* Carousel controls */}
        {images.length > 1 && (
          <>
            <button
              onClick={prevImg}
              className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 hover:bg-white shadow-md border border-neutral-200/25 hover:scale-105 active:scale-95 transition-all text-neutral-800"
              aria-label="Previous view"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={nextImg}
              className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 hover:bg-white shadow-md border border-neutral-200/25 hover:scale-105 active:scale-95 transition-all text-neutral-800"
              aria-label="Next view"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        {/* Counts badge */}
        <span className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg text-[10px] font-bold text-white tracking-widest uppercase">
          View {activeIdx + 1} / {images.length}
        </span>
      </div>

      {/* Thumbnails Row */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-thin">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              className={`relative h-20 w-28 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                i === activeIdx
                  ? 'border-primary-500 shadow-md ring-2 ring-primary-500/10'
                  : 'border-neutral-200/50 opacity-60 hover:opacity-100 hover:border-neutral-300'
              }`}
            >
              <img
                src={img}
                alt={`${projectName} Thumbnail ${i + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
