export interface SubsystemDivision {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  focusAreas: string[];
  image: string;
  imageAlt: string;
}

export interface CompetitionEdition {
  edition: string;
  seasonTag: string;
  competition: string;
  highlight: string;
  summary: string;
  highlights: string[];
  photo: string;
  photoAlt: string;
}

export interface TeamMember {
  name: string;
  initials: string;
  role: string;
  division: string;
  focus: string;
}

export interface PastCohort {
  season: string;
  achievement: string;
  groupPhoto: string;
  groupPhotoAlt: string;
  members: { name: string; detail: string }[];
}

export interface PartnerBrand {
  name: string;
  role: string;
}

export interface PressClipping {
  title: string;
  outlet: string;
  year: string;
  image: string;
  alt: string;
}

export const SITE_META = {
  teamName: "DJS Helios",
  tagline: "Solar Electric Vehicle Committee",
  college: "Dwarkadas J. Sanghvi College of Engineering",
  city: "Mumbai",
  founded: 2015,
  email: "djshelios@gmail.com",
  address:
    "Dwarkadas J. Sanghvi College of Engineering, Plot No. U-15, J.V.P.D. Scheme, Bhaktivedanta Swami Marg, Vile Parle (West), Mumbai 400056",
  facultyAdvisor: {
    name: "Dr. Bronin Cyriac",
    role: "Faculty Advisor",
    department: "Mechanical Engineering, Dwarkadas J. Sanghvi College of Engineering",
  },
  brochurePath: "/sponsors/helios-sponsorship-brochure.pdf",
  socials: [
    { name: "Instagram", href: "https://www.instagram.com/djs_helios/" },
    { name: "LinkedIn", href: "https://linkedin.com/company/djs-helios" },
    { name: "X", href: "https://x.com/djs_helios" },
    { name: "Facebook", href: "https://www.facebook.com/DJSHelios/" },
  ],
} as const;

export const SOLAR_ARCHITECTURE = [
  {
    label: "Solar Harvest",
    value: "Monocrystalline Array",
    detail: "Custom-encapsulated photovoltaic panels mounted flush onto the aerodynamic canopy.",
  },
  {
    label: "Energy Storage",
    value: "48 Volt Lithium Iron Phosphate Pack",
    detail: "In-house thermal management, cell balancing, and Battery Management System monitoring.",
  },
  {
    label: "Electric Propulsion",
    value: "4.5 Kilowatt Hub Motor",
    detail: "High-efficiency Brushless DC drive delivering up to 80–100 kilometres combined endurance range.",
  },
] as const;

export const COUNT_UP_STATS = [
  {
    target: 2,
    suffix: "",
    label: "National Titles Held Simultaneously",
    detail: "Overall champions at both ESVC and IASC in 2018",
  },
  {
    target: 11,
    suffix: "+",
    label: "Years Building Solar Cars",
    detail: "Continuously engineering solar electric vehicles since 2015",
  },
  {
    target: 45,
    suffix: "+",
    label: "Active Student Engineers",
    detail: "Working across six specialized vehicle engineering divisions",
  },
  {
    target: 5,
    suffix: "+",
    label: "National Competition Campaigns",
    detail: "Validated on endurance tracks across India since 2017",
  },
] as const;

export const VISION_2027 = {
  eyebrow: "Vision & SEVC 2027",
  headline: "Built for Tomorrow's Grid. Preparing for SEVC 2027.",
  summary:
    "We are engineering a lighter, more efficient solar electric vehicle for the Solar Electric Vehicle Championship (SEVC) 2027—advancing solar canopy capture, battery thermal reliability, and student-built clean mobility at Dwarkadas J. Sanghvi College of Engineering.",
  targetEvent: "Solar Electric Vehicle Championship (SEVC) 2027",
} as const;

export const STORY_CHAPTERS = [
  {
    era: "2015 – 2017",
    title: "Mumbai's First Student-Built Solar Car",
    body: "Founded in 2015 at Dwarkadas J. Sanghvi College of Engineering, a small cohort of undergraduates set out to solve a challenge no team in Mumbai had attempted: designing and fabricating a solar-powered electric race car completely from scratch. On national debut at the Electric Solar Vehicle Championship 2017 against 137 teams, DJS Helios cleared every technical audit and dynamic test round, bringing home the Go Green Award and finishing runner-up in People's Choice.",
    photo: "/archive/first-prototype-2017.jpg",
    photoAlt: "DJS Helios founders testing their inaugural 2017 rolling solar prototype",
  },
  {
    era: "2018 – 2019",
    title: "Dual National Champions Across India",
    body: "Building directly on track learnings from the debut season, the 2018 edition captured overall All India Rank 1 titles at both the Electric Solar Vehicle Championship and the Indo-Asian Solar Challenge simultaneously—sweeping Acceleration, Hill Climb, Design, Endurance, and Business Plan. In 2019, returning as defending champions against a 120-team grid, the team defended 1st place in Business Plan & Cost Report and took 2nd in Acceleration.",
    photo: "/archive/champions-2018-trophies.jpg",
    photoAlt: "DJS Helios 2018 championship squad holding overall trophies and winner check",
  },
  {
    era: "2022 – 2025",
    title: "Return to Endurance, Coimbatore Podiums & ESVC 2025",
    body: "Following the pandemic hiatus, DJS Helios returned at Electric Solar Vehicle Championship 3000 with upgraded solar encapsulation to win the Go Green – Future Award and 4th in Design prelims. In October 2024 at Bharat Solar Vehicle Challenge Season 1 in Coimbatore, the team placed 5th overall while winning 3rd All India in Cost Evaluation and 4th All India in Design Evaluation, followed by 6th Place at Electric Solar Vehicle Championship 2025.",
    photo: "/archive/bsvc-2024-banner-squad.jpg",
    photoAlt: "DJS Helios squad at Bharat Solar Vehicle Challenge in Coimbatore",
  },
  {
    era: "2026 – 2027",
    title: "SEVC 2026 Rank 5 & Road to SEVC 2027",
    body: "At Solar Electric Vehicle Championship (SEVC) 2026, our tubular chromoly prototype achieved All India Rank 5 in the Battery & Solar Electric Vehicle category alongside Vehicle Acceptance Protocol clearance and top-tier braking performance. Inside our workshop today, six divisions are iterating on aerodynamics, battery cooling, and efficiency for SEVC 2027.",
    photo: "/archive/team-2025-26.jpg",
    photoAlt: "DJS Helios Season 2025–26 team outside Dwarkadas J. Sanghvi College of Engineering",
  },
] as const;

export const KEY_HIGHLIGHTS = [
  {
    value: "2",
    label: "Overall national titles held simultaneously in 2018",
  },
  {
    value: "5+",
    label: "National competition entries since 2017",
  },
  {
    value: "2x",
    label: "Consecutive Business Plan national winners (2018 & 2019)",
  },
  {
    value: "2015",
    label: "Founded at Dwarkadas J. Sanghvi College of Engineering",
  },
] as const;

export const DIVISIONS: SubsystemDivision[] = [
  {
    id: "mechanical-chassis",
    number: "01",
    title: "Mechanical & Chassis",
    subtitle: "Structural frame, ergonomics & composite bodywork",
    summary:
      "Designs, simulates, and fabricates the chromoly spaceframe chassis, roll cage safety structure, driver cockpit ergonomics, and lightweight solar-carrying aero shell.",
    focusAreas: [
      "Finite Element Analysis for impact, torsional rigidity, and rollover safety",
      "AISI 4130 chromoly tube bending, notching, and Tungsten Inert Gas welding",
      "Aerodynamic bodywork packaging engineered to carry full surface solar panels",
    ],
    image: "/departments/chassis.png",
    imageAlt: "DJS Helios Mechanical and Chassis team working on the solar electric vehicle spaceframe",
  },
  {
    id: "suspension-steering-brakes",
    number: "02",
    title: "Suspension, Steering & Brakes",
    subtitle: "Vehicle dynamics, handling & stopping performance",
    summary:
      "Engineers the complete kinematic geometry, double-wishbone front and swing-arm rear suspension, precision steering linkage, and dual-circuit hydraulic braking system.",
    focusAreas: [
      "Suspension travel and camber curve optimization for national endurance tracks",
      "Ackermann steering geometry tuned for tight slalom and autocross agility",
      "Calibrated hydraulic disc braking tested to a 5.7-metre stopping benchmark",
    ],
    image: "/departments/ssb.jpg",
    imageAlt: "Suspension, Steering and Brakes assembly on the DJS Helios solar electric vehicle",
  },
  {
    id: "powertrain",
    number: "03",
    title: "Powertrain",
    subtitle: "Electric motor drive, lithium battery pack & efficiency",
    summary:
      "Selects, integrates, and validates the 4.5 kilowatt Brushless DC hub motor, Field Oriented Control inverter, and 48-volt 6.96 kilowatt-hour lithium iron phosphate battery pack.",
    focusAreas: [
      "Custom spot-welded battery modules with active temperature and current sensing",
      "Maximum Power Point Tracking solar integration feeding traction storage",
      "Regenerative braking calibration and thermal endurance profiling",
    ],
    image: "/departments/powertrain.jpg",
    imageAlt: "DJS Helios Powertrain engineering division integrating the electric motor and battery system",
  },
  {
    id: "electronics-solar",
    number: "04",
    title: "Electronics & Solar",
    subtitle: "Solar encapsulation, circuit boards & safety telemetry",
    summary:
      "Builds the monocrystalline solar array layout, low-voltage harness, custom STM32 control boards, SafeBlink signal modules, and live driver telemetry instrumentation.",
    focusAreas: [
      "Monocrystalline silicon cell soldering, series-parallel stringing, and encapsulation",
      "Custom printed circuit boards for battery cooling, hazard control, and fault interlocks",
      "High-voltage isolation checks, emergency shutdown switches, and data logging",
    ],
    image: "/departments/electronics.jpg",
    imageAlt: "DJS Helios Electronics and Solar team testing wiring harness and circuit boards",
  },
  {
    id: "automation-strategy",
    number: "05",
    title: "Automation & Strategy",
    subtitle: "Autonomous driver assistance, energy pacing & race telemetry",
    summary:
      "Develops vision-based lane detection, obstacle alerting, and real-time solar energy budgeting algorithms that help the driver pace long endurance stints efficiently.",
    focusAreas: [
      "Level 2 autonomous assistance and forward-facing perception testing",
      "Live state-of-charge versus solar irradiance forecasting for race strategy",
      "Custom telemetry dashboards tracking motor temperature and energy consumption",
    ],
    image: "/departments/autonomous.jpg",
    imageAlt: "DJS Helios Automation and Strategy division testing sensors and software",
  },
  {
    id: "marketing-management",
    number: "06",
    title: "Marketing & Management",
    subtitle: "Industry partnerships, cost evaluation & business plan",
    summary:
      "Manages corporate sponsorships, supplier logistics, cost-report documentation, media outreach, and the Business Plan presentation judged at national solar championships.",
    focusAreas: [
      "2x consecutive National Winners in Business Plan & Cost Evaluation (2018 & 2019)",
      "Technical partnership coordination with simulation, solar, and machining sponsors",
      "Competition logistics, media documentation, and campus engineering outreach",
    ],
    image: "/departments/marketing.jpg",
    imageAlt: "DJS Helios Marketing and Management team presenting and coordinating partnerships",
  },
];

export const EDITIONS: CompetitionEdition[] = [
  {
    edition: "2025–26 Edition",
    seasonTag: "SEVC 2026",
    competition: "Solar Electric Vehicle Championship 2026",
    highlight: "All India Rank 5 (BEV/SEV) · VAP Clearance & Top-Tier Braking",
    summary:
      "Built on a 1-inch 1.6 mm tubular chromoly spaceframe with double-wishbone front suspension and a customized 48-volt battery architecture—securing 5th place overall nationally in the Battery & Solar Electric Vehicle category.",
    highlights: [
      "All India Rank 5 in the Battery & Solar Electric Vehicle category",
      "Cleared Vehicle Acceptance Protocol and earned top-tier braking recognition",
      "In-house SafeBlink, thermal cooling, and automated hazard electronics",
    ],
    photo: "/archive/sevc-2026-side.jpg",
    photoAlt: "DJS Helios 2025–26 solar electric vehicle during SEVC 2026 track testing",
  },
  {
    edition: "2024–25 Edition",
    seasonTag: "BSVC & ESVC 25",
    competition: "Bharat Solar Vehicle Challenge 2024 & ESVC 2025",
    highlight: "5th Overall at BSVC 2024 (3rd Cost, 4th Design) · 6th Place at ESVC 2025",
    summary:
      "Competed in Coimbatore (October 2024) securing All India Rank 3 in Cost Evaluation, Rank 4 in Design Evaluation, and 5th overall, followed by 6th place at Electric Solar Vehicle Championship 2025.",
    highlights: [
      "All India Rank 3 in Cost Evaluation and Rank 4 in Design Evaluation (2024)",
      "6th Place overall at Electric Solar Vehicle Championship 2025",
      "Double-wishbone front and swing-arm rear suspension tuned for endurance",
    ],
    photo: "/hall-of-fame/timeline/2026.jpg",
    photoAlt: "DJS Helios 2024–25 solar electric vehicle edition on competition display",
  },
  {
    edition: "2022–23 Edition",
    seasonTag: "Post-Pandemic Return",
    competition: "Electric Solar Vehicle Championship 3000",
    highlight: "8th Overall · Go Green – Future Award",
    summary:
      "Marked the team's return to national solar endurance competition with upgraded solar encapsulation, securing 4th place in Design Report preliminary evaluations and 6th in the Innovation Round.",
    highlights: [
      "Awarded the Go Green – Future Award for sustainable engineering design",
      "4th place in Design Report prelims and 6th in Innovation Round",
      "8th overall finish across the national endurance field",
    ],
    photo: "/hall-of-fame/timeline/2024&2025.jpg",
    photoAlt: "DJS Helios 2022–23 solar electric vehicle edition during scrutineering and track testing",
  },
  {
    edition: "2019 Edition",
    seasonTag: "Defending Champions",
    competition: "Electric Solar Vehicle Championship 2019",
    highlight: "7th of 120 Teams · 1st in Business Plan & Cost Report",
    summary:
      "Entered as defending national champions against a 120-team field, prioritizing lightweight structural iteration, acceleration pacing, and commercial viability.",
    highlights: [
      "1st place nationally in Business Plan & Cost Report",
      "2nd place in Acceleration and Pre-virtual evaluations",
      "7th overall finish out of 120 participating collegiate teams",
    ],
    photo: "/hall-of-fame/timeline/2019.jpg",
    photoAlt: "DJS Helios 2019 solar electric race vehicle on competition track",
  },
  {
    edition: "2018 Edition",
    seasonTag: "Dual National Champions",
    competition: "Electric Solar Vehicle Championship & Indo-Asian Solar Challenge",
    highlight: "Champions of Asia · All India Rank 1 Adventure Class",
    summary:
      "DJS Helios's landmark championship solar car—holding both the Electric Solar Vehicle Championship and Indo-Asian Solar Challenge overall national titles simultaneously.",
    highlights: [
      "1st in Acceleration, Hill Climb, Business Plan, Endurance, and Design",
      "All India Rank 1 in Adventure Class across both national championships",
      "Only collegiate team to hold both overall national solar titles together",
    ],
    photo: "/hall-of-fame/timeline/2018.png",
    photoAlt: "DJS Helios 2018 championship solar electric vehicle",
  },
  {
    edition: "2017 Edition",
    seasonTag: "Maiden Prototype",
    competition: "Electric Solar Vehicle Championship 2017",
    highlight: "22nd of 137 Teams · Go Green Award",
    summary:
      "Mumbai's first student-built solar electric car—built from a clean sheet at Dwarkadas J. Sanghvi College of Engineering and cleared every dynamic test stage on debut.",
    highlights: [
      "Won the Go Green Award in the team's very first national championship",
      "Runner-up in People's Choice across a 137-team grid",
      "Cleared static scrutineering, brake test, and endurance rounds on debut",
    ],
    photo: "/hall-of-fame/timeline/2017.jpg",
    photoAlt: "DJS Helios 2017 maiden solar electric prototype",
  },
];

export const CURRENT_SQUAD: TeamMember[] = [
  {
    name: "Ved Singh",
    initials: "VS",
    role: "Team Captain",
    division: "Leadership & Mechanical Engineering",
    focus: "Overall vehicle integration, race readiness, and cross-subsystem leadership.",
  },
  {
    name: "Kavyal Vegad",
    initials: "KV",
    role: "Vice Captain",
    division: "Leadership & Operations",
    focus: "Competition planning, manufacturing schedules, and workshop coordination.",
  },
  {
    name: "Siya Rozani",
    initials: "SR",
    role: "Electronics Head",
    division: "Electronics, Solar & Automation",
    focus: "Solar array integration, low-voltage harness architecture, and embedded control.",
  },
  {
    name: "Sameeksha Khadpe",
    initials: "SK",
    role: "Mechanical Head",
    division: "Mechanical Engineering & Chassis",
    focus: "Spaceframe design, structural simulations, and vehicle assembly quality.",
  },
  {
    name: "Person X",
    initials: "PX",
    role: "Team Manager",
    division: "Management, Sponsorships & Logistics",
    focus: "Corporate partnerships, budgeting, cost documentation, and transport logistics.",
  },
  {
    name: "Shubham Bhise",
    initials: "SB",
    role: "Team Member",
    division: "Mechanical Engineering",
    focus: "Fabrication support, component machining, and trackside pit operations.",
  },
];

export const PAST_COHORTS: PastCohort[] = [
  {
    season: "Academic Year 2024–2025",
    achievement: "Bharat Solar Vehicle Challenge · 5th Overall (3rd Cost, 4th Design) & ESVC 2025 6th Place",
    groupPhoto: "/archive/bsvc-2024-banner-squad.jpg",
    groupPhotoAlt: "DJS Helios 2024–2025 squad at Bharat Solar Vehicle Challenge in Coimbatore",
    members: [
      { name: "Rupesh Bag", detail: "Mechanical Engineering · 4th Year" },
      { name: "Manjiri Kale", detail: "Electronics & Telecommunication · 4th Year" },
      { name: "Mayank Gupta", detail: "Mechanical Engineering · 4th Year" },
      { name: "Pradyun More", detail: "Mechanical Engineering · 4th Year" },
      { name: "Jay Jethva", detail: "Mechanical Engineering · 4th Year" },
      { name: "Nehal Govekar", detail: "Mechanical Engineering · 3rd Year" },
      { name: "Kartik Panchal", detail: "Electronics & Telecommunication · 3rd Year" },
    ],
  },
  {
    season: "Academic Year 2023–2024",
    achievement: "Vehicle Design & Fabrication Cohort",
    groupPhoto: "/archive/team-red-jackets-2025.jpg",
    groupPhotoAlt: "DJS Helios 2023–2024 engineering cohort in team jackets on track",
    members: [
      { name: "Yash Sharma", detail: "Mechanical Engineering · 3rd Year" },
      { name: "Rishab Panchal", detail: "Mechanical Engineering · 3rd Year" },
      { name: "Manjiri Kale", detail: "Electronics & Telecommunication · 3rd Year" },
      { name: "Virti Shah", detail: "Information Technology · 3rd Year" },
      { name: "Riya Parekh", detail: "Computer Science (ICB) · 3rd Year" },
      { name: "Manav Sanghvi", detail: "Mechanical Engineering · 2nd Year" },
      { name: "Chitresh Purohit", detail: "Mechanical Engineering · 3rd Year" },
    ],
  },
  {
    season: "Academic Year 2022–2023",
    achievement: "Electric Solar Vehicle Championship 3000 · 8th Overall & Go Green Future Award",
    groupPhoto: "/hall-of-fame/timeline/2018.png",
    groupPhotoAlt: "DJS Helios 2022–2023 team and vehicle cohort",
    members: [
      { name: "Hitharth Gandhi", detail: "Mechanical Engineering · 4th Year" },
      { name: "Chinmay Dalal", detail: "Mechanical Engineering · 4th Year" },
      { name: "Rugved Mahulkar", detail: "Mechanical Engineering · 4th Year" },
      { name: "Nipun Menon", detail: "Electronics & Telecommunication · 3rd Year" },
      { name: "Riya Parekh", detail: "Computer Science (ICB) · 2nd Year" },
      { name: "Manjiri Kale", detail: "Electronics & Telecommunication · 2nd Year" },
      { name: "Virti Shah", detail: "Information Technology · 2nd Year" },
      { name: "Yash Sharma", detail: "Mechanical Engineering · 2nd Year" },
    ],
  },
];

export const PARTNERS: PartnerBrand[] = [
  { name: "Waaree", role: "Solar Energy Partner" },
  { name: "Victron Energy", role: "Power Electronics Partner" },
  { name: "SolidWorks", role: "Computer-Aided Design Partner" },
  { name: "NN Control", role: "Controls & Electrical Partner" },
  { name: "GOAT Autocare", role: "Automotive Care Partner" },
  { name: "Forbro", role: "Engineering Partner" },
  { name: "Stokes Club", role: "Performance Partner" },
  { name: "VMTC", role: "Manufacturing Partner" },
];

export const PRESS_CLIPPINGS: PressClipping[] = [
  {
    title: "Mumbai's student-built solar car makes national debut",
    outlet: "Press Coverage",
    year: "2017",
    image: "/hall-of-fame/media/news1.png",
    alt: "News coverage featuring DJS Helios debut solar car in 2017",
  },
  {
    title: "DJS Helios wins both national solar championships",
    outlet: "Print Feature",
    year: "2018",
    image: "/hall-of-fame/media/news2.jpg",
    alt: "Newspaper feature celebrating DJS Helios 2018 double national championship win",
  },
  {
    title: "First Place in Business Plan & Cost at national grid",
    outlet: "Campus & City Press",
    year: "2019",
    image: "/hall-of-fame/media/news3.png",
    alt: "Editorial highlight of DJS Helios 2019 championship campaign",
  },
  {
    title: "Go Green Future recognition at Electric Solar Vehicle Championship 3000",
    outlet: "Engineering Feature",
    year: "2023",
    image: "/hall-of-fame/media/news4.png",
    alt: "Media feature covering DJS Helios Go Green Future Award in 2023",
  },
  {
    title: "Coimbatore podium finishes in Cost & Design Evaluations",
    outlet: "Competition Spotlight",
    year: "2024",
    image: "/hall-of-fame/media/news5.png",
    alt: "Media highlight from Bharat Solar Vehicle Challenge 2024",
  },
];
