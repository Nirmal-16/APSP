// News & announcements shown on the Home and Insights pages; the pages sort
// them newest first. Optional image: put it in /public/news and set e.g.
// "/news/grant.jpg" — any size works. Optional `link` points to more detail,
// on this site ("/gallery?album=…") or elsewhere ("https://…").
// The entries below come from the client's material: the conference photos
// (see data/gallery.ts) and the accepted papers in data/publications.ts.

export const newsCategories = ["Announcement", "Award", "Grant", "Publication", "Event", "Milestone"] as const;

export type NewsCategory = (typeof newsCategories)[number];

export interface NewsItem {
  headline: string;
  description: string;
  category: NewsCategory;
  date: string; // e.g. "2026-06-01"
  image?: string;
  imageAlt?: string;
  link?: { href: string; label: string };
}

export const news: NewsItem[] = [
  {
    headline: "Hybrid pintle injector paper at the 6th National Aerospace Propulsion Conference",
    description:
      "Jay Shiv Dixit and Manisha Patel HM will present combustion studies of Jet-A fuel in the group's fuel-flexible hybrid pintle injector at NAPC, IIT Hyderabad, 4–6 January 2027.",
    category: "Event",
    date: "2027-01-04",
    link: { href: "/publications?area=clean-energy", label: "See the publication" },
  },
  {
    headline: "LPG–air injector study at the 64th Symposium (Japanese) on Combustion",
    description:
      "Manisha Patel HM and Jay Shiv Dixit's abstract on the combustion of LPG–air mixtures in a new injector configuration was accepted for the symposium, held 4–6 November 2026.",
    category: "Publication",
    date: "2026-11-04",
    link: { href: "/publications?area=clean-energy", label: "See the publication" },
  },
  {
    headline: "Electrospray array research presented at IAC 2026 in Antalya",
    description:
      "Punya Malaiya Jain presented a multiphysics model that explains why electrospray arrays lose efficiency as emitters are packed together, at the 77th International Astronautical Congress.",
    category: "Event",
    date: "2026-10-05",
    image: "/gallery/iac-2026/poster-1.jpg",
    imageAlt: "Punya Malaiya Jain beside the electrospray-array poster on a digital display at IAC 2026",
    link: { href: "/gallery?album=electrospray-array-poster-at-iac-2026", label: "View photos" },
  },
  {
    headline: "Two biofuel combustion papers at ISABE 2026",
    description:
      "Jay Shiv Dixit presented the group's numerical and experimental work on biofuel combustion with a hybrid injector at the 27th ISABE Conference, alongside a second paper on the injector's design.",
    category: "Event",
    date: "2026-09-25",
    image: "/gallery/isabe-2026/talk.jpg",
    imageAlt: "Jay Shiv Dixit presenting a slide on the need for advanced combustion technology",
    link: { href: "/gallery?album=biofuel-combustion-talk-at-isabe-2026", label: "View photos" },
  },
];
