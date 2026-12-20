import type { ResearchAreaSlug } from "@/data/research-areas";
import { slugify } from "@/lib/slugify";

// Albums shown on the Gallery page, grouped by year there (newest first) and
// filtered by category. Each album is one event or story; its first photo is
// the cover. Image files go in /public/gallery, e.g. "/gallery/aiaa-2026/talk.jpg".
// Any size or shape works — the page shows the whole photo, never a crop.
//
// Optional links tie an album to the rest of the site:
//   areas       — research area slugs, linking to the Research page
//   people      — names exactly as in data/people.ts, linking to their profiles
//   publication — a title exactly as in data/publications.ts
//   featured    — shown in the Highlights at the top (the first three are used)
// Albums from the client's December 2026 Drive folder (Gallery/Lab Pictures).

export const galleryCategories = [
  "Experiments",
  "Facilities",
  "Conferences",
  "Events",
  "Awards",
  "Team",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

interface GalleryPhoto {
  src: string;
  alt: string;
  caption?: string; // what this particular photo shows
  technical?: string; // e.g. "High-speed shadowgraph, 20,000 fps"
  credit?: string; // photographer
}

export interface GalleryAlbum {
  title: string;
  description: string;
  category: GalleryCategory;
  date: string; // e.g. "2026-06-01"
  event?: string;
  venue?: string;
  photos: GalleryPhoto[];
  areas?: ResearchAreaSlug[];
  people?: string[];
  publication?: string;
  featured?: boolean;
}

export const gallery: GalleryAlbum[] = [
  {
    title: "Electrospray array poster at IAC 2026",
    description:
      "Punya Malaiya Jain presented the poster \"Multiphysics Modelling and Optimization of Electrospray Arrays\" (Punya Malaiya Jain, Gyandeep and Pravendra Kumar) at the 77th International Astronautical Congress in Antalya, Türkiye, held 5–9 October 2026.",
    category: "Conferences",
    date: "2026-10-05",
    event: "IAC 2026",
    venue: "Antalya, Türkiye",
    photos: [
      {
        src: "/gallery/iac-2026/poster-1.jpg",
        alt: "Punya Malaiya Jain beside the electrospray-array poster on a digital display at IAC 2026",
        caption: "Presenting the electrospray-array poster.",
      },
      { src: "/gallery/iac-2026/poster-2.jpg", alt: "Punya Malaiya Jain at the poster display at IAC 2026" },
      { src: "/gallery/iac-2026/backdrop-1.jpg", alt: "Punya Malaiya Jain in front of the IAC 2026 Antalya backdrop" },
      { src: "/gallery/iac-2026/backdrop-2.jpg", alt: "Standing at the IAC 2026 Antalya backdrop" },
      { src: "/gallery/iac-2026/outdoor.jpg", alt: "Two delegates outdoors at the congress venue in Antalya" },
      { src: "/gallery/iac-2026/backdrop-3.jpg", alt: "A delegate in a white blazer at the IAC 2026 Antalya backdrop" },
    ],
    areas: ["space-propulsion"],
    people: ["Punya Malaiya Jain"],
    publication: "Multiphysics modeling and optimization of electrospray arrays",
    featured: true,
  },
  {
    // Photos dated 24–25 September 2026 from Jay Shiv Dixit's folder; the
    // banner reads "…BE Conference". Confirm the event with the client.
    title: "Biofuel combustion talk at ISABE 2026",
    description:
      "Jay Shiv Dixit presented the group's work on biofuel combustion with a hybrid injector at the 27th conference of the International Society for Air Breathing Engines.",
    category: "Conferences",
    date: "2026-09-25",
    event: "ISABE 2026",
    venue: "IIT Bombay, India",
    photos: [
      {
        src: "/gallery/isabe-2026/talk.jpg",
        alt: "Jay Shiv Dixit presenting a slide on the need for advanced combustion technology",
        caption: "Presenting the case for fuel-flexible combustion.",
      },
      { src: "/gallery/isabe-2026/sponsor-wall-2.jpg", alt: "Jay Shiv Dixit at the conference sponsor wall" },
      { src: "/gallery/isabe-2026/sponsor-wall-1.jpg", alt: "Jay Shiv Dixit standing by the conference sponsor banners" },
      { src: "/gallery/isabe-2026/dinner.jpg", alt: "Delegates talking at a table during the conference dinner" },
    ],
    areas: ["clean-energy"],
    people: ["Jay Shiv Dixit"],
    publication: "Numerical and experimental studies on biofuel combustion using a hybrid injector",
    featured: true,
  },
  {
    // The date is when the photos were shared (WhatsApp); confirm with the client.
    title: "The group in the lab",
    description: "Members of the Advanced Plasma and Space Propulsion Group together in the lab.",
    category: "Team",
    date: "2026-11-04",
    photos: [
      { src: "/gallery/team/lab-team-2.jpg", alt: "Seven members of the group standing together in the lab" },
      { src: "/gallery/team/lab-team-3.jpg", alt: "The group standing together in the lab, a second line-up" },
    ],
    featured: true,
  },
];

// URL-safe id used for shareable links, e.g. /gallery?album=welcoming-new-phd-scholars
export function albumSlug(album: GalleryAlbum) {
  return slugify(album.title);
}
