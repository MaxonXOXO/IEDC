"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

type Photo = {
  src: string;
  width: number;
  height: number;
  caption: string;
  alt: string;
};

export function GalleryGrid({ photos }: { photos: Photo[] }) {
  const [selected, setSelected] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected !== null && !dialog.open) dialog.showModal();
    if (selected === null && dialog.open) dialog.close();
  }, [selected]);

  const current = selected !== null ? photos[selected] : null;

  return (
    <>
      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            className="gallery-frame"
            onClick={() => setSelected(index)}
            aria-label={`View photograph: ${photo.caption}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              loading={index === 0 ? "eager" : "lazy"}
              sizes="(max-width: 620px) 100vw, (max-width: 1000px) 50vw, 34vw"
              className="object-cover"
            />
            <span className="gallery-frame__caption">
              <span>{String(index + 1).padStart(2, "0")}</span>
              {photo.caption}
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setSelected(null);
        }}
      >
        {current ? (
          <div className="lightbox__inner">
            <button
              type="button"
              className="lightbox__close"
              aria-label="Close photograph"
              onClick={() => setSelected(null)}
            >
              <X aria-hidden="true" size={22} />
            </button>
            <div className="lightbox__image">
              <Image
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="lightbox__caption">
              <span>{String((selected ?? 0) + 1).padStart(2, "0")}</span>
              {current.caption}
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
