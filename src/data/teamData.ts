export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: "Leadership" | "Chassis & Bodyworks" | "Suspension, Steering & Brakes" | "Powertrain" | "Electronics" | "Marketing & PR" | "Autonomous & Strategy" | "Faculty";
  subsystem?: string;
  batch?: string;
  bio?: string;
  image?: string;
  linkedin?: string;
  email?: string;
  badge?: string;
}

export interface AlumniSeason {
  season: string;
  year: string;
  carName: string;
  majorAchievement: string;
  captains: string[];
  members: TeamMember[];
}

export const FACULTY_ADVISORS: TeamMember[] = [
  {
    id: "fac-1",
    name: "Dr. K. N. Vijaya Kumar",
    role: "Principal & Chief Patron",
    department: "Faculty",
    bio: "Guiding DJS Helios and supporting student engineering initiatives at D. J. Sanghvi College of Engineering.",
    badge: "College Patron",
  },
  {
    id: "fac-2",
    name: "Prof. Rajendra Khavekar",
    role: "Faculty Advisor",
    department: "Faculty",
    bio: "Mentoring the mechanical and dynamic testing teams through design iterations and safety scrutiny.",
    badge: "Faculty Mentor",
  },
];

export const CURRENT_TEAM: TeamMember[] = [
  {
    id: "curr-1",
    name: "Ved Singh",
    role: "Team Captain",
    department: "Leadership",
    subsystem: "Vehicle Systems & Strategy",
    batch: "2025 - 2026",
    bio: "Leading overall engineering execution, technical scrutiny clearance, and cross-departmental operations.",
    badge: "Captain",
    linkedin: "https://linkedin.com/company/djs-helios",
    email: "djshelios@gmail.com",
  },
  {
    id: "curr-2",
    name: "Vice Captain",
    role: "Vice Captain",
    department: "Leadership",
    subsystem: "Operations & Powertrain Integration",
    batch: "2025 - 2026",
    bio: "Overseeing testing protocols, shop-floor manufacturing schedules, and team workflow.",
    badge: "Vice Captain",
  },
  {
    id: "curr-3",
    name: "Technical Director",
    role: "Technical Lead",
    department: "Leadership",
    subsystem: "Vehicle Dynamics & Aerodynamics",
    batch: "2025 - 2026",
    bio: "Directing structural simulations, track telemetry telemetry validation, and powertrain optimization.",
    badge: "Tech Lead",
  },
  // Chassis
  {
    id: "curr-4",
    name: "Chassis Lead",
    role: "Department Lead",
    department: "Chassis & Bodyworks",
    subsystem: "Tubular Spaceframe & Composites",
    batch: "2025 - 2026",
    badge: "Dept Lead",
  },
  {
    id: "curr-5",
    name: "Composite Specialist",
    role: "Aerodynamics Engineer",
    department: "Chassis & Bodyworks",
    subsystem: "CFRP Bodywork & CFD",
    batch: "2025 - 2026",
  },
  // SSB
  {
    id: "curr-6",
    name: "SSB Lead",
    role: "Department Lead",
    department: "Suspension, Steering & Brakes",
    subsystem: "Geometry & Wishbone Assembly",
    batch: "2025 - 2026",
    badge: "Dept Lead",
  },
  {
    id: "curr-7",
    name: "Braking & Kinematics Engineer",
    role: "Kinematics Engineer",
    department: "Suspension, Steering & Brakes",
    subsystem: "Hydraulic Disc & Steering Rack",
    batch: "2025 - 2026",
  },
  // Powertrain
  {
    id: "curr-8",
    name: "Powertrain Lead",
    role: "Department Lead",
    department: "Powertrain",
    subsystem: "BLDC Hub Motor & Gearbox",
    batch: "2025 - 2026",
    badge: "Dept Lead",
  },
  {
    id: "curr-9",
    name: "Transmission Engineer",
    role: "Mechanical Drive Engineer",
    department: "Powertrain",
    subsystem: "Direct Drive & Torque Profiling",
    batch: "2025 - 2026",
  },
  // Electronics
  {
    id: "curr-10",
    name: "Electronics Lead",
    role: "Department Lead",
    department: "Electronics",
    subsystem: "Battery Pack & Custom BMS",
    batch: "2025 - 2026",
    badge: "Dept Lead",
  },
  {
    id: "curr-11",
    name: "Solar Array Specialist",
    role: "Solar Integration Engineer",
    department: "Electronics",
    subsystem: "MPPT & PV Cell Encapsulation",
    batch: "2025 - 2026",
  },
  // Marketing & PR
  {
    id: "curr-12",
    name: "Marketing & Sponsorship Lead",
    role: "Department Lead",
    department: "Marketing & PR",
    subsystem: "Corporate Sponsorship & Media",
    batch: "2025 - 2026",
    badge: "Dept Lead",
  },
  {
    id: "curr-13",
    name: "Operations & Logistics Manager",
    role: "Operations Manager",
    department: "Marketing & PR",
    subsystem: "Event Logistics & Brand Strategy",
    batch: "2025 - 2026",
  },
  // Autonomous
  {
    id: "curr-14",
    name: "Autonomous Lead",
    role: "Department Lead",
    department: "Autonomous & Strategy",
    subsystem: "Race Lap Strategy & Telemetry AI",
    batch: "2025 - 2026",
    badge: "Dept Lead",
  },
  {
    id: "curr-15",
    name: "Software & Sensor Engineer",
    role: "Software Engineer",
    department: "Autonomous & Strategy",
    subsystem: "CAN Bus & Live Cloud Dashboard",
    batch: "2025 - 2026",
  },
];

export const PAST_TEAMS: AlumniSeason[] = [
  {
    season: "Season 2024 - 2025",
    year: "2024 - 2025",
    carName: "Helios 2.5",
    majorAchievement: "All India Rank 5 at SEVC 2025 & All India Rank 6 at BSVC 2024",
    captains: ["Alumni Captain (2024-25)", "Vice Captain (2024-25)"],
    members: [
      { id: "p-24-1", name: "Former Captain (2024-25)", role: "Team Captain", department: "Leadership", batch: "2024 - 2025" },
      { id: "p-24-2", name: "Former Technical Lead", role: "Technical Lead", department: "Leadership", batch: "2024 - 2025" },
      { id: "p-24-3", name: "Chassis Lead (Alumni)", role: "Chassis Lead", department: "Chassis & Bodyworks", batch: "2024 - 2025" },
      { id: "p-24-4", name: "Powertrain Lead (Alumni)", role: "Powertrain Lead", department: "Powertrain", batch: "2024 - 2025" },
      { id: "p-24-5", name: "Electrical Lead (Alumni)", role: "Electrical Lead", department: "Electronics", batch: "2024 - 2025" },
      { id: "p-24-6", name: "Marketing Head (Alumni)", role: "Head of Marketing", department: "Marketing & PR", batch: "2024 - 2025" },
    ],
  },
  {
    season: "Season 2018 - 2019",
    year: "2018 - 2019",
    carName: "Version 03 (The Defender)",
    majorAchievement: "AIR 7 out of 120 Asian Teams at ESVC 2019 | 1st in Business Plan & Cost Report",
    captains: ["Alumni Captain (2018-19)", "Vice Captain (2018-19)"],
    members: [
      { id: "p-19-1", name: "Former Captain (2019)", role: "Team Captain", department: "Leadership", batch: "2018 - 2019" },
      { id: "p-19-2", name: "Design Head (2019)", role: "Chief Design Engineer", department: "Chassis & Bodyworks", batch: "2018 - 2019" },
      { id: "p-19-3", name: "Electronics Head (2019)", role: "Electrical Lead", department: "Electronics", batch: "2018 - 2019" },
      { id: "p-19-4", name: "Sponsorship Manager (2019)", role: "Sponsorship Head", department: "Marketing & PR", batch: "2018 - 2019" },
    ],
  },
  {
    season: "Season 2017 - 2018 (Champions of Asia)",
    year: "2017 - 2018",
    carName: "Merlin (Version 02)",
    majorAchievement: "Champions of Asia (ESVC 2018) & Champions of IASC 2018 — Historic Dual Title Winners",
    captains: ["Alumni Captain (2017-18)", "Vice Captain (2017-18)"],
    members: [
      { id: "p-18-1", name: "Championship Captain (2018)", role: "Championship Captain", department: "Leadership", batch: "2017 - 2018", badge: "Asian Champion" },
      { id: "p-18-2", name: "Lead Powertrain Specialist", role: "Powertrain Head", department: "Powertrain", batch: "2017 - 2018" },
      { id: "p-18-3", name: "Vehicle Dynamics Head", role: "SSB Head", department: "Suspension, Steering & Brakes", batch: "2017 - 2018" },
      { id: "p-18-4", name: "Lead Solar Engineer", role: "Solar Architect", department: "Electronics", batch: "2017 - 2018" },
      { id: "p-18-5", name: "Chief Operations Officer", role: "Head of Operations", department: "Marketing & PR", batch: "2017 - 2018" },
    ],
  },
  {
    season: "Founding Season 2015 - 2017",
    year: "2015 - 2017",
    carName: "Version 01 (Pioneer)",
    majorAchievement: "Founded DJS Helios at DJSCE | Won Go Green Award at ESVC 2017",
    captains: ["Founding Captain (2015-17)", "Founding Co-Lead (2015-17)"],
    members: [
      { id: "p-17-1", name: "Founding Captain", role: "Founder & Team Captain", department: "Leadership", batch: "2015 - 2017", badge: "Founder" },
      { id: "p-17-2", name: "Founding Tech Lead", role: "Founding Technical Director", department: "Leadership", batch: "2015 - 2017", badge: "Founder" },
      { id: "p-17-3", name: "Founding Mechanical Head", role: "Mechanical Head", department: "Chassis & Bodyworks", batch: "2015 - 2017" },
      { id: "p-17-4", name: "Founding Electrical Head", role: "Electrical Head", department: "Electronics", batch: "2015 - 2017" },
    ],
  },
];
