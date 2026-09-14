"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function ProjectGallery({
  images,
  alt,
  url,
}: {
  images: string[];
  alt: string;
  url?: string;
}) {
  const [active, setActive] = useState(0);

  const mainImage = (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-line-dark bg-ink">
      <Image
        src={images[active]}
        alt={alt}
        fill
        className="object-cover object-top"
        sizes="(min-width: 768px) 50vw, 100vw"
        priority={false}
      />
      {url && (
        <div className="absolute inset-0 flex items-end justify-end bg-ink/0 p-3 opacity-0 transition-all duration-200 hover:bg-ink/20 hover:opacity-100">
          <span className="flex items-center gap-1 border border-paper/40 bg-ink/70 px-2.5 py-1.5 font-mono text-[11px] text-paper backdrop-blur-sm">
            Visit site
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
          </span>
        </div>
      )}
    </div>
  );

  return (
    <div>
      {url ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit the live site for ${alt}`}
        >
          {mainImage}
        </a>
      ) : (
        mainImage
      )}

      {images.length > 1 && (
        <div className="mt-3 flex gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show screenshot ${i + 1} of ${images.length} for ${alt}`}
              aria-pressed={i === active}
              className={`relative h-12 w-16 overflow-hidden border transition-opacity sm:h-14 sm:w-20 ${
                i === active
                  ? "border-amber opacity-100"
                  : "border-line-dark opacity-50 hover:opacity-90"
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                className="object-cover object-top"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
