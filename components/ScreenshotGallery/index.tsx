"use client";

import React, { useCallback, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { ScreenshotGroup } from "@/domains/Experience";

const SIZES = { phone: { width: 780, height: 1688 }, desktop: { width: 1280, height: 800 } };
const ZOOM = 2.4;
const SWIPE_PX = 50;
const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const CONTROL = `inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 ${FOCUS}`;

/** Props for {@link ScreenshotGallery}. */
interface ScreenshotGalleryProps {
  groups: ScreenshotGroup[];
  note?: string;
}

/**
 * Horizontally scrolling strip with arrow buttons, used for the tall phone screenshots.
 *
 * @param props - Strip contents.
 */
function Strip({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (direction: 1 | -1) =>
    ref.current?.scrollBy({ left: direction * ref.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <div>
      <div ref={ref} className="flex snap-x gap-4 overflow-x-auto pb-3">
        {children}
      </div>
      <div className="hidden justify-end gap-2 md:flex">
        {([-1, 1] as const).map((direction) => (
          <button
            key={direction}
            type="button"
            onClick={() => scroll(direction)}
            aria-label={direction < 0 ? "Scroll back" : "Scroll forward"}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-border hover:bg-accent ${FOCUS}`}
          >
            {direction < 0 ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Screenshot groups with a full-screen viewer: click to open, arrows or swipe to move
 * through every screenshot, click the image to zoom and drag to pan.
 *
 * @param props - Screenshot groups and an optional note shown below them.
 */
export default function ScreenshotGallery({ groups, note }: ScreenshotGalleryProps) {
  const slides = groups.flatMap((group) =>
    group.images.map((image) => ({ ...image, layout: group.layout, group: group.title }))
  );
  const [index, setIndex] = useState<number | null>(null);
  const [zoomWidth, setZoomWidth] = useState<number | null>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const focus = useRef({ x: 0.5, y: 0.5 });
  const drag = useRef<{ x: number; y: number; left: number; top: number; moved: boolean } | null>(null);

  const show = useCallback(
    (next: number) => {
      setZoomWidth(null);
      setIndex((next + slides.length) % slides.length);
    },
    [slides.length]
  );

  // Keep the clicked point in view once the enlarged image has been laid out.
  useLayoutEffect(() => {
    const box = viewport.current;
    if (!box || zoomWidth === null) return;
    box.scrollLeft = box.scrollWidth * focus.current.x - box.clientWidth / 2;
    box.scrollTop = box.scrollHeight * focus.current.y - box.clientHeight / 2;
  }, [zoomWidth]);

  const toggleZoom = (img: HTMLImageElement | null, x = 0.5, y = 0.5) => {
    if (zoomWidth !== null || !img) return setZoomWidth(null);
    focus.current = { x, y };
    setZoomWidth(img.clientWidth * ZOOM);
  };

  const onPointerDown = (event: React.PointerEvent) => {
    const box = viewport.current;
    if (!box) return;
    drag.current = { x: event.clientX, y: event.clientY, left: box.scrollLeft, top: box.scrollTop, moved: false };
  };

  const onPointerMove = (event: React.PointerEvent) => {
    const start = drag.current;
    if (!start || event.buttons === 0) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) + Math.abs(dy) > 6) start.moved = true;
    // Touch screens pan natively when zoomed, so only the mouse needs help.
    if (zoomWidth !== null && event.pointerType === "mouse" && viewport.current) {
      viewport.current.scrollLeft = start.left - dx;
      viewport.current.scrollTop = start.top - dy;
    }
  };

  const onPointerUp = (event: React.PointerEvent) => {
    const start = drag.current;
    if (!start || index === null || zoomWidth !== null) return;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) > SWIPE_PX) show(index + (dx < 0 ? 1 : -1));
  };

  const slide = index === null ? null : slides[index];

  return (
    <div className="mb-8">
      {groups.map((group) => {
        const phone = group.layout === "phone";
        const items = group.images.map((image) => (
          <figure key={image.src} className={phone ? "w-40 shrink-0 snap-start md:w-48" : undefined}>
            <button
              type="button"
              onClick={(event) => {
                opener.current = event.currentTarget;
                show(slides.findIndex((s) => s.src === image.src));
              }}
              aria-label={`Enlarge: ${image.caption}`}
              className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-lg border border-border/60 ${FOCUS}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                {...SIZES[group.layout]}
                sizes={phone ? "200px" : "(min-width: 768px) 440px, 100vw"}
                className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
              <span className="absolute bottom-2 right-2 rounded-full bg-black/60 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <ZoomIn className="h-4 w-4" aria-hidden />
              </span>
            </button>
            <figcaption className="mt-2 text-sm text-muted-foreground">{image.caption}</figcaption>
          </figure>
        ));

        return (
          <div key={group.title} className="mb-6">
            <h3 className="mb-3 text-xl font-semibold">{group.title}</h3>
            {phone ? <Strip>{items}</Strip> : <div className="grid grid-cols-1 gap-4 md:grid-cols-2">{items}</div>}
          </div>
        );
      })}
      {note && <p className="text-sm text-muted-foreground">{note}</p>}

      <Dialog.Root open={slide !== null} onOpenChange={(open) => !open && setIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/95" />
          {slide && index !== null && (
            <Dialog.Content
              aria-describedby={undefined}
              // There is no Dialog.Trigger, so focus has to be returned to the thumbnail by hand.
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                opener.current?.focus();
              }}
              className="fixed inset-0 z-50 flex flex-col text-white focus:outline-none"
              onKeyDown={(event) => {
                if (event.key === "ArrowRight") show(index + 1);
                if (event.key === "ArrowLeft") show(index - 1);
              }}
            >
              <div className="flex items-center justify-between gap-3 p-3">
                <Dialog.Title className="min-w-0 truncate text-sm font-medium">
                  {slide.group}: {slide.caption}
                  <span className="ml-3 text-white/60">
                    {index + 1} / {slides.length}
                  </span>
                </Dialog.Title>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className={CONTROL}
                    aria-label={zoomWidth === null ? "Zoom in" : "Zoom out"}
                    onClick={() => toggleZoom(viewport.current?.querySelector("img") ?? null)}
                  >
                    {zoomWidth === null ? <ZoomIn className="h-5 w-5" /> : <ZoomOut className="h-5 w-5" />}
                  </button>
                  <Dialog.Close className={CONTROL} aria-label="Close">
                    <X className="h-5 w-5" />
                  </Dialog.Close>
                </div>
              </div>

              <div
                ref={viewport}
                className={`flex min-h-0 flex-1 select-none overflow-auto px-3 ${zoomWidth === null ? "touch-pan-y" : ""}`}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerLeave={() => (drag.current = null)}
              >
                {/* Unoptimized so the original file stays sharp when zoomed. */}
                <Image
                  key={slide.src}
                  src={slide.src}
                  alt={slide.alt}
                  {...SIZES[slide.layout]}
                  unoptimized
                  draggable={false}
                  onClick={(event) => {
                    const moved = drag.current?.moved;
                    drag.current = null;
                    if (moved) return;
                    const rect = event.currentTarget.getBoundingClientRect();
                    toggleZoom(
                      event.currentTarget,
                      (event.clientX - rect.left) / rect.width,
                      (event.clientY - rect.top) / rect.height
                    );
                  }}
                  style={zoomWidth === null ? undefined : { width: zoomWidth, maxWidth: "none", maxHeight: "none" }}
                  className={`m-auto h-auto w-auto rounded-md ${
                    zoomWidth === null ? "max-h-full max-w-full object-contain cursor-zoom-in" : "shrink-0 cursor-zoom-out"
                  }`}
                />
              </div>

              <div className="flex items-center justify-center gap-4 p-3">
                <button type="button" className={CONTROL} aria-label="Previous screenshot" onClick={() => show(index - 1)}>
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button type="button" className={CONTROL} aria-label="Next screenshot" onClick={() => show(index + 1)}>
                  <ChevronRight className="h-6 w-6" />
                </button>
              </div>
            </Dialog.Content>
          )}
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
