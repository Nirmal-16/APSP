import type { Media } from "@/data/media";

// Research areas shown on the Home and Research pages, in display order.
// Area titles and topic names come from the client. Area summaries and
// topic descriptions are drafts — send them to the client to confirm.
//
// Topic media is the lab's own where the client sent it (December 2026 Drive
// folder); the rest are SAMPLES from Wikimedia Commons, each with its source
// and license noted in a comment beside it. To replace one, put the new photo in /public/research
// and change `src` and `alt`. An optional `caption` shows over the image.

// Shown in search results and link previews. draft
export const researchDescription =
  "Our work spans four connected areas — clean energy, plasma technologies, space propulsion and other emerging technologies.";

// How the group works — each line is backed by the team's own bios.
export const researchApproach = [
  {
    title: "Experimental",
    text: "Laboratory studies of injectors, flames and electrospray thruster prototypes.",
  },
  {
    title: "Computational",
    text: "Combustion simulation in ANSYS Fluent and particle-in-cell modelling of thruster plumes in OpenFOAM.",
  },
  {
    title: "Physics-based modelling",
    text: "Models that link fundamental mechanisms to device design, from single injectors to multi-emitter thruster arrays.",
  },
];

// `icon` keys map to lucide-react icons via src/components/icons/research-icon.tsx
export type ResearchIconKey = "leaf" | "atom" | "rocket" | "sparkles";

// One focus area; opens in a popup on the Research page.
interface ResearchTopic {
  name: string;
  description: string;
  details?: string[]; // extra paragraphs shown in the popup
  media: Media; // image, video or 3D model
  // More photos and videos. The popup slides through these after `media`, with
  // a thumbnail for each.
  // Videos need a `poster` so their thumbnail has a picture.
  gallery?: Media[];
}

export type ResearchAreaSlug = "clean-energy" | "plasma-technologies" | "space-propulsion" | "other-technologies";

export interface ResearchArea {
  slug: ResearchAreaSlug;
  title: string;
  subtitle: string;
  summary: string;
  icon: ResearchIconKey;
  image: { src: string; alt: string }; // the lab's own photo, beside the area's text on the Research page
  topics: ResearchTopic[];
}

export const researchAreas: ResearchArea[] = [
  {
    slug: "clean-energy",
    icon: "leaf",
    image: {
      src: "/research/atvc-cavity-flame-photo-2.jpg",
      alt: "Blue cavity flame in the group's annular trapped vortex combustor",
    },
    title: "Clean Energy",
    subtitle: "Biofuels and Sustainable Aviation Fuels",
    summary:
      "Cleaner fuels and the combustion systems that burn them — from biofuels and sustainable aviation fuels to gas turbines, rocket engines, and injectors.",
    topics: [
      {
        name: "Biofuel and Alternative Fuels",
        description:
          "Characterising the combustion and emission behaviour of bio-derived and alternative fuels as replacements for conventional fossil fuels.",
        media: {
          type: "image",
          src: "/research/biofuels.jpg",
          alt: "Sample bottles of algae oil, blended algae oil and corn oil biofuels",
          // Sample image: Biofuel samples · USDA / Lance Cheung (public domain)
        },
      },
      {
        name: "Sustainable Aviation Fuels",
        description:
          "Evaluating sustainable aviation fuel blends for spray, ignition, and combustion performance under aviation-relevant conditions.",
        media: {
          type: "image",
          src: "/research/sustainable-aviation-fuel.jpg",
          alt: "Fuel tanks and a fuel truck at Frankfurt Airport with a Sustainable Aviation Fuel sign",
          // Sample image: Sustainable aviation fuel at Frankfurt Airport · Ubahnverleih (CC0)
        },
      },
      {
        name: "Gas Turbine Engines, Rocket Engines, and Industrial Burners",
        description:
          "Applying cleaner fuels across practical combustors — gas turbine engines, rocket engines, and industrial burners.",
        // From the client's ATVC slides (Research/Clean-Energy/ATVC.pptx).
        details: [
          "One of the group's combustors is an annular trapped vortex combustor (ATVC), where fuel is injected into cavities that hold the flame. Compared with a conventional combustor, the trapped vortex gives a longer fuel residence time, better mixing and enhanced flame stability, with low NOx, reduced emission pollutants and wide operating regimes.",
        ],
        media: {
          type: "video",
          src: "/research/atvc-cavity-flame-1.mp4",
          poster: "/research/atvc-cavity-flame-1.jpg",
          caption: "Cavity flame in the group's annular trapped vortex combustor.",
        },
        gallery: [
          {
            type: "video",
            src: "/research/atvc-cavity-flame-2.mp4",
            poster: "/research/atvc-cavity-flame-2.jpg",
            caption: "A second cavity-flame run in the annular trapped vortex combustor.",
          },
          {
            type: "image",
            src: "/research/atvc-cavity-flame-photo-1.jpg",
            alt: "Blue flame glowing inside the cavity of the annular trapped vortex combustor",
          },
          {
            type: "image",
            src: "/research/atvc-cavity-flame-photo-2.jpg",
            alt: "Cavity flame in the annular trapped vortex combustor, seen through the viewing window",
          },
          {
            type: "image",
            src: "/research/atvc-combustor-hardware.jpg",
            alt: "The annular trapped vortex combustor hardware with its fuel and air lines",
          },
        ],
      },
      {
        name: "Hybrid Pintle Injector",
        description:
          "Pintle injector designs for hybrid propulsion, aimed at stable mixing and throttleable operation.",
        media: {
          type: "image",
          src: "/research/pintle-injector-spray.jpg",
          alt: "Spray sheet from a pintle injector with inner and outer flow",
          // Sample image: Pintle injector spray · Christopher Nilsen (CC0)
        },
      },
    ],
  },
  {
    slug: "plasma-technologies",
    icon: "atom",
    image: {
      src: "/research/microwave-laser-plasma-frame-2.jpg",
      alt: "Bright laser-induced plasma kernel during a microwave pulse, from the group's experiments",
    },
    title: "Plasma Technologies",
    subtitle: "Plasma for ignition and combustion",
    summary:
      "Using plasma to control ignition and combustion — from plasma-assisted ignition to microwave-enhanced laser-induced plasma.",
    topics: [
      {
        name: "Plasma-assisted Combustion / Ignition",
        description:
          "Using non-equilibrium plasma to generate reactive species that shorten ignition delay, extend lean limits, and stabilise flames.",
        media: {
          type: "image",
          src: "/research/plasma-discharge.jpg",
          alt: "Branching plasma discharge streamers glowing above an electrode",
          // Sample image: Plasma discharge streamers · Themarnicle (CC BY 4.0)
        },
      },
      {
        name: "Microwave-enhanced Laser-induced Plasma",
        description:
          "Coupling microwave energy into a laser-induced plasma kernel to enlarge and sustain it, for ignition and diagnostic applications.",
        // From the client's slides (Research/Plasma-Technologies/Microwave-plasma.pptx).
        details: [
          "Microwave pulses (2.45 GHz) excite, ionise and dissociate the gas; as it relaxes, active species such as O, H and OH are produced and the gas temperature rises. The minimum flame kernel is reached sooner, giving faster ignition.",
          "In the group's experiments, the ignition success rate depends on the microwave pulse width at small pulse widths, and becomes insensitive to it at longer pulse widths.",
        ],
        media: {
          type: "video",
          src: "/research/microwave-laser-plasma.mp4",
          poster: "/research/microwave-laser-plasma.jpg",
          caption: "Time-series images of microwave pulses coupling with a laser-induced plasma.",
        },
        gallery: [
          {
            type: "image",
            src: "/research/microwave-laser-plasma-frame-1.jpg",
            alt: "Laser-induced plasma kernel at a microwave pulse, frame from the time series",
          },
          {
            type: "image",
            src: "/research/microwave-laser-plasma-frame-2.jpg",
            alt: "Bright plasma kernel at a consecutive microwave pulse, frame from the time series",
          },
          {
            type: "image",
            src: "/research/microwave-laser-plasma-frame-3.jpg",
            alt: "Plasma kernel at an intermediate frame between microwave pulses",
          },
          {
            type: "image",
            src: "/research/microwave-plasma-hardware.jpg",
            alt: "Metal flange and electrode hardware used in the microwave and laser plasma experiments",
          },
          {
            type: "image",
            src: "/research/ignition-success-vs-pulse-width.png",
            alt: "Chart of ignition success rate against microwave pulse width at 10, 16 and 20 kHz",
          },
          {
            type: "image",
            src: "/research/plasma-temperature-vs-ignition-probability.png",
            alt: "Chart of rotational and vibrational plasma temperature against ignition success rate",
          },
        ],
      },
    ],
  },
  {
    slug: "space-propulsion",
    icon: "rocket",
    image: {
      src: "/research/electrospray-experiment-frame-1.jpg",
      alt: "Backlit needle array during one of the group's electrospray experiments",
    },
    title: "Space Propulsion",
    subtitle: "Satellite and electric propulsion",
    summary:
      "Propulsion for spacecraft — electric thrusters that deliver precise, efficient thrust, through to nuclear concepts for deep space.",
    topics: [
      {
        name: "Satellite Propulsion",
        description:
          "Propulsion systems for orbit raising, station-keeping, and attitude control of satellites.",
        media: {
          type: "video",
          src: "/research/electrospray-satellite-application.mp4",
          poster: "/research/electrospray-satellite-application.jpg",
          caption: "The group's electrospray thruster on a small satellite — visualisation by Punya Malaiya Jain.",
        },
        gallery: [
          {
            type: "image",
            src: "/research/electrospray-cubesat-render.jpg",
            alt: "Render of a small satellite with solar panels carrying the electrospray thruster, above Earth",
          },
        ],
      },
      {
        name: "Electrospray Propulsion",
        description:
          "Electrostatic extraction of ions and charged droplets from an ionic-liquid Taylor cone, giving precise micro-newton level thrust.",
        // From Punya Malaiya Jain's slides (Lab Members/Punya Jain/Research_Work.pptx).
        details: [
          "Packing many emitters into an array loses efficiency, through electrostatic shielding, thermal–electric feedback and plume overlap. The group's multiphysics model is verified against published single-emitter data, extended to multi-emitter arrays — where it reproduces the published array-efficiency band — and then used to choose the propellant that gives the highest thrust density.",
        ],
        media: {
          type: "video",
          src: "/research/electrospray-experiment-water.mp4",
          poster: "/research/electrospray-experiment-water.jpg",
          caption: "Laboratory experiment with a multi-emitter electrospray array, using water.",
        },
        // Punya Malaiya Jain's videos, renders and figures.
        gallery: [
          {
            type: "video",
            src: "/research/electrospray-experiment-ethanol.mp4",
            poster: "/research/electrospray-experiment-ethanol.jpg",
            caption: "Laboratory experiment with the electrospray array, using ethanol.",
          },
          {
            type: "video",
            src: "/research/electrospray-assembly-3d.mp4",
            poster: "/research/electrospray-assembly-3d.jpg",
            caption: "3D model of the experimental setup, assembled — by Punya Malaiya Jain.",
          },
          {
            type: "video",
            src: "/research/electrospray-exploded-view.mp4",
            poster: "/research/electrospray-exploded-view.jpg",
            caption: "Exploded view of the electrospray thruster's parts — by Punya Malaiya Jain.",
          },
          {
            type: "image",
            src: "/research/electrospray-thruster-render.jpg",
            alt: "Render of the multi-needle electrospray thruster mounted between threaded rods, with high-voltage leads",
          },
          {
            type: "image",
            src: "/research/electrospray-exploded-diagram.png",
            alt: "Labelled exploded diagram of the setup: syringe infusion pump, mounting plate, propellant tank, extractor plate, needle array, nylon screws, LED light and HV leads",
          },
          {
            type: "image",
            src: "/research/electrospray-multi-emitter-geometry.png",
            alt: "Multi-emitter geometry with varying pitch distance between needles",
          },
          {
            type: "image",
            src: "/research/electrospray-needle-interference.png",
            alt: "Diagram of interference between neighbouring needles in an emitter array",
          },
          {
            type: "image",
            src: "/research/electrospray-experiment-frame-1.jpg",
            alt: "Backlit silhouette of the needle array during an electrospray experiment",
          },
          {
            type: "image",
            src: "/research/electrospray-experiment-frame-2.jpg",
            alt: "Close-up of the backlit needle array during an electrospray experiment",
          },
        ],
      },
      {
        name: "Field Emission Electric Propulsion (FEEP)",
        description:
          "Liquid-metal ions emitted under a strong electric field, offering very fine thrust control at high specific impulse.",
        media: {
          type: "image",
          src: "/research/ion-thruster.jpg",
          alt: "An electric ion thruster firing a blue ion beam in a vacuum chamber",
          // Sample image: Electric thruster test firing · NASA (public domain)
        },
      },
      {
        name: "Nuclear Propulsion",
        description:
          "Nuclear thermal and nuclear electric propulsion concepts for high-energy, long-duration deep-space missions.",
        media: {
          type: "image",
          src: "/research/nuclear-thermal-rocket.jpg",
          alt: "Artist's concept of a nuclear thermal rocket departing Earth for Mars",
          // Sample image: Nuclear thermal rocket concept · NASA / Pat Rawlings (public domain)
        },
      },
    ],
  },
  {
    slug: "other-technologies",
    icon: "sparkles",
    image: {
      src: "/research/oxygen-concentrator-setup-1.jpg",
      alt: "The group's laboratory-scale oxygen concentrator",
    },
    title: "Other Technologies",
    subtitle: "Small-scale combustion and life support",
    summary:
      "Applied projects beyond the core areas — compact combustion-based power and life support for high-altitude regions.",
    topics: [
      {
        name: "Meso-scale Combustion for Portable Devices",
        description:
          "Small-scale combustors that tap the high energy density of liquid and gaseous fuels to power compact, portable devices.",
        media: {
          type: "image",
          src: "/research/meso-combustor-flame-1.jpg",
          alt: "Small blue flame from the group's meso-scale combustor, against a dark background",
          caption: "Flame from the group's meso-scale combustor.",
        },
        // From Pugazhendhi R's slide: front and side views of the flame.
        gallery: [
          {
            type: "image",
            src: "/research/meso-combustor-flame-2.jpg",
            alt: "A second view of the flame from the meso-scale combustor",
          },
        ],
      },
      {
        name: "Life Support System for High-altitude Regions",
        description:
          "Systems that help sustain safe breathing conditions for people living and working at high altitude.",
        // From the client's slides (Research/Other-technologies/OCM.pptx and ATVC.pptx).
        details: [
          "The group has built an oxygen concentrator — a device that concentrates oxygen from ambient air — at laboratory scale. Where a conventional machine uses two adsorbent beds and many actuators, the new design uses a single bed controlled by one valve and orifices, with less zeolite, fewer electronics and simpler operation.",
          "It runs a rapid pressure-swing adsorption (PSA) cycle of about 14 s, delivers roughly 5–10 litres per minute at 93 ± 2% purity, and is compact and affordable, with a smaller carbon footprint and less electronic waste.",
        ],
        media: {
          type: "video",
          src: "/research/oxygen-concentrator-two-bed.mp4",
          poster: "/research/oxygen-concentrator-two-bed.jpg",
          caption: "The group's oxygen concentrator running at laboratory scale.",
        },
        gallery: [
          {
            type: "video",
            src: "/research/oxygen-concentrator-single-bed.mp4",
            poster: "/research/oxygen-concentrator-single-bed.jpg",
            caption: "The single-bed oxygen concentrator in operation.",
          },
          {
            type: "image",
            src: "/research/oxygen-concentrator-setup-1.jpg",
            alt: "Laboratory-scale oxygen concentrator: adsorbent column, valves and tubing on a frame",
          },
          {
            type: "image",
            src: "/research/oxygen-concentrator-setup-2.jpg",
            alt: "The oxygen concentrator setup beside its control computer",
          },
          {
            type: "image",
            src: "/research/oxygen-concentrator-purity-meter.jpg",
            alt: "Oxygen purity meter and pressure gauge connected to the concentrator's outlet",
          },
          {
            type: "image",
            src: "/research/oxygen-concentrator-control-screen.jpg",
            alt: "Computer screen showing the oxygen concentrator's control and monitoring software",
          },
        ],
      },
    ],
  },
];
