"use client";

import { useState } from "react";
import Image from "next/image";

interface ArtSlotProps {
  /** Resolved asset path. The slot renders its placeholder until it loads. */
  src: string | null;
  /** Filename shown inside the empty slot, e.g. `observer.png`. */
  file?: string;
  /** Short tag above the filename. */
  label?: string;
  /** Hover hint, usually the expected path of the missing file. */
  title?: string;
  /** Shape and size of the frame. */
  className?: string;
  /** `sizes` for the next/image element. */
  sizes?: string;
}

/**
 * A fixed art frame: the game's layout is final even when the picture has
 * not been drawn yet, so every slot states which file belongs in it.
 */
export function ArtSlot({
  src,
  file,
  label = "IMG",
  title,
  className = "",
  sizes = "96px",
}: ArtSlotProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(src) && failedSrc !== src;

  return (
    <div
      className={[
        "relative flex shrink-0 items-center justify-center overflow-hidden bg-[var(--ui-panel)]",
        showImage
          ? "border border-solid border-[var(--ui-border)]"
          : "border border-dashed border-[var(--ui-border)]",
        className,
      ].join(" ")}
      title={title}
    >
      {!showImage && (
        <span
          aria-hidden="true"
          className="flex max-w-full flex-col items-center gap-0.5 px-1 text-center font-mono text-[7px] leading-[10px] tracking-[0.1em] text-[var(--ui-text-faint)]"
        >
          <span className="uppercase tracking-[0.18em]">{label}</span>
          {file ? (
            <span className="mt-0.5 break-words text-[var(--ui-text-subtle)] normal-case">
              {file}
            </span>
          ) : null}
        </span>
      )}

      {showImage && src && (
        <Image
          src={src}
          alt=""
          fill
          unoptimized
          sizes={sizes}
          onError={() => setFailedSrc(src)}
          className="object-cover"
          style={{ imageRendering: "pixelated" }}
        />
      )}
    </div>
  );
}
