"use client";

import { useEffect, useState } from "react";
import { researchAreas } from "@/data/research-areas";
import { ResearchIcon } from "@/components/icons/research-icon";

// Full-width tab bar under the navbar: one large tab per area, with the area in
// view highlighted. It stays on screen while scrolling, and scrolls sideways on
// phones. The homepage cards link to these same anchors.
export function ResearchNav() {
  const [current, setCurrent] = useState<string>(researchAreas[0].slug);

  useEffect(() => {
    // Only a thin band across the middle of the screen counts as "in view".
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    for (const area of researchAreas) {
      const section = document.getElementById(area.slug);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Research areas"
      className="sticky top-[4.25rem] z-40 border-b border-border bg-surface/90 backdrop-blur-md"
    >
      <ul className="site-container flex overflow-x-auto [scrollbar-width:none] lg:grid lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
        {researchAreas.map((area) => {
          const active = current === area.slug;
          return (
            <li key={area.slug} className="shrink-0">
              <a
                href={`#${area.slug}`}
                aria-current={active ? "true" : undefined}
                className={`group relative flex h-full items-center gap-3 px-4 py-4 transition-colors lg:justify-center lg:py-5 ${
                  active ? "bg-gradient-to-t from-primary/20 to-transparent" : "hover:bg-surface-hover"
                }`}
              >
                <ResearchIcon icon={area.icon} />
                <span
                  className={`text-base font-semibold whitespace-nowrap transition-colors group-hover:text-foreground lg:text-lg ${
                    active ? "text-foreground" : "text-muted"
                  }`}
                >
                  {area.title}
                </span>
                {active && <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-primary" />}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
