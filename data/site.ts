export type Service = {
  index: string;
  title: string;
  description: string;
  meta: string;
  href: string;
  cta: string;
};

export type Person = {
  name: string;
  role: string;
  image: string;
  bio?: string;
  linkedin?: string;
};

export type Startup = {
  name: string;
  category?: string;
  department?: string;
  founders: { name: string; note?: string }[];
  description?: string;
  website?: string;
};

export type Problem = {
  id: string;
  title: string;
  category: string;
  theme: string;
  description: string;
};

export const services: Service[] = [
  {
    index: "01",
    title: "Startup assistance",
    description:
      "Support from idea validation through campus incubation.",
    meta: "Idea validation · Incubation",
    href: "/idea-portal",
    cta: "Start an idea",
  },
  {
    index: "02",
    title: "Industry-focused skill labs",
    description:
      "Hands-on workshops and technical sessions on emerging tools.",
    meta: "Workshops · Technical sessions",
    href: "/#record",
    cta: "See the calendar",
  },
  {
    index: "03",
    title: "Intellectual property support",
    description:
      "Guidance on patent filing, documentation, and IP protection.",
    meta: "Patents · Documentation",
    href: "/idea-portal",
    cta: "Ask about IP",
  },
  {
    index: "04",
    title: "Expert mentorship network",
    description:
      "1-on-1 guidance from founders, faculty, and industry mentors.",
    meta: "Mentors · Industry review",
    href: "/idea-portal",
    cta: "Request a mentor",
  },
  {
    index: "05",
    title: "3D printing services",
    description:
      "Rapid FDM prototyping in PLA and ABS on our campus printer.",
    meta: "PLA · ABS · Ender S1 Pro",
    href: "/#workshop",
    cta: "See the workshop",
  },
  {
    index: "06",
    title: "3D modelling & prototyping",
    description:
      "High-precision CAD modelling and physical prototype builds.",
    meta: "CAD · Prototypes",
    href: "/#workshop",
    cta: "See the workshop",
  },
];

export const faculty: Person[] = [
  {
    name: "Er. Chinn Mohan",
    role: "Nodal Officer",
    image: "/images/faculty/chinn-mohan.webp",
    bio: "Leads institutional strategy and mentoring as Nodal Officer.",
    linkedin: "https://www.linkedin.com/in/chinn-mohanan-914b3341/",
  },
  {
    name: "Sneha M. Varghese",
    role: "Asst. Nodal Officer",
    image: "/images/faculty/sneha-m-varghese.jpeg",
    bio: "Coordinates faculty-level initiatives and campus execution.",
  },
];

export const execom: Person[] = [
  {
    name: "Steny Thankkam Raju",
    role: "Student Lead I",
    image: "/images/team/steny-thankkam-raju.jpeg",
    bio: "Leads IEDC execution and team alignment.",
  },
  {
    name: "Mathew Tito",
    role: "Student Lead II",
    image: "/images/team/mathew-tito.jpeg",
    bio: "Coordinates events, projects, and partnerships.",
  },
  {
    name: "Lakshmi Ratheesan",
    role: "Women Innovation Lead",
    image: "/images/team/lakshmi-ratheesan.jpeg",
    bio: "Champions women-led ideas and inclusive participation.",
  },
  {
    name: "Amina Sidhyc",
    role: "Quality and Operations Lead",
    image: "/images/team/amina-sidhyc.jpeg",
    bio: "Maintains operational quality and process consistency.",
  },
  {
    name: "Shanima Shaji",
    role: "Finance Lead",
    image: "/images/team/shanima-shaji.jpeg",
    bio: "Manages budgets and financial planning.",
  },
  {
    name: "Niz Maria Roy",
    role: "Branding and Marketing Lead",
    image: "/images/team/niz-maria-roy.jpeg",
    bio: "Drives campaigns, outreach, and brand visibility.",
  },
  {
    name: "Adithyan B",
    role: "Community Lead",
    image: "/images/team/adithyan-b.jpeg",
    bio: "Grows campus engagement and peer networking.",
  },
  {
    name: "Ashin K Suresh",
    role: "Creative and Innovation Lead",
    image: "/images/team/ashin-k-suresh.jpeg",
    bio: "Directs creative storytelling and campaign assets.",
  },
  {
    name: "Richu V Prakash",
    role: "Technical Lead",
    image: "/images/team/richu-v-prakash.jpeg",
    bio: "Guides technical builds, prototypes, and engineering.",
  },
  {
    name: "Sarang Krishna R",
    role: "IPR and Research Lead",
    image: "/images/team/sarang-krishna-r.jpeg",
    bio: "Supports research and patent documentation.",
  },
];

export const startups: Startup[] = [
  {
    name: "AT Bots",
    category: "Product",
    department: "Robotics",
    founders: [
      { name: "Abi Talib", note: "2021–25 · Team lead & founder" },
      { name: "Sharlet George Kurian", note: "2022–26" },
    ],
    description:
      "AI-driven robotics for real-world automation challenges.",
    website: "https://atbots.net/",
  },
  {
    name: "Tessat Space Pvt Ltd",
    category: "Service",
    department: "Electronics",
    founders: [
      { name: "Edwin K Jayesh", note: "Team lead & founder" },
      { name: "Bino J Panicker", note: "Web head" },
      { name: "Asif Muhammed Sadhik", note: "CTO" },
      { name: "Bijin Kurian Kalayil", note: "CMO" },
    ],
    description:
      "Aerospace startup making space technology accessible and sustainable.",
    website: "https://tessat.space/",
  },
  {
    name: "Dotpeeedika Techlabs LLP",
    founders: [
      { name: "Abin Thomas Kurian", note: "MCA 2022" },
      { name: "Akshay Kurian", note: "MCA 2022" },
      { name: "Saby Saji", note: "MCA 2022" },
      { name: "Ajay P Oommen", note: "MCA 2022" },
    ],
  },
  {
    name: "Megasolutions",
    founders: [
      { name: "Er. Jyothish Chandran G" },
      { name: "Er. Gokul Sali" },
      { name: "Er. Nishanth P R" },
    ],
    description:
      "Incubated in 2019 under SCIE; builds LED displays, IoT water-level controllers, automated sanitisers, and industrial control systems.",
    website: "https://mskart.in/",
  },
  {
    name: "Norbert Hewitt Private Limited",
    founders: [
      { name: "Vaishnav Nair S", note: "2017–21 · EEE" },
      { name: "Sanju Joseph Abraham", note: "2017–21 · EEE" },
      { name: "Sidharth Sivanraj", note: "2017–21 · EEE" },
      { name: "Polly Thomas", note: "Asst. Prof., EEE" },
    ],
    description:
      "AI and IoT platform helping enterprises optimise EV fleet operations and emissions.",
  },
  {
    name: "Tecly Innovations",
    founders: [
      { name: "Abin Thomas Kurian" },
      { name: "Akshay Kurian" },
      { name: "Saby Saji" },
    ],
  },
  {
    name: "Nivaston Pvt Ltd",
    category: "Service",
    department: "Civil Engineering",
    founders: [{ name: "Dr. Nivin Philip" }],
    website: "https://www.nivaston.com/",
  },
  {
    name: "Innovizta",
    category: "Service",
    department: "Computer Science / Electronics",
    founders: [
      { name: "Krishna Malliath" },
      { name: "Mathew George Chunkathil" },
      { name: "Shawn A Chirappuram" },
    ],
    website: "https://innoviztatechnologies.com",
  },
  {
    name: "Aelvynor",
    category: "Product",
    department: "Robotics",
    founders: [
      { name: "Ms. Aryananda Ashok" },
      { name: "Mr. Benoni K Binoy" },
      { name: "Ms. Deva Nanda S" },
      { name: "Mr. Dhanush G" },
    ],
    website: "https://www.aelvynor.com/",
  },
  {
    name: "Noxusdynamics LLP",
    category: "Product",
    department: "Robotics",
    founders: [{ name: "Abhinav Varghese Abraham" }],
    website: "https://www.noxusdynamics.com/",
  },
  {
    name: "Bensar Foundations Private Limited",
    category: "Product & Service",
    department: "Robotics",
    founders: [{ name: "Dheeraj P B" }],
    website: "https://www.bensar.in/",
  },
];

const rawProblems: Omit<Problem, "id">[] = [
  {
    title: "Hyper-local landslide early warning for the Western Ghats",
    category: "Disaster Management (YIP Kerala)",
    theme: "Disaster & climate",
    description:
      "Low-cost solar IoT mesh (tilt, soil moisture, LoRaWAN) to trigger SMS and siren alerts before slope failures.",
  },
  {
    title: "AI-powered multi-source flood rescue coordinator",
    category: "Disaster Management (Kerala Hackathon)",
    theme: "Disaster & climate",
    description:
      "NLP tool that deduplicates monsoon SOS calls and WhatsApp reports, extracts coordinates, and maps rescue routes.",
  },
  {
    title: "Post-flood well contamination and waterborne disease mapper",
    category: "Public Health & Water (YIP Kerala)",
    theme: "Health & water",
    description:
      "Offline-first mobile app for ASHA workers to log post-flood water tests and map contaminated rural wells.",
  },
  {
    title: "Haritha Karma Sena smart waste collection and route optimiser",
    category: "Waste Management (YIP Kerala)",
    theme: "Waste & energy",
    description:
      "IoT bin-monitoring and dynamic route-optimisation platform for local self-governments and micro-composting centres.",
  },
  {
    title: "Incentivised community waste exchange",
    category: "Clean & Green Tech (SIH / YIP)",
    theme: "Waste & energy",
    description:
      "QR-based waste handoff system rewarding citizens with green tokens or local discounts for segregated plastic and e-waste.",
  },
  {
    title: "Post-disaster solid waste and debris volume estimator",
    category: "Disaster & Waste (Kerala Hackathon)",
    theme: "Waste & energy",
    description:
      "Computer-vision tool using drone or satellite imagery to estimate flood debris volume and dispatch machinery.",
  },
  {
    title: "AI crop disease and pest detection for Kerala spices and paddy",
    category: "Smart Farming (YIP Kerala / SIH)",
    theme: "Agriculture & food",
    description:
      "Offline edge-AI app that detects pepper, cardamom, and paddy leaf diseases from photos with Malayalam treatment advice.",
  },
  {
    title: "Flood-resilient precision farming for Kuttanad polders",
    category: "Agriculture (YIP Kerala)",
    theme: "Agriculture & food",
    description:
      "IoT water-level and salinity monitoring with predictive pump scheduling for Kuttanad's below-sea-level paddy fields.",
  },
  {
    title: "Blockchain-based farm-to-market traceability for Kerala produce",
    category: "AgriTech & Supply Chain (SIH)",
    theme: "Agriculture & food",
    description:
      "Transparent supply-chain tracker verifying provenance and fair pricing for GI-tagged Malabar pepper, Pokkali rice, and jaggery.",
  },
  {
    title: "Smart fishing vessel safety and boundary alert system",
    category: "Fisheries & Ocean Science (YIP Kerala)",
    theme: "Disaster & climate",
    description:
      "Low-cost LoRa or satellite beacon for small boats providing offline weather alerts, SOS, and maritime boundary warnings.",
  },
  {
    title: "Predictive crowd and carrying-capacity monitor for fragile tourist spots",
    category: "Tourism (Kerala Hackathon)",
    theme: "Tourism & culture",
    description:
      "Analytics dashboard using footfall and booking data to manage entry limits at Munnar, Wayanad, and Fort Kochi.",
  },
  {
    title: "Deposit-refund plastic footprint tracker for eco-tourism treks",
    category: "Tourism & Environment (YIP Kerala)",
    theme: "Tourism & culture",
    description:
      "Barcode deposit-refund system for trekking trails where visitors log plastic items at base camp and reclaim deposits on exit.",
  },
  {
    title: "Multilingual AR heritage and accessible navigation guide",
    category: "Culture & Tourism (SIH / YIP)",
    theme: "Tourism & culture",
    description:
      "Offline AR mobile guide for heritage sites with multilingual audio and accessibility routing for differently-abled visitors.",
  },
  {
    title: "Elderly fall detection and medication companion for nuclear families",
    category: "Assistive Tech & Healthcare (YIP Kerala)",
    theme: "Health & water",
    description:
      "Privacy-preserving wearable or ambient sensor that detects falls, tracks medication, and alerts family or local clinics.",
  },
  {
    title: "AI-driven Malayalam public-health and symptom-triage chatbot",
    category: "MedTech / HealthTech (SIH)",
    theme: "Health & water",
    description:
      "Voice and text Malayalam assistant for disease awareness, preliminary triage, and locating nearby primary health centres.",
  },
  {
    title: "Real-time human-wildlife conflict early warning",
    category: "Forestry & Public Safety (YIP Kerala)",
    theme: "Disaster & climate",
    description:
      "Edge-AI camera traps and seismic/acoustic sensors alerting forest-fringe villages and officials to elephant or boar intrusions.",
  },
  {
    title: "Campus net-zero energy and smart water leak audit",
    category: "Smart Campus (Kerala Hackathon)",
    theme: "Campus & access",
    description:
      "IoT sub-metering dashboard with ML anomaly detection to flag hostel pipeline leaks and unmonitored AC power waste.",
  },
  {
    title: "Automated hostel mess food-waste and surplus redistribution",
    category: "Smart Campus & FoodTech (SIH)",
    theme: "Waste & energy",
    description:
      "Demand forecasting from mess attendance to cut food waste, paired with alerts to redistribute surplus meals to shelters.",
  },
  {
    title: "Campus emergency SOS and location tracker",
    category: "Campus Safety (Kerala Hackathon)",
    theme: "Campus & access",
    description:
      "Shake-to-activate, geofenced SOS app sending live audio and GPS/BLE/Wi-Fi location directly to campus security.",
  },
  {
    title: "Smart microgrid and peer-to-peer solar trading for panchayats",
    category: "Renewable Energy (YIP Kerala / SIH)",
    theme: "Waste & energy",
    description:
      "Microgrid billing platform letting rooftop solar households monitor generation and trade surplus power with neighbours.",
  },
  {
    title: "Digital marketplace and quality grading for Kudumbashree artisans",
    category: "Traditional Industries & MSME (YIP Kerala)",
    theme: "Livelihoods & MSME",
    description:
      "AI-assisted product cataloguing, quality grading, and direct e-commerce storefront for Kudumbashree coir and handloom units.",
  },
  {
    title: "Gamified disaster-preparedness training for schools",
    category: "Education & Disaster Management (SIH)",
    theme: "Disaster & climate",
    description:
      "Interactive school simulation platform teaching practical flood, landslide, fire, and first-aid response.",
  },
  {
    title: "Smart water quality and salinity monitoring for the backwaters",
    category: "Water Management (YIP Kerala)",
    theme: "Health & water",
    description:
      "Low-cost floating IoT buoys tracking pH, turbidity, dissolved oxygen, and salinity across Vembanad and Ashtamudi lakes.",
  },
  {
    title: "AI-assisted sign-language and speech-to-text classroom companion",
    category: "Education & Accessibility (SIH / YIP)",
    theme: "Campus & access",
    description:
      "Real-time speech-to-text and sign-language captioning tool supporting English and Malayalam for hearing-impaired students.",
  },
  {
    title: "E-waste collection and authorised-recycler traceability portal",
    category: "Clean & Green Tech (SIH)",
    theme: "Waste & energy",
    description:
      "District-wide map of authorised e-waste centres with doorstep pickup scheduling and traceable disposal certificates.",
  },
];

export const problems: Problem[] = rawProblems.map((problem, index) => ({
  ...problem,
  id: `problem-${String(index + 1).padStart(2, "0")}`,
}));

export const problemThemes = [
  "All",
  "Disaster & climate",
  "Health & water",
  "Agriculture & food",
  "Waste & energy",
  "Campus & access",
  "Tourism & culture",
  "Livelihoods & MSME",
] as const;

export const record = [
  {
    src: "/images/record/1.webp",
    width: 2000,
    height: 1333,
    caption: "The IEDC community on the Saintgits campus.",
    alt: "A large group of IEDC students and staff gathered in front of a campus building.",
  },
  {
    src: "/images/record/2.webp",
    width: 1800,
    height: 1200,
    caption: "A session in the brick hall.",
    alt: "A student speaking into a microphone in front of a seated audience in a brick-walled classroom.",
  },
  {
    src: "/images/record/3.webp",
    width: 2000,
    height: 1333,
    caption: "IEDC Bootcamp: a full room.",
    alt: "Students seated at tables during an IEDC Bootcamp session in a glass-walled room.",
  },
  {
    src: "/images/record/im1.webp",
    width: 1900,
    height: 1267,
    caption: "A team gathering after a review.",
    alt: "IEDC students and faculty posing together in front of a balloon backdrop.",
  },
  {
    src: "/images/record/im4.webp",
    width: 1800,
    height: 1200,
    caption: "Working through a problem at SCIE TBI.",
    alt: "Students gathered around laptops, collaborating at a table with 'SCIE TBI' on the glass behind them.",
  },
  {
    src: "/images/record/im8.webp",
    width: 1800,
    height: 1200,
    caption: "A guest talk in the brick hall.",
    alt: "A speaker gesturing beside a projector screen in front of a seated audience in a brick-walled hall.",
  },
];

export const gallery = [
  ...record,
  {
    src: "/images/record/im6.webp",
    width: 2000,
    height: 1333,
    caption: "A planning meeting in the TBI boardroom.",
    alt: "Students and faculty seated around a long table in the TBI boardroom.",
  },
  {
    src: "/images/record/im5.webp",
    width: 1800,
    height: 1200,
    caption: "The printer, mid-session.",
    alt: "Students gathered around a 3D printer during a workshop session.",
  },
  {
    src: "/images/record/img10.webp",
    width: 2000,
    height: 1333,
    caption: "A session in the TBI classroom.",
    alt: "A speaker addressing students seated in a classroom at SCIE TBI.",
  },
];

export const branches = [
  "Civil Engineering",
  "Chemical Engineering",
  "Computer Science and Engineering",
  "Electronics and Communication Engineering",
  "Electrical and Electronics Engineering",
  "Food Technology",
  "Mechanical Engineering",
  "Robotics and AI Engineering",
  "Electronics and Computer Science Engineering",
  "Electronics Engineering (VLSI Design and Technology)",
  "Robotics and Automation Engineering",
  "Civil and Computer Science Engineering",
  "SIM",
  "BDES",
  "SICA",
  "SCAS",
];

export const years = ["1st year", "2nd year", "3rd year", "4th year", "5th year"];

export const counts = {
  problems: problems.length,
  ventures: startups.length,
  leads: execom.length,
  services: services.length,
};
