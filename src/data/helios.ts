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
  photo?: string;
  photoPosition?: string;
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
  logo: string;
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
    department:
      "Mechanical Engineering, Dwarkadas J. Sanghvi College of Engineering",
  },
  socials: [
    { name: "Instagram", href: "https://www.instagram.com/djs_helios/" },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/djs-helios/posts/?feedView=all",
    },
  ],
} as const;

export const COUNT_UP_STATS = [
  {
    target: 94,
    suffix: "+ km",
    label: "Single-Run Highway Endurance",
    detail: "Car Merlin ran 94+ km in 2 hours at IASC 2018 with 30% charge left",
  },
  {
    target: 11,
    suffix: "+",
    label: "Years Engineering Solar Vehicles",
    detail: "Continuously active collegiate team since founding in 2015",
  },
  {
    target: 6,
    suffix: "",
    label: "Specialized Engineering Divisions",
    detail: "Chassis, SSB, Powertrain, Electronics, Autonomous & Marketing",
  },
  {
    target: 9,
    suffix: "",
    label: "National Competition Campaigns",
    detail: "ESVC (2017–25), IASC (2018), NSVC (2020), BSVC & SEVC (2026)",
  },
] as const;

export const VISION_2027 = {
  eyebrow: "Current Season 2026–27 · SEVC 2027",
  headline: "Built for Tomorrow's Grid. Competing Early 2027.",
  summary:
    "2026–27 is our active engineering season as we prepare to compete at the start of 2027 in the Solar Electric Vehicle Championship (SEVC 2027)—advancing solar canopy efficiency, custom battery cooling, and practical student clean-mobility engineering at Dwarkadas J. Sanghvi College of Engineering.",
  targetEvent: "Solar Electric Vehicle Championship (SEVC) · Start of 2027",
} as const;

export const STORY_CHAPTERS = [
  {
    era: "2015 – 2017",
    title: "8 Founding Engineers & Version 01",
    body: "In 2015, 8 zealous engineers from D. J. Sanghvi College of Engineering turned their vision into reality by creating the first prototype of Helios. For the 2016–17 season, DJS Helios designed and manufactured its first competitive car Version 01 for ESVC 2017—ranking 22nd among 137 pan-Asian teams, winning the Go Green Award for completing every dynamic round, and finishing Runners Up in the People's Choice Award.",
    photo: "/gallery/seasons/2016-17/photo-02.png",
    photoAlt: "DJS Helios 2016–17 team and Version 01 outside Dwarkadas J. Sanghvi College of Engineering",
  },
  {
    era: "2017 – 2018",
    title: "Champions of IASC & Champions of Asia",
    body: "In the 2017–18 season, DJS Helios competed at both ESVC and IASC with car Merlin—becoming the first team ever to hold both titles at the same time. At ESVC, the team placed 1st overall in Adventure Class amongst 84 Asian teams (1st in Acceleration, Business Plan & Cost Report, and Hill Climb; Runners Up in Endurance, Solar Performance, Design & Innovation, People's Choice; 3rd in Crosspad). At IASC across 53 teams, Merlin ran over 94 km on a highway in 2 hours with 30% battery remaining to win Overall Champions (1st in Endurance & Design; Runners Up in Solar Performance, Innovations & Business Plan; 3rd in Acceleration & Auto-Cross).",
    photo: "/gallery/seasons/2017-18/photo-02.jpg",
    photoAlt: "DJS Helios 2017–18 championship car Merlin with team crew",
  },
  {
    era: "2018 – 2020",
    title: "ESVC 2019 Cost Titles & NSVC 2020 Nagpur",
    body: "At ESVC 2019, DJS Helios placed 1st in Cost Event & Business Report and 2nd in Acceleration and Pre-virtuals (7th of 120 teams). In early 2020 at VNIT Nagpur for the National Solar Vehicle Challenge (NSVC 2020—the sole competition held that year before ESVC 2020 was cancelled due to lockdown), the squad secured 1st in Pre-virtuals, 2nd in Business Plan, and 2nd in Acceleration.",
    photo: "/gallery/seasons/2019-20/photo-10.png",
    photoAlt: "DJS Helios Car #12 on track at NSVC 2020 in VNIT Nagpur",
  },
  {
    era: "2022 – 2027",
    title: "Endurance Return, Coimbatore Podiums & 2026–27 Season",
    body: "Following the pandemic break, DJS Helios returned at ESVC 2022–23 winning the Go Green – Future Award. At Bharat Solar Vehicle Challenge in Coimbatore, the team secured 5th overall, 3rd in Cost Evaluation, and 4th in Design Evaluation, followed by 6th Place at ESVC 2025 and All India Rank 5 (BEV/SEV) at SEVC 2026. Our 2026–27 squad across six student divisions is now engineering upgrades for competition at the start of 2027.",
    photo: "/gallery/seasons/2026-27/photo-01.jpeg",
    photoAlt: "DJS Helios Season 2026–27 active squad outside Dwarkadas J. Sanghvi College of Engineering",
  },
] as const;

export const DIVISIONS: SubsystemDivision[] = [
  {
    id: "chassis",
    number: "01",
    title: "Chassis",
    subtitle: "Structure & safety",
    summary:
      "Designs, simulates, and fabricates the 1-inch tubular chromoly steel spaceframe chassis, rollover safety structure, cockpit ergonomics, and aerodynamic solar canopy mounting.",
    focusAreas: [
      "Finite Element Analysis for impact absorption and torsional stiffness",
      "AISI 4130 chromoly tube notching, jigging, and Tungsten Inert Gas welding",
      "Driver safety packaging and bodywork integration for maximum solar capture",
    ],
    image: "/archive/chassis-frame-dark.jpg",
    imageAlt: "Tubular chromoly spaceframe CAD geometry for the DJS Helios chassis",
  },
  {
    id: "ssb",
    number: "02",
    title: "SSB",
    subtitle: "Suspension · Steering · Braking",
    summary:
      "Engineers vehicle kinematics, double-wishbone front and rear damper geometry, Ackermann steering precision, and hydraulic braking calibrated to national dynamic test standards.",
    focusAreas: [
      "Double-wishbone A-arm suspension tuning for track stability and ride height",
      "Low-play steering column and track-rod geometry for slalom agility",
      "Dual-circuit hydraulic disc braking validated at competition inspection",
    ],
    image: "/departments/ssb.jpg",
    imageAlt: "DJS Helios double-wishbone A-arm, red coilover damper, upright, and hydraulic brake assembly",
  },
  {
    id: "powertrain",
    number: "03",
    title: "Powertrain",
    subtitle: "Motor · Transmission · Integration",
    summary:
      "Integrates and validates the Brushless DC electric drive motor, motor controller pairing, reduction drivetrain packaging, and wheel assembly power delivery.",
    focusAreas: [
      "Rear wheel-mounted Brushless DC hub and drivetrain integration",
      "Thermal management and efficiency profiling across endurance stints",
      "Mechanical coupling alignment across rotor, spindle, and hub mounts",
    ],
    image: "/archive/powertrain-hub-motor.jpg",
    imageAlt: "Rear wheel Brushless DC hub motor and damper assembly inside DJS Helios frame",
  },
  {
    id: "electronics",
    number: "04",
    title: "Electronics",
    subtitle: "Battery · BMS · Power Distribution",
    summary:
      "Builds the customized 48-volt battery architecture, Battery Management System protections, solar panel stringing, and low-voltage safety circuit boards.",
    focusAreas: [
      "Custom 48V traction battery architecture and thermal cooling circuits",
      "Solar panel encapsulation, charge controller integration, and kill-switch safety",
      "In-house SafeBlink and automated hazard control circuit design",
    ],
    image: "/departments/electronics-real.jpg",
    imageAlt: "Hand-soldered circuit board, heatsink, and power control assembly",
  },
  {
    id: "autonomous",
    number: "05",
    title: "Autonomous",
    subtitle: "Sensing · Control · Vehicle Assistance",
    summary:
      "Develops driver assistance algorithms, perception sensing, and energy strategy models that help manage pace and endurance reliability on track.",
    focusAreas: [
      "Forward-facing lane and obstacle awareness validation",
      "Control logic and telemetry data logging across endurance runs",
      "Energy budget pacing balancing solar harvest and battery draw",
    ],
    image: "/departments/autonomous-real.jpg",
    imageAlt: "Embedded perception processor and sensor control microchip hardware",
  },
  {
    id: "marketing-pr",
    number: "06",
    title: "Marketing & PR",
    subtitle: "Outreach · Communication · Team Identity",
    summary:
      "Manages sponsor partnerships, cost-evaluation documentation, competition logistics, media outreach, and the Business Plan presentation.",
    focusAreas: [
      "2x consecutive National Winners in Business Plan & Cost Evaluation (2018 & 2019)",
      "Industry partner coordination, procurement support, and event showcase",
      "Brand identity, social documentation, and collegiate outreach",
    ],
    image: "/departments/marketing-real.jpg",
    imageAlt: "Marketing strategy network connecting sponsorships, outreach, and brand identity",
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
    photo: "/gallery/seasons/2025-26/hero-track.png",
    photoAlt: "DJS Helios 2025–26 solar electric vehicle on track",
  },
  {
    edition: "2024–25 Edition",
    seasonTag: "BSVC & ESVC",
    competition: "Bharat Solar Vehicle Challenge & ESVC 2025",
    highlight: "5th Overall at BSVC (3rd Cost, 4th Design) · 6th Place at ESVC 2025",
    summary:
      "At the Bharat Solar Vehicle Challenge (Coimbatore), DJS Helios earned 5th Overall, 3rd in Cost Evaluation, and 4th in Design Evaluation—followed by 6th Place overall at ESVC 2025.",
    highlights: [
      "BSVC: Overall 5th rank · 3rd in Cost Evaluation · 4th in Design Evaluation",
      "ESVC 2025: 6th Place overall across the national solar grid",
      "Double-wishbone front and swing-arm rear suspension tuned for endurance",
    ],
    photo: "/archive/esvc-25-car.jpg",
    photoAlt: "DJS Helios 2024–25 solar electric car",
  },
  {
    edition: "2022–23 Edition",
    seasonTag: "ESVC 2022–23",
    competition: "Electric Solar Vehicle Championship (ESVC) 2022–23",
    highlight: "8th Overall · Go Green – Future Award",
    summary:
      "Marked DJS Helios's post-pandemic return to the national grid—placing 8th overall, 4th in Design Report prelims, 6th in Innovation Round, 9th in B-Plan & Cost Report, and winning the Go Green – Future Award.",
    highlights: [
      "Overall Rank 8th & Go Green – Future Award winner",
      "Design Report: 4th rank (prelims) · Innovation Round: 6th rank",
      "B-Plan and Cost Report: 9th rank",
    ],
    photo: "/archive/esvc-solar-canopy-top.jpg",
    photoAlt: "DJS Helios 2022–23 solar canopy prototype at ESVC",
  },
  {
    edition: "2019–20 Edition",
    seasonTag: "NSVC 2020 · VNIT Nagpur",
    competition: "National Solar Vehicle Challenge 2020 (ESVC 2020 cancelled due to lockdown)",
    highlight: "1st in Pre-virtuals · 2nd in Business Plan & Acceleration",
    summary:
      "Competed at VNIT Nagpur in NSVC 2020—the sole national solar event held that season before ESVC 2020 was cancelled due to lockdown—securing top podium marks in Pre-virtuals, Business Plan, and Acceleration.",
    highlights: [
      "1st Place in Pre-virtuals at NSVC 2020 (VNIT Nagpur)",
      "2nd Place in Business Plan and 2nd Place in Acceleration",
      "Only national solar challenge held in 2020 prior to pandemic lockdown",
    ],
    photo: "/gallery/seasons/2019-20/photo-10.png",
    photoAlt: "DJS Helios Car #12 on track at NSVC 2020 (VNIT Nagpur)",
  },
  {
    edition: "2018–19 Edition",
    seasonTag: "ESVC 2019",
    competition: "Electric Solar Vehicle Championship 2019",
    highlight: "1st in Cost Event & Business Report · 2nd in Acceleration & Pre-virtuals",
    summary:
      "Entered as defending champions against a 120-team grid, capturing 1st place in Cost Event & Business Report and 2nd place in both Acceleration and Pre-virtuals while finishing 7th overall.",
    highlights: [
      "1st Place in Cost Event and Business Report at ESVC 2019",
      "2nd Place in Acceleration and Pre-virtual evaluations",
      "7th overall finish out of 120 participating collegiate teams",
    ],
    photo: "/gallery/seasons/2018-19/photo-02.png",
    photoAlt: "DJS Helios 2018–19 solar vehicle at ESVC 2019",
  },
  {
    edition: "2017–18 Edition",
    seasonTag: "Dual Champions · Merlin",
    competition: "ESVC 2018 (84 Teams) & Indo-Asian Solar Challenge 2018 (53 Teams)",
    highlight: "1st Overall Adventure Class (ESVC) & Overall Champions (IASC)",
    summary:
      "First team ever to hold both IASC and ESVC titles simultaneously. Car Merlin ran over 94 km on a highway in 2 hours with 30% battery remaining at IASC and topped Adventure Class amongst 84 Asian teams at ESVC.",
    highlights: [
      "ESVC: 1st Acceleration, 1st Business Plan & Cost Report, 1st Hill Climb; 2nd Endurance, Solar Performance, Design & Innovation, People's Choice; 3rd Crosspad",
      "IASC (Merlin): Overall Champions (53 teams) — 1st Endurance (94+ km / 2h / 30% left) & Design; 2nd Solar Performance, Innovations & Business Plan; 3rd Acceleration & Auto-Cross",
      "First collegiate team ever to hold Champions of IASC 2018 and Champions of Asia 2018 together",
    ],
    photo: "/archive/esvc-2018-arch-car.jpg",
    photoAlt: "DJS Helios 2017–18 championship car Merlin at ESVC 2018",
  },
  {
    edition: "2016–17 Edition",
    seasonTag: "Version 01 · ESVC 2017",
    competition: "Pan-Asian Electric Solar Vehicle Championship 2017",
    highlight: "22nd of 137 Teams · Go Green Award & People's Choice Runner-Up",
    summary:
      "Following the 2015 founding prototype by 8 DJSCE engineers, Version 01 debuted at ESVC 2017—completing every dynamic round to win the Go Green Award and finish Runners Up in People's Choice across 137 teams.",
    highlights: [
      "22nd overall out of 137 pan-Asian teams on national debut",
      "Won the Go Green Award for completing all dynamic rounds of the event",
      "Runners Up in People's Choice Award with Mumbai's first student-built solar car",
    ],
    photo: "/gallery/seasons/2016-17/photo-04.png",
    photoAlt: "DJS Helios 2016–17 Version 01 solar car on track at ESVC 2017",
  },
];

export const CURRENT_SQUAD: TeamMember[] = [
  {
    name: "Ved Singh",
    initials: "VS",
    role: "Team Captain",
    division: "Leadership & Mechanical Engineering",
    focus: "Overall vehicle integration, race readiness, and cross-subsystem leadership.",
    photo: "/team/ved.jpg",
    photoPosition: "object-[50%_18%]",
  },
  {
    name: "Kavyal Vegad",
    initials: "KV",
    role: "Vice Captain",
    division: "Leadership & Hardware Electronics",
    focus: "Competition planning, hardware electronics integration, and workshop coordination.",
    photo: "/team/kavyal.jpg",
    photoPosition: "object-[50%_18%]",
  },
  {
    name: "Siya Rozani",
    initials: "SR",
    role: "Electronics & Automation Head",
    division: "Software & Electronics",
    focus: "Battery architecture, BMS, telemetry software, and automation systems.",
    photo: "/team/siya.png",
    photoPosition: "object-center",
  },
  {
    name: "Sameeksha Khadpe",
    initials: "SK",
    role: "Mechanical Head",
    division: "Mechanical Engineering & Chassis",
    focus: "Spaceframe design, structural simulations, and vehicle assembly quality.",
    photo: "/team/sameeksha.jpg",
    photoPosition: "object-[50%_18%]",
  },
  {
    name: "Shubham Bhise",
    initials: "SB",
    role: "Mechanical Team Member",
    division: "Mechanical Engineering",
    focus: "Fabrication support, component machining, and trackside pit operations.",
    photo: "/team/shubham.jpg",
    photoPosition: "object-[65%_45%]",
  },
  {
    name: "Bhavya Ramani",
    initials: "BR",
    role: "Team Manager",
    division: "Team Management & Operations",
    focus: "Sponsorship coordination, competition logistics, and cross-team operations.",
    photo: "/team/bhavya.png",
    photoPosition: "object-top",
  },
];

export const CURRENT_JUNIORS_2026_27: { name: string; initials: string }[] = [
  { name: "Arnav Kanabar", initials: "AK" },
  { name: "Adeep Poojary", initials: "AP" },
  { name: "Bhoomi Krunal Parmar", initials: "BP" },
  { name: "Khushal Prasad Jain", initials: "KJ" },
  { name: "Manthan Dave", initials: "MD" },
  { name: "Om Sandeep Kashid", initials: "OK" },
  { name: "Pratham Bhavsar", initials: "PB" },
  { name: "Siddh Raval", initials: "SR" },
  { name: "Trushti Girish Mehta", initials: "TM" },
  { name: "Paras Bhambhani", initials: "PB" },
];

export const PAST_COHORTS: PastCohort[] = [
  {
    season: "Academic Year 2025–2026",
    achievement: "SEVC 2026 · All India Rank 5 (BEV/SEV) & VAP Clearance",
    groupPhoto: "/gallery/seasons/2025-26/team-track-02.jpeg",
    groupPhotoAlt: "DJS Helios 2025–2026 full competition squad behind Vehicle #11",
    members: [
      { name: "Nehal Govekar", detail: "Captain" },
      { name: "Kartik Panchal", detail: "Vice Captain" },
      { name: "Kavyal Vegad", detail: "Team Member" },
      { name: "Kaustubh Hire", detail: "Team Member" },
      { name: "Manav Makwana", detail: "Team Member" },
      { name: "Dhriti Ruparelia", detail: "Team Member" },
      { name: "Palak Soni", detail: "Team Member" },
      { name: "Janvi Shah", detail: "Team Member" },
      { name: "Shreya Newaskar", detail: "Team Member" },
      { name: "Siya Rozani", detail: "Team Member" },
      { name: "Shubham Bhise", detail: "Team Member" },
      { name: "Punya Mehta", detail: "Team Member" },
    ],
  },
  {
    season: "Academic Year 2024–2025",
    achievement: "Bharat Solar Vehicle Challenge · 5th Overall (3rd Cost, 4th Design) & ESVC 2025 6th Place",
    groupPhoto: "/gallery/seasons/2024-25/photo-09.png",
    groupPhotoAlt: "DJS Helios 2024–2025 squad at DJSCE campus celebrating national podium trophies",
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
    achievement: "Vehicle Design & Fabrication Cohort · BSVC Coimbatore Prep",
    groupPhoto: "/gallery/seasons/2023-24/photo-01.png",
    groupPhotoAlt: "DJS Helios 2023–2024 engineering cohort in blue varsity jackets at BSVC",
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
    achievement: "Electric Solar Vehicle Championship · 8th Overall & Go Green – Future Award",
    groupPhoto: "/archive/esvc-solar-canopy-top.jpg",
    groupPhotoAlt: "DJS Helios 2022–2023 ESVC solar vehicle Car #40",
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
  {
    season: "Academic Year 2019–2020",
    achievement: "NSVC 2020 (VNIT Nagpur) · 1st Pre-virtuals, 2nd Business Plan & Acceleration",
    groupPhoto: "/gallery/seasons/2019-20/photo-01.png",
    groupPhotoAlt: "DJS Helios 2019–2020 contingent at National Solar Vehicle Challenge, VNIT Nagpur",
    members: [],
  },
  {
    season: "Academic Year 2018–2019",
    achievement: "ESVC 2019 · 1st Cost Event & Business Report, 2nd Acceleration & Pre-virtuals",
    groupPhoto: "/gallery/seasons/2018-19/photo-02.png",
    groupPhotoAlt: "DJS Helios 2018–2019 squad in red and black hoodies behind solar car",
    members: [],
  },
  {
    season: "Academic Year 2017–2018",
    achievement: "Dual National Champions · ESVC Adventure Class 1st (84 Teams) & IASC Overall Champions (Merlin)",
    groupPhoto: "/gallery/seasons/2017-18/photo-02.jpg",
    groupPhotoAlt: "DJS Helios 2017–2018 championship crew with solar vehicle Merlin",
    members: [],
  },
  {
    season: "Academic Year 2016–2017",
    achievement: "ESVC 2017 · 22nd of 137 Teams, Go Green Award & People's Choice Runner-Up (Version 01)",
    groupPhoto: "/gallery/seasons/2016-17/photo-02.png",
    groupPhotoAlt: "DJS Helios 2016–2017 founding team and Version 01 outside DJSCE Mumbai",
    members: [],
  },
];

export const PARTNERS: PartnerBrand[] = [
  { name: "Waaree", logo: "/sponsors/waaree.png" },
  { name: "Victron Energy", logo: "/sponsors/victron.png" },
  { name: "SolidWorks", logo: "/sponsors/solidworks.png" },
  { name: "NN Control", logo: "/sponsors/nn-control.png" },
  { name: "GOAT Autocare", logo: "/sponsors/autocare.png" },
  { name: "Forbro", logo: "/sponsors/forbro.png" },
  { name: "Ansys", logo: "/sponsors/ansys.png" },
  { name: "VMTC", logo: "/sponsors/vmtc.png" },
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