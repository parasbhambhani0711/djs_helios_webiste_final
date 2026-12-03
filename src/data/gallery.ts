export type GalleryYearKey =
  | "all"
  | "2025-26-and-2026-27"
  | "2024-25"
  | "2022-23"
  | "2019-20"
  | "2018-19"
  | "2017-18";

export interface GalleryMediaItem {
  id: string;
  yearKey: Exclude<GalleryYearKey, "all">;
  yearLabel: string;
  type: "image" | "video";
  src: string;
  poster?: string;
  title: string;
  caption: string;
  category: "Track & Testing" | "Workshop & Build" | "Competitions & Awards" | "Press & Media";
}

export const GALLERY_YEAR_GROUPS: {
  key: GalleryYearKey;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    key: "all",
    label: "All Seasons (2017–2027)",
    shortLabel: "All Seasons",
    description: "Every archived build, track test, workshop session, and competition milestone.",
  },
  {
    key: "2025-26-and-2026-27",
    label: "2025–26 & 2026–27",
    shortLabel: "25–26 / 26–27",
    description: "Current workshop fabrication, subsystem testing, and solar-electric track development.",
  },
  {
    key: "2024-25",
    label: "2024–25",
    shortLabel: "24–25",
    description: "Bharat Solar Vehicle Challenge (Coimbatore), technical scrutineering clearance, and pit testing.",
  },
  {
    key: "2022-23",
    label: "2022–23",
    shortLabel: "22–23",
    description: "Electric Solar Vehicle Championship 3000 return season and Go Green – Future Award.",
  },
  {
    key: "2019-20",
    label: "2019–20",
    shortLabel: "19–20",
    description: "1st place in Business Plan & Cost Report against a 120-team national grid.",
  },
  {
    key: "2018-19",
    label: "2018–19",
    shortLabel: "18–19",
    description: "Holding both Electric Solar Vehicle Championship and Indo-Asian Solar Challenge titles simultaneously.",
  },
  {
    key: "2017-18",
    label: "2017–18",
    shortLabel: "17–18",
    description: "Mumbai's first student-built solar electric car completing dynamic events on national debut.",
  },
];

export const GALLERY_ITEMS: GalleryMediaItem[] = [
  // 2025-26 & 2026-27
  {
    id: "26-track-run",
    yearKey: "2025-26-and-2026-27",
    yearLabel: "2025–26 & 2026–27",
    type: "video",
    src: "/gallery/hero-track-mp4.mp4",
    poster: "/gallery/hero-track.png",
    title: "Solar Electric Track Testing",
    caption: "Dynamic test laps validating solar-battery propulsion and handling response.",
    category: "Track & Testing",
  },
  {
    id: "26-workshop-film",
    yearKey: "2025-26-and-2026-27",
    yearLabel: "2025–26 & 2026–27",
    type: "video",
    src: "/gallery/workshop.mp4",
    poster: "/departments/chassis.png",
    title: "Inside the DJS Helios Workshop",
    caption: "In-house machining, fabrication, and electrical integration at Dwarkadas J. Sanghvi College of Engineering.",
    category: "Workshop & Build",
  },
  {
    id: "26-hero-still",
    yearKey: "2025-26-and-2026-27",
    yearLabel: "2025–26 & 2026–27",
    type: "image",
    src: "/gallery/hero-track.png",
    title: "Trackside Aerodynamic Profile",
    caption: "Monocrystalline solar array canopy mounted on the latest chassis edition.",
    category: "Track & Testing",
  },
  {
    id: "26-edition-display",
    yearKey: "2025-26-and-2026-27",
    yearLabel: "2025–26 & 2026–27",
    type: "image",
    src: "/hall-of-fame/timeline/2026.jpg",
    title: "Current Competition Edition",
    caption: "Complete solar electric vehicle prepared for endurance and acceleration evaluation.",
    category: "Competitions & Awards",
  },
  {
    id: "26-chassis-build",
    yearKey: "2025-26-and-2026-27",
    yearLabel: "2025–26 & 2026–27",
    type: "image",
    src: "/departments/chassis.png",
    title: "Mechanical & Chassis Assembly",
    caption: "Chromoly spaceframe jigging and structural weld verification in the workshop.",
    category: "Workshop & Build",
  },
  {
    id: "26-powertrain-bay",
    yearKey: "2025-26-and-2026-27",
    yearLabel: "2025–26 & 2026–27",
    type: "image",
    src: "/departments/powertrain.jpg",
    title: "Powertrain & Lithium Pack Integration",
    caption: "48-volt lithium iron phosphate pack and 4.5 kilowatt hub motor calibration.",
    category: "Workshop & Build",
  },
  {
    id: "26-electronics-bench",
    yearKey: "2025-26-and-2026-27",
    yearLabel: "2025–26 & 2026–27",
    type: "image",
    src: "/departments/electronics.jpg",
    title: "Electronics & Solar Bench Testing",
    caption: "Circuit board debugging, wiring loom routing, and safety interlock verification.",
    category: "Workshop & Build",
  },
  {
    id: "26-ssb-setup",
    yearKey: "2025-26-and-2026-27",
    yearLabel: "2025–26 & 2026–27",
    type: "image",
    src: "/departments/ssb.jpg",
    title: "Suspension, Steering & Brakes Setup",
    caption: "Alignment calibration and hydraulic disc brake pressure testing.",
    category: "Workshop & Build",
  },
  {
    id: "26-autonomous-test",
    yearKey: "2025-26-and-2026-27",
    yearLabel: "2025–26 & 2026–27",
    type: "image",
    src: "/departments/autonomous.jpg",
    title: "Automation & Strategy Validation",
    caption: "Perception sensors and live solar-energy strategy software testing.",
    category: "Workshop & Build",
  },
  {
    id: "26-marketing-crew",
    yearKey: "2025-26-and-2026-27",
    yearLabel: "2025–26 & 2026–27",
    type: "image",
    src: "/departments/marketing.jpg",
    title: "Marketing, Partnerships & Cost Presentation",
    caption: "Preparing partner collateral and national competition business briefs.",
    category: "Workshop & Build",
  },

  // 2024-25
  {
    id: "25-bsvc-vehicle",
    yearKey: "2024-25",
    yearLabel: "2024–25",
    type: "image",
    src: "/hall-of-fame/timeline/2024&2025.jpg",
    title: "Bharat Solar Vehicle Challenge Grid",
    caption: "Secured 5th Overall out of 12 teams in Coimbatore along with 3rd in Cost Evaluation.",
    category: "Competitions & Awards",
  },
  {
    id: "25-cohort-proof",
    yearKey: "2024-25",
    yearLabel: "2024–25",
    type: "image",
    src: "/gallery/proof-1.jpeg",
    title: "2024–25 Competition Squad",
    caption: "Students lined up alongside the solar electric vehicle before endurance checks.",
    category: "Competitions & Awards",
  },
  {
    id: "25-scrutineering-sticker",
    yearKey: "2024-25",
    yearLabel: "2024–25",
    type: "image",
    src: "/gallery/cleared-sticker.jpeg",
    title: "Technical Scrutineering Cleared",
    caption: "Official technical inspection pass clearance following mechanical and electrical audits.",
    category: "Competitions & Awards",
  },
  {
    id: "25-pit-prep",
    yearKey: "2024-25",
    yearLabel: "2024–25",
    type: "image",
    src: "/gallery/proof-3.jpeg",
    title: "Pit Lane Preparation",
    caption: "Final battery checks and tyre inspection moments before entering the dynamic track.",
    category: "Track & Testing",
  },
  {
    id: "25-sponsor-banner",
    yearKey: "2024-25",
    yearLabel: "2024–25",
    type: "image",
    src: "/gallery/sponsor-banner.jpeg",
    title: "Trackside Partner Backdrop",
    caption: "Showcasing technical and industry sponsors inside the competition paddock.",
    category: "Competitions & Awards",
  },
  {
    id: "25-press",
    yearKey: "2024-25",
    yearLabel: "2024–25",
    type: "image",
    src: "/hall-of-fame/media/news5.png",
    title: "2024 Podium Media Highlight",
    caption: "Press recognition for All India Cost and Design Evaluation podium finishes.",
    category: "Press & Media",
  },

  // 2022-23
  {
    id: "23-comeback-track",
    yearKey: "2022-23",
    yearLabel: "2022–23",
    type: "image",
    src: "/gallery/proof-2.jpeg",
    title: "Post-Pandemic Return to Track",
    caption: "Electric Solar Vehicle Championship 3000 comeback finishing 8th overall.",
    category: "Track & Testing",
  },
  {
    id: "23-press",
    yearKey: "2022-23",
    yearLabel: "2022–23",
    type: "image",
    src: "/hall-of-fame/media/news4.png",
    title: "Go Green – Future Award Coverage",
    caption: "Published coverage celebrating innovation and sustainable solar vehicle design.",
    category: "Press & Media",
  },

  // 2019-20
  {
    id: "19-track-edition",
    yearKey: "2019-20",
    yearLabel: "2019–20",
    type: "image",
    src: "/hall-of-fame/timeline/2019.jpg",
    title: "2019 National Grid Entry",
    caption: "Finished 7th out of 120 national teams and won 1st in Business Plan & Cost Report.",
    category: "Competitions & Awards",
  },
  {
    id: "19-endurance-trophies",
    yearKey: "2019-20",
    yearLabel: "2019–20",
    type: "image",
    src: "/gallery/trophy-2.jpeg",
    title: "National Trophy Collection",
    caption: "Trophies earned for acceleration pace, business planning, and endurance reliability.",
    category: "Competitions & Awards",
  },
  {
    id: "19-press",
    yearKey: "2019-20",
    yearLabel: "2019–20",
    type: "image",
    src: "/hall-of-fame/media/news3.png",
    title: "2019 Business & Acceleration Press Feature",
    caption: "Campus and regional press highlight for consecutive national business plan victories.",
    category: "Press & Media",
  },

  // 2018-19
  {
    id: "18-championship-car",
    yearKey: "2018-19",
    yearLabel: "2018–19",
    type: "image",
    src: "/hall-of-fame/timeline/2018.png",
    title: "Dual National Champions Car",
    caption: "Overall winners at both Electric Solar Vehicle Championship and Indo-Asian Solar Challenge.",
    category: "Competitions & Awards",
  },
  {
    id: "18-overall-trophy",
    yearKey: "2018-19",
    yearLabel: "2018–19",
    type: "image",
    src: "/gallery/trophy-1.jpeg",
    title: "2018 Overall Championship Trophy",
    caption: "Awarded All India Rank 1 in Adventure Class alongside Design, Endurance, and Hill Climb.",
    category: "Competitions & Awards",
  },
  {
    id: "18-press",
    yearKey: "2018-19",
    yearLabel: "2018–19",
    type: "image",
    src: "/hall-of-fame/media/news2.jpg",
    title: "2018 Double National Title Newspaper Story",
    caption: "Feature reporting on DJS Helios holding both premier national solar car titles together.",
    category: "Press & Media",
  },

  // 2017-18
  {
    id: "17-maiden-prototype",
    yearKey: "2017-18",
    yearLabel: "2017–18",
    type: "image",
    src: "/hall-of-fame/timeline/2017.jpg",
    title: "2017 Maiden Prototype",
    caption: "Mumbai's first student-built solar electric car — Go Green Award winner out of 137 teams.",
    category: "Competitions & Awards",
  },
  {
    id: "17-press",
    yearKey: "2017-18",
    yearLabel: "2017–18",
    type: "image",
    src: "/hall-of-fame/media/news1.png",
    title: "Inaugural Season Press Feature",
    caption: "First news feature spotlighting DJSCE students entering India's national solar car grid.",
    category: "Press & Media",
  },
];
