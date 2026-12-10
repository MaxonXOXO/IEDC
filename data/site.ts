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
      "Transform innovative ideas into scalable startups with the support of IEDC@SAINTGITS. From idea validation to incubation, we help innovators build with confidence.",
    meta: "Idea validation · Incubation",
    href: "/idea-portal",
    cta: "Start an idea",
  },
  {
    index: "02",
    title: "Industry-focused skill labs",
    description:
      "Develop practical skills through workshops, technical sessions and innovation-driven events. Gain hands-on exposure to emerging technologies and industry trends.",
    meta: "Workshops · Technical sessions",
    href: "/#record",
    cta: "See the calendar",
  },
  {
    index: "03",
    title: "Intellectual property support",
    description:
      "Protect your ideas with guidance in patent filing, documentation and IP awareness. We help innovators secure and strengthen their creations.",
    meta: "Patents · Documentation",
    href: "/idea-portal",
    cta: "Ask about IP",
  },
  {
    index: "04",
    title: "Expert mentorship network",
    description:
      "Learn from experienced mentors, entrepreneurs and industry professionals. Receive valuable guidance to refine ideas, projects and startup goals.",
    meta: "Mentors · Industry review",
    href: "/idea-portal",
    cta: "Request a mentor",
  },
  {
    index: "05",
    title: "3D printing services",
    description:
      "Revolutionise your prototyping and manufacturing process with our 3D printing service. Our experienced team can help bring your designs to life.",
    meta: "PLA · ABS · Ender S1 Pro",
    href: "/#workshop",
    cta: "See the workshop",
  },
  {
    index: "06",
    title: "3D modelling & prototyping",
    description:
      "Dive into an enhanced project experience with high-precision 3D modelling and prototyping services provided by IEDC@SAINTGITS.",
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
    bio: "Dedicated and experienced, Er. Chinn Mohanan serves as Nodal Officer of IEDC@SAINTGITS.",
    linkedin: "https://www.linkedin.com/in/chinn-mohanan-914b3341/",
  },
  {
    name: "Sneha M. Varghese",
    role: "Asst. Nodal Officer",
    image: "/images/faculty/sneha-m-varghese.jpeg",
    bio: "Supports IEDC@SAINTGITS activities by coordinating faculty-level initiatives and execution.",
  },
];

export const execom: Person[] = [
  {
    name: "Steny Thankkam Raju",
    role: "Student Lead I",
    image: "/images/team/steny-thankkam-raju.jpeg",
    bio: "Leads overall execution of IEDC initiatives and keeps teams aligned on outcomes.",
  },
  {
    name: "Mathew Tito",
    role: "Student Lead II",
    image: "/images/team/mathew-tito.jpeg",
    bio: "Supports strategic planning and coordination across events, projects and collaborations.",
  },
  {
    name: "Lakshmi Ratheesan",
    role: "Women Innovation Lead",
    image: "/images/team/lakshmi-ratheesan.jpeg",
    bio: "Builds an inclusive innovation culture by enabling women-led ideas and initiatives.",
  },
  {
    name: "Amina Sidhyc",
    role: "Quality and Operations Lead",
    image: "/images/team/amina-sidhyc.jpeg",
    bio: "Improves operational quality and ensures process consistency across all team activities.",
  },
  {
    name: "Shanima Shaji",
    role: "Finance Lead",
    image: "/images/team/shanima-shaji.jpeg",
    bio: "Oversees budgets and spending plans to keep initiatives financially healthy and sustainable.",
  },
  {
    name: "Niz Maria Roy",
    role: "Branding and Marketing Lead",
    image: "/images/team/niz-maria-roy.jpeg",
    bio: "Shapes brand visibility through campaigns, communication strategy and outreach.",
  },
  {
    name: "Adithyan B",
    role: "Community Lead",
    image: "/images/team/adithyan-b.jpeg",
    bio: "Strengthens community engagement through collaboration, networking and participation.",
  },
  {
    name: "Ashin K Suresh",
    role: "Creative and Innovation Lead",
    image: "/images/team/ashin-k-suresh.jpeg",
    bio: "Drives creative direction for innovation storytelling, ideation and campaign assets.",
  },
  {
    name: "Richu V Prakash",
    role: "Technical Lead",
    image: "/images/team/richu-v-prakash.jpeg",
    bio: "Guides technical execution for products, prototypes and engineering-focused initiatives.",
  },
  {
    name: "Sarang Krishna R",
    role: "IPR and Research Lead",
    image: "/images/team/sarang-krishna-r.jpeg",
    bio: "Leads research and IP documentation to support idea protection and responsible innovation.",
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
      "Innovating AI-driven robotics to deliver tailored solutions for real-world challenges.",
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
      "A pioneering aerospace startup dedicated to making space technology accessible and sustainable for the next generation.",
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
      "A start-up incubated at Saintgits College of Engineering in 2019 under the Saintgits Centre for Innovation and Entrepreneurship (SCIE). Its initial focus was scrolling LED displays; the partnership was registered in April 2021 and the company holds GST and MSME registrations. It designs and builds electronic hardware, software, IT, networking and IoT products, including water-level controllers, automated sanitising machines, digital control systems for small industry, and advanced LED displays and video walls.",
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
      "Works on an electric-vehicle ecosystem that helps enterprises optimise EV operations and GHG emissions to execute EV-driven logistics at scale through an AI and IoT technology platform.",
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
      "Hill tracts like Wayanad and Idukki lack real-time soil saturation and ground-movement monitoring. Build a low-cost solar IoT mesh — tilt sensors, soil moisture, LoRaWAN — to trigger automated SMS and siren alerts for remote settlements before slope failures.",
  },
  {
    title: "AI-powered multi-source flood rescue coordinator",
    category: "Disaster Management (Kerala Hackathon)",
    theme: "Disaster & climate",
    description:
      "During severe monsoons, emergency command centres are overwhelmed by duplicate SOS calls and unstructured WhatsApp and social media reports. Create an NLP aggregation tool that deduplicates distress signals, extracts geo-coordinates and prioritises rescue routing on a live GIS map.",
  },
  {
    title: "Post-flood well contamination and waterborne disease mapper",
    category: "Public Health & Water (YIP Kerala)",
    theme: "Health & water",
    description:
      "Floodwaters submerge open wells and septic tanks across rural Kerala, causing rapid outbreaks of leptospirosis and waterborne diseases. Build an offline-first mobile app for ASHA and health workers to log water test data and map contaminated wells.",
  },
  {
    title: "Haritha Karma Sena smart waste collection and route optimiser",
    category: "Waste Management (YIP Kerala)",
    theme: "Waste & energy",
    description:
      "Local self-governments and Haritha Karma Sena workers struggle with tracking household waste segregation and optimising collection routes. Develop an IoT bin-monitoring and dynamic route-optimisation platform for micro-composting centres.",
  },
  {
    title: "Incentivised community waste exchange",
    category: "Clean & Green Tech (SIH / YIP)",
    theme: "Waste & energy",
    description:
      "Encourage sustained source-level segregation of plastic and e-waste by letting citizens scan QR codes when handing over segregated waste to local sanitation workers, earning redeemable green tokens or local business discounts.",
  },
  {
    title: "Post-disaster solid waste and debris volume estimator",
    category: "Disaster & Waste (Kerala Hackathon)",
    theme: "Waste & energy",
    description:
      "Extreme floods generate five to fifteen times normal waste volume — debris, ruined appliances, organic rot. Build a computer-vision tool using drone or satellite imagery to estimate debris volume and help authorities dispatch exact machinery.",
  },
  {
    title: "AI crop disease and pest detection for Kerala spices and paddy",
    category: "Smart Farming (YIP Kerala / SIH)",
    theme: "Agriculture & food",
    description:
      "Smallholder farmers in Kerala face heavy losses from pepper, cardamom and paddy diseases. Build an offline-capable edge-AI mobile app that identifies leaf diseases from photos and recommends localised organic and chemical treatments in Malayalam.",
  },
  {
    title: "Flood-resilient precision farming for Kuttanad polders",
    category: "Agriculture (YIP Kerala)",
    theme: "Agriculture & food",
    description:
      "Kuttanad's below-sea-level paddy fields face frequent bund breaches and salinity intrusion. Design an IoT water-level and salinity monitoring system with predictive pump scheduling to protect crops.",
  },
  {
    title: "Blockchain-based farm-to-market traceability for Kerala produce",
    category: "AgriTech & Supply Chain (SIH)",
    theme: "Agriculture & food",
    description:
      "Ensure fair pricing and provenance for GI-tagged Kerala produce — Malabar pepper, Pokkali rice, Marayoor jaggery — using a transparent supply-chain tracker from farm cooperatives to consumers.",
  },
  {
    title: "Smart fishing vessel safety and boundary alert system",
    category: "Fisheries & Ocean Science (YIP Kerala)",
    theme: "Disaster & climate",
    description:
      "Traditional fishermen along Kerala's coast face sudden squalls and maritime boundary crossings. Build a low-cost LoRa or satellite-assisted beacon that provides offline weather alerts, SOS broadcasting and boundary warnings.",
  },
  {
    title: "Predictive crowd and carrying-capacity monitor for fragile tourist spots",
    category: "Tourism (Kerala Hackathon)",
    theme: "Tourism & culture",
    description:
      "Destinations like Munnar, Wayanad and Fort Kochi suffer from seasonal over-tourism. Build a predictive analytics dashboard using footfall and booking data to regulate entry limits and suggest offbeat alternatives.",
  },
  {
    title: "Deposit-refund plastic footprint tracker for eco-tourism treks",
    category: "Tourism & Environment (YIP Kerala)",
    theme: "Tourism & culture",
    description:
      "Reduce non-biodegradable litter on trekking trails such as Chembra Peak and Agasthyarkoodam with a barcode deposit-refund system where trekkers check in plastic items at base camp and reclaim their deposit on return.",
  },
  {
    title: "Multilingual AR heritage and accessible navigation guide",
    category: "Culture & Tourism (SIH / YIP)",
    theme: "Tourism & culture",
    description:
      "Create an offline-capable augmented-reality mobile guide for Kerala's heritage sites — Muziris, Fort Kochi — with audio narration in Malayalam, English and foreign languages, plus accessibility mapping for differently-abled visitors.",
  },
  {
    title: "Elderly fall detection and medication companion for nuclear families",
    category: "Assistive Tech & Healthcare (YIP Kerala)",
    theme: "Health & water",
    description:
      "With many Kerala youth working abroad, elderly parents often live alone. Design a privacy-preserving wearable or ambient sensor system that detects falls, tracks medication adherence and alerts family or local clinics.",
  },
  {
    title: "AI-driven Malayalam public-health and symptom-triage chatbot",
    category: "MedTech / HealthTech (SIH)",
    theme: "Health & water",
    description:
      "Build a conversational AI assistant in Malayalam — voice and text — to provide reliable disease awareness, preliminary symptom triage and directions to the nearest primary health centre for rural communities.",
  },
  {
    title: "Real-time human-wildlife conflict early warning",
    category: "Forestry & Public Safety (YIP Kerala)",
    theme: "Disaster & climate",
    description:
      "Forest-fringe villages in Wayanad, Palakkad and Idukki face frequent elephant and wild boar intrusions. Deploy camera-trap edge AI or seismic and acoustic sensors to alert villagers and forest officials in real time.",
  },
  {
    title: "Campus net-zero energy and smart water leak audit",
    category: "Smart Campus (Kerala Hackathon)",
    theme: "Campus & access",
    description:
      "Universities and engineering colleges waste significant electricity and water through unmonitored air-conditioners and leaking hostel pipelines. Build an IoT sub-metering dashboard with ML anomaly detection to flag leaks and waste.",
  },
  {
    title: "Automated hostel mess food-waste and surplus redistribution",
    category: "Smart Campus & FoodTech (SIH)",
    theme: "Waste & energy",
    description:
      "Forecast daily hostel mess demand using student attendance and menu patterns to cut food waste, and integrate an automated alert system to redistribute surplus cooked food to nearby shelters.",
  },
  {
    title: "Campus emergency SOS and location tracker",
    category: "Campus Safety (Kerala Hackathon)",
    theme: "Campus & access",
    description:
      "Enable instant incident reporting on sprawling campuses with a shake-to-activate, geofenced SOS app that transmits live audio and location via GPS, BLE or Wi-Fi directly to campus security.",
  },
  {
    title: "Smart microgrid and peer-to-peer solar trading for panchayats",
    category: "Renewable Energy (YIP Kerala / SIH)",
    theme: "Waste & energy",
    description:
      "Enable prosumers with rooftop solar panels in Kerala's panchayats to monitor generation and trade surplus energy with neighbours through a transparent microgrid billing platform.",
  },
  {
    title: "Digital marketplace and quality grading for Kudumbashree artisans",
    category: "Traditional Industries & MSME (YIP Kerala)",
    theme: "Livelihoods & MSME",
    description:
      "Empower Kudumbashree units and traditional coir and handloom artisans with AI-assisted product cataloguing, quality grading and a direct-to-consumer e-commerce platform.",
  },
  {
    title: "Gamified disaster-preparedness training for schools",
    category: "Education & Disaster Management (SIH)",
    theme: "Disaster & climate",
    description:
      "Develop an interactive, gamified simulation platform aligned with school curricula to train students on practical responses to floods, landslides, fires and first aid.",
  },
  {
    title: "Smart water quality and salinity monitoring for the backwaters",
    category: "Water Management (YIP Kerala)",
    theme: "Health & water",
    description:
      "Monitor pH, turbidity, dissolved oxygen and salinity across Vembanad and Ashtamudi lakes using low-cost floating IoT buoys to protect aquatic ecosystems and houseboat tourism.",
  },
  {
    title: "AI-assisted sign-language and speech-to-text classroom companion",
    category: "Education & Accessibility (SIH / YIP)",
    theme: "Campus & access",
    description:
      "Bridge communication gaps for hearing-impaired students by building a real-time speech-to-text and sign-language avatar or captioning tool supporting English and Malayalam.",
  },
  {
    title: "E-waste collection and authorised-recycler traceability portal",
    category: "Clean & Green Tech (SIH)",
    theme: "Waste & energy",
    description:
      "Map authorised e-waste collection centres across districts, schedule doorstep pickups and provide traceable disposal certificates to citizens and institutions.",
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
