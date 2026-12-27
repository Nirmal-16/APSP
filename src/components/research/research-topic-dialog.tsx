"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play, X } from "lucide-react";
import type { Media } from "@/data/media";
import type { ResearchArea } from "@/data/research-areas";
import { useAutoAdvance } from "@/hooks/use-auto-advance";
import { MediaSlot } from "@/components/media/media-slot";

type Props = {
  area: ResearchArea;
  active: number | null;
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  onSelect: (i: number) => void;
  onClose: () => void;
};

// How long each slide stays up, in ms. Videos get longer to be watched.
const IMAGE_TIME = 4000;
const VIDEO_TIME = 12000;

// Picture and file for a thumbnail: a photo itself, or a video's poster.
function thumbnailOf(item: Media) {
  if (item.type === "image") return { src: item.src, id: item.src };
  if (item.type === "video") return { src: item.poster, id: item.src };
  return { src: undefined, id: item.model };
}

// A topic's photos and videos: the current one large, sliding to the next
// automatically, with thumbnails and a pause button below. Everything is shown whole, so portrait photos and charts aren't cropped.
function TopicMedia({ items }: Readonly<{ items: Media[] }>) {
  const [shown, setShown] = useState(0);
  const [playing, setPlaying] = useState(true);
  const reduceMotion = useReducedMotion();

  const slideTime = items[shown].type === "image" ? IMAGE_TIME : VIDEO_TIME;
  useAutoAdvance(() => setShown((i) => (i + 1) % items.length), playing && items.length > 1 ? slideTime : null, shown);

  return (
    <div>
      <div className="relative aspect-video overflow-hidden rounded-3xl">
        <AnimatePresence initial={false}>
          <motion.div
            key={shown}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <MediaSlot media={items[shown]} className="h-full" fit="contain" />
          </motion.div>
        </AnimatePresence>
      </div>
      {items.length > 1 && (
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="More photos and videos">
          {items.map((item, i) => {
            const thumb = thumbnailOf(item);
            const label = item.caption ?? (item.type === "image" ? item.alt : `Video ${i + 1}`);
            return (
              <li key={thumb.id}>
                <button
                  type="button"
                  onClick={() => setShown(i)}
                  aria-label={label}
                  aria-current={i === shown}
                  className={`relative block h-14 w-20 overflow-hidden rounded-xl border bg-black transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-16 sm:w-24 ${
                    i === shown ? "border-primary" : "border-border opacity-70 hover:opacity-100"
                  }`}
                >
                  {thumb.src && <Image src={thumb.src} alt="" fill sizes="96px" className="object-cover" />}
                  {item.type === "video" && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white">
                        <Play className="h-3 w-3 fill-current" />
                      </span>
                    </span>
                  )}
                </button>
              </li>
            );
          })}
          {!reduceMotion && (
            <li className="flex items-center">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                className="ml-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-primary hover:text-foreground"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
            </li>
          )}
        </ul>
      )}
    </div>
  );
}

const navClass =
  "inline-flex min-w-0 items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-primary";

// Popup for one focus area: visual, domain, title and description. Native
// <dialog> gives focus trapping, Esc-to-close and a backdrop. The content only
// mounts while open, so videos and the slideshow don't run in the background.
export function ResearchTopicDialog({ area, active, dialogRef, onSelect, onClose }: Props) {
  const topic = active === null ? null : area.topics[active];
  const close = () => dialogRef.current?.close();
  const previous = active !== null && active > 0 ? active - 1 : null;
  const next = active !== null && active < area.topics.length - 1 ? active + 1 : null;

  return (
    <dialog
      ref={dialogRef}
      aria-label={topic?.name ?? area.title}
      onClose={onClose}
      // Clicks on the backdrop land on the <dialog> itself.
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-3xl border border-border bg-background p-0 text-foreground backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      {topic && active !== null && (
        <div className="relative p-4 sm:p-6">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-7 right-7 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted transition-colors hover:border-primary hover:text-foreground sm:top-9 sm:right-9"
          >
            <X className="h-4 w-4" />
          </button>

          {/* The key resets the media (and restarts a video) when moving between topics. */}
          <TopicMedia key={topic.name} items={[topic.media, ...(topic.gallery ?? [])]} />

          <div className="px-2 pt-6 pb-2 sm:px-2">
            <p className="text-sm font-medium text-accent">{area.title}</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">{topic.name}</h2>
            <p className="mt-3 leading-relaxed text-muted">{topic.description}</p>
            {topic.details?.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-4">
              {previous === null ? (
                <span />
              ) : (
                <button type="button" onClick={() => onSelect(previous)} className={navClass}>
                  <ArrowLeft className="h-4 w-4 shrink-0" />
                  <span className="truncate">{area.topics[previous].name}</span>
                </button>
              )}
              {next !== null && (
                <button type="button" onClick={() => onSelect(next)} className={navClass}>
                  <span className="truncate">{area.topics[next].name}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
