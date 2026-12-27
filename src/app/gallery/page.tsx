import { gallery } from "@/data/gallery";
import { pageMetadata } from "@/lib/seo";
import { GalleryBrowser } from "@/components/gallery/gallery-browser";
import { BackToTop } from "@/components/motion/back-to-top";
import { Reveal } from "@/components/motion/reveal";

export const metadata = pageMetadata({
  title: "Gallery",
  description:
    "Photos from the group's experiments, facilities, conferences, events and awards, with the event, venue and date for each.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <div className="site-container pt-16 pb-24">
      <h1 className="sr-only">Gallery</h1>

      {gallery.length === 0 ? (
        <p className="mx-auto max-w-xl rounded-2xl border border-border bg-surface p-10 text-center text-muted">
          Photos from the lab are on their way. Check back soon.
        </p>
      ) : (
        <div className="mx-auto max-w-[96rem]">
          <Reveal>
            <GalleryBrowser />
          </Reveal>
        </div>
      )}

      <BackToTop />
    </div>
  );
}
