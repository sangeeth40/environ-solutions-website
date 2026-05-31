export const company = {
  name: "Environ Solutions",
  tagline: "Clean Water. Sustainable Future.",
  foundedYear: 2010,
  hq: {
    line1: "Door No. 48/633, Second Floor, October Road",
    line2: "Ponnurunni, Vyttila, Ernakulam",
    city: "Kochi",
    state: "Kerala",
    pin: "682019",
    country: "India",
  },
  contact: {
    phone: "+91 85909 41625",
    phoneRaw: "+918590941625",
    whatsapp: "918590941625",
    emailSales: "sales@environsolutions.in",
    emailSupport: "support@environsolutions.in",
    website: "www.environsolutions.in",
    linkedin: "https://linkedin.com/company/environ-solutions",
  },
  hours: [
    { day: "Monday – Friday", time: "9:00 AM – 6:00 PM IST" },
    { day: "Saturday", time: "9:00 AM – 2:00 PM IST" },
    { day: "Sunday", time: "Emergency line only" },
  ],
  branches: [
    { city: "Thiruvananthapuram", state: "Kerala" },
    { city: "Kozhikode", state: "Kerala" },
    { city: "Bengaluru", state: "Karnataka" },
    { city: "Chennai", state: "Tamil Nadu" },
  ],
};

export const services = [
  {
    id: "ro",
    number: "01",
    title: "Reverse Osmosis Plants",
    kicker: "Industrial & Commercial",
    blurb:
      "High-capacity RO systems engineered for industries that depend on demineralised water — food & beverage, pharma, textile, power. Compact, modular RO for offices, hospitals and residential complexes.",
    points: ["Industrial RO (custom capacity)", "Commercial & residential RO", "Automated PLC controls"],
  },
  {
    id: "wastewater",
    number: "02",
    title: "Wastewater Treatment",
    kicker: "ETP & STP",
    blurb:
      "Custom-engineered effluent and sewage treatment plants for industries, townships and hotels. MBBR, SBR, MBR and conventional ASP — all designed to meet CPCB / SPCB discharge norms.",
    points: ["Sewage Treatment Plants (STP)", "Effluent Treatment Plants (ETP)", "Process water recycling"],
  },
  {
    id: "wtp",
    number: "03",
    title: "Water Treatment Plants",
    kicker: "Filtration & Iron Removal",
    blurb:
      "Sand, activated carbon, multi-grade and multimedia filtration for municipalities, hotels and industrial facilities. Specialised units for iron, manganese and heavy-metal removal from groundwater.",
    points: ["Multi-stage filtration", "Iron & heavy-metal removal", "BIS IS 10500 compliant"],
  },
  {
    id: "pool",
    number: "04",
    title: "Swimming Pool Systems",
    kicker: "Filtration & Treatment",
    blurb:
      "End-to-end pool filtration and treatment for residential pools, hotels, water parks and Olympic-size venues. Sand, DE and cartridge systems with energy-efficient circulation.",
    points: ["Sand, DE & cartridge systems", "Hotel & water-park scale", "Chemistry & maintenance"],
  },
];

export const stats = [
  { value: "15+", label: "Years of practice" },
  { value: "4", label: "Regional offices" },
  { value: "12+", label: "Industries served" },
  { value: "24/7", label: "Emergency support" },
];

export const industries = [
  "Hospitality",
  "Healthcare",
  "Pharma & Biotech",
  "Food & Beverage",
  "Manufacturing",
  "Municipalities",
];

export const certifications = [
  { code: "ISO 9001:2015", scope: "Quality Management" },
  { code: "BIS IS 10500", scope: "Drinking Water" },
  { code: "CPCB / SPCB", scope: "Discharge Norms" },
  { code: "WHO", scope: "Potable Water" },
  { code: "CE", scope: "Equipment" },
  { code: "REACH", scope: "Chemicals" },
];

export const values = [
  { title: "Quality", body: "Uncompromising standards in every project we deliver." },
  { title: "Integrity", body: "Honest, transparent dealings with every stakeholder." },
  { title: "Innovation", body: "Continuous adoption of the latest treatment technologies." },
  { title: "Sustainability", body: "Eco-conscious processes that protect water resources." },
];

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
