"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { NewsItem } from "@/data/news";
import { useAutoAdvance } from "@/hooks/use-auto-advance";
import { NewsCard } from "@/components/news/news-card";

const INTERVAL = 4500; // ms between slides

const arrowClass =
  "flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary";

// Row of news cards that slides one card at a time and returns to the start
// after the last. It can also be swiped or moved with the arrows, and waits
// while hovered, touched or focused.
export function NewsCarousel({ items }: Readonly<{ items: NewsItem[] }>) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);

  function slide(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track || track.children.length < 2) return;
    const [first, second] = track.children as unknown as HTMLElement[];
    const step = second.offsetLeft - first.offsetLeft; // card width + gap
    const end = track.scrollWidth - track.clientWidth;
    let left = track.scrollLeft + direction * step;
    if (direction === 1 && track.scrollLeft >= end - 4) left = 0;
    if (direction === -1 && track.scrollLeft <= 4) left = end;
    track.scrollTo({ left, behavior: "smooth" });
  }

  useAutoAdvance(() => slide(1), paused ? null : INTERVAL);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Latest news"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onTouchCancel={() => setPaused(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <ul
        ref={trackRef}
        className="relative flex snap-x snap-mandatory gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <li
            key={item.headline}
            className="shrink-0 basis-full snap-start sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]"
          >
            <NewsCard item={item} />
          </li>
        ))}
      </ul>
      <div className="mt-6 flex justify-center gap-3">
        <button type="button" onClick={() => slide(-1)} aria-label="Previous news" className={arrowClass}>
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button type="button" onClick={() => slide(1)} aria-label="Next news" className={arrowClass}>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
