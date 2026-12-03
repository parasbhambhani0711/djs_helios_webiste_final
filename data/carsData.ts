export interface CarDetail {
  id: string;
  version: string;
  name: string;
  codename?: string;
  year: string;
  season: string;
  status: string;
  badge: string;
  image: string;
  heroHeadline: string;
  summary: string;
  description: string;
  specs: {
    topSpeed: string;
    range: string;
    chassis: string;
    motor: string;
    solarOutput: string;
    batteryPack: string;
    curbWeight: string;
    wheelCount: string;
  };
  keyFeatures: string[];
  achievements: string[];
}

export const HELIOS_CARS: CarDetail[] = [
  {
    id: "helios-3-0",
    version: "v3.0",
    name: "Helios 3.0",
    codename: "Next-Gen 3-Wheeler",
    year: "2026",
    season: "2025 - 2026",
    status: "SEVC 2026 Contender",
    badge: "Current Flagship",
    image: "/hall-of-fame/timeline/2026.jpg",
    heroHeadline: "Aerodynamic Mastery & High-Efficiency Solar Propulsion",
    summary:
      "Engineered for the Solar Electrical Vehicle Championship (SEVC 2026). Features a custom lightweight 3-wheeler aerodynamic chassis, high-efficiency monocrystalline solar PV cell array, and direct-drive BLDC hub motor.",
    description:
      "Helios 3.0 represents the cutting edge of student solar vehicle engineering. Developed by over 45 multidisciplinary engineering students at DJSCE, it integrates composite lightweight body panels, advanced telemetric sensor fusion over CAN Bus, and proprietary regenerative braking systems optimized for Coimbatore's technical track layout.",
    specs: {
      topSpeed: "60+ km/h",
      range: "70+ km (single charge)",
      chassis: "Custom 3-Wheeler Lightweight Spaceframe",
      motor: "High-Torque BLDC Hub Motor",
      solarOutput: "1.2 kW Peak Array",
      batteryPack: "Lithium-Ion Custom Pack with Smart BMS",
      curbWeight: "Lightweight Optimized",
      wheelCount: "3 Wheels (Reverse Trike Configuration)",
    },
    keyFeatures: [
      "Custom 3-wheeler configuration for minimized rolling resistance",
      "Integrated monocrystalline PV roof array with MPPT charging",
      "CAN-bus telemetry streaming real-time cell temperatures & SoC",
      "Ergonomic carbon cockpit design ensuring rapid driver ingress/egress",
    ],
    achievements: [
      "Solar Electric Vehicle Championship (SEVC 2026) Competitor",
      "2nd Rank in Business Plan Presentation",
      "3rd Rank in Engineering Innovation Round",
      "Passed all rigorous dynamic brake & stability scrutiny tests on track",
    ],
  },
  {
    id: "helios-2-5",
    version: "v2.5",
    name: "Helios 2.5",
    codename: "The Endurance Champion",
    year: "2024 - 2025",
    season: "2024 - 2025",
    status: "AIR 5 (SEVC) & AIR 6 (BSVC)",
    badge: "Dual Top-10 Finisher",
    image: "/hall-of-fame/timeline/2024&2025.jpg",
    heroHeadline: "Proven Track Endurance & Consecutive National Top Finishes",
    summary:
      "Competed at SEVC 2025 (All India Rank 5) and BSVC 2024 (All India Rank 6). Achieved a reliable 70 km single-charge track endurance run with consistent lap times.",
    description:
      "Helios 2.5 was built to maximize power density and real-world race longevity. Tested rigorously under diverse track conditions, the car's precision-tuned double wishbone geometry and thermal management enabled it to outlast dozens of competitors across national endurance rounds.",
    specs: {
      topSpeed: "55 km/h",
      range: "70 km",
      chassis: "Chromoly Tubular Spaceframe",
      motor: "Direct-Drive BLDC Motor",
      solarOutput: "1.0 kW Peak Array",
      batteryPack: "High Discharge Li-ion Modular Pack",
      curbWeight: "145 kg",
      wheelCount: "3 Wheels",
    },
    keyFeatures: [
      "Proven 70 km continuous track endurance without thermal throttling",
      "Aero-cowling composite nosecone minimizing frontal stagnation",
      "Active cell balancing circuitry developed in-house",
      "Dual hydraulic circuit disc brakes for instantaneous stopping distance",
    ],
    achievements: [
      "All India Rank 5 at SEVC 2025",
      "All India Rank 6 at BSVC 2024",
      "Flawless 70 km single-charge endurance run without mechanical failure",
    ],
  },
  {
    id: "version-03",
    version: "v3",
    name: "Version 03 (The Defender)",
    codename: "The Defender",
    year: "2019",
    season: "2018 - 2019",
    status: "AIR 7 at ESVC 2019",
    badge: "Defending Champions",
    image: "/hall-of-fame/timeline/2019.jpg",
    heroHeadline: "Asia's Defending Contender & Business Plan Victory",
    summary:
      "Returned to ESVC 2019 as defending champions. Ranked 7th overall out of 120 participating teams, securing 1st in Business Plan and Cost Report, and 2nd in Acceleration.",
    description:
      "Following our historic 2018 double championship, Version 03 was christened 'The Defender'. It brought high-performance acceleration upgrades, refined roll-cage safety, and commercial-readiness presentations that won 1st place in Business Plan and Cost Analysis across Asia.",
    specs: {
      topSpeed: "65 km/h",
      range: "65 km",
      chassis: "Reinforced FIA-Compliant Spaceframe",
      motor: "High Efficiency BLDC Drive",
      solarOutput: "1.0 kW Solar Array",
      batteryPack: "Advanced Li-ion Energy Storage",
      curbWeight: "160 kg",
      wheelCount: "4 Wheels",
    },
    keyFeatures: [
      "1st Place in Business Plan and Cost Report across 120 Asian universities",
      "2nd Place in Acceleration Sprint test",
      "Advanced driver display cockpit with speed and energy telemetry",
      "Enhanced roll cage safety exceeding competition threshold standards",
    ],
    achievements: [
      "Ranked 7th Overall out of 120 participating Asian teams",
      "1st Place in Business Plan and Cost Report",
      "2nd Place in Acceleration Round",
      "2nd Place in Pre-Virtuals",
    ],
  },
  {
    id: "merlin-v2",
    version: "v2",
    name: "Merlin (Version 02)",
    codename: "Merlin",
    year: "2018",
    season: "2017 - 2018",
    status: "Dual Asian Champions (ESVC & IASC)",
    badge: "Champions of Asia",
    image: "/hall-of-fame/timeline/2018.png",
    heroHeadline: "The Undefeated Crown — First Team in History to Hold Both Titles",
    summary:
      "Outperformed ~120 teams to claim the Overall Asian Championship at ESVC 2018 and the Championship title at IASC 2018, establishing DJS Helios as Asia's premier solar vehicle team.",
    description:
      "Merlin made history in 2018. Winning 1st in Acceleration, 1st in Hill Climb, 1st in Business Plan, and Runners-Up in Endurance and Design, Merlin swept both ESVC and IASC in the same year—a monumental feat never before achieved by any student team in Asia.",
    specs: {
      topSpeed: "75 km/h",
      range: "80 km",
      chassis: "Ultra-Lightweight Tubular Chassis",
      motor: "Dual Motor Direct Hub Assembly",
      solarOutput: "1.1 kW High-Grade Flexible PV",
      batteryPack: "Custom High-Density Lithium Pack",
      curbWeight: "150 kg",
      wheelCount: "4 Wheels",
    },
    keyFeatures: [
      "Crowned Champions of Asia 2018 across all categories",
      "Swept 1st in Acceleration, Hill Climb, and Business/Cost",
      "Only team in history to win both ESVC and IASC simultaneously",
      "Over 10 trophies earned in a single competition season",
    ],
    achievements: [
      "1st Rank in ESVC 2018 Adventure Class Vehicles",
      "1st Rank in IASC 2018 Adventure Class Vehicles",
      "1st Place in Acceleration Test & Hill Climb",
      "Runners-Up in Endurance & Design Innovation",
    ],
  },
  {
    id: "version-01",
    version: "v1",
    name: "Version 01 (Pioneer)",
    codename: "The Pioneer",
    year: "2017",
    season: "2015 - 2017",
    status: "Go Green Award Winner",
    badge: "Founding Prototype",
    image: "/hall-of-fame/timeline/2017.jpg",
    heroHeadline: "Where It All Began — DJSCE's Very First Solar Race Car",
    summary:
      "Designed and manufactured from scratch, Version 01 debuted at ESVC 2017, securing 22nd rank out of 137 teams and winning the prestigious Go Green Award.",
    description:
      "Version 01 was the foundation upon which DJS Helios was built. A group of ambitious engineering students at DJSCE turned sketches and raw steel tubes into a fully functional solar-electric race vehicle, validating track-worthiness and clearing technical inspection on debut.",
    specs: {
      topSpeed: "45 km/h",
      range: "50 km",
      chassis: "Mild Steel Tubular Spaceframe",
      motor: "BLDC Traction Motor",
      solarOutput: "800W Roof PV System",
      batteryPack: "Lead-Acid / Li-ion Hybrid Pack",
      curbWeight: "185 kg",
      wheelCount: "4 Wheels",
    },
    keyFeatures: [
      "Inaugural prototype fabricated 100% in-house at DJSCE",
      "Cleared all dynamic stability, brake, and tilt scrutiny tests",
      "Earned the Go Green Award for eco-friendly engineering",
      "Laid the technical and organizational bedrock for future championship wins",
    ],
    achievements: [
      "Won the Go Green Award at ESVC 2017",
      "Ranked 22nd Overall out of 137 participating universities",
      "Runners-Up in People's Choice Award",
      "Successfully finished all track dynamic events",
    ],
  },
];
