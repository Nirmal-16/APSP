import { pageMetadata } from "@/lib/seo";
import { about } from "@/data/about";
import { Reveal } from "@/components/motion/reveal";
import { PiProfile } from "@/components/about/pi-profile";

export const metadata = pageMetadata({ title: "Principal Investigator", description: about.intro, path: "/about" });

export default function AboutPage() {
  return (
    <section>
      <div className="site-container pt-16 pb-24">
        <h1 className="sr-only">Principal Investigator</h1>

        {/* Group Head — the Contact page's "Profile" button links to this id */}
        <section id="principal-investigator" className="scroll-mt-24">
          <Reveal className="mb-10 text-center">
            <p className="text-xs font-medium uppercase tracking-widest text-accent">Leadership</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Group Head
            </h2>
          </Reveal>
          <PiProfile />
        </section>
      </div>
    </section>
  );
}
