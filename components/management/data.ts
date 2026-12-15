export type Leader = {
  id: string
  name: string
  role: string
  image: string
  imageAlt: string
  imagePosition: string
  linkedin?: string
  summary: string[]
  focus: string[]
  experience: { field: string; detail: string }[]
  contribution: string[]
  expertise: string[]
  education: { degree: string; school: string }[]
  languages: string[]
}

export const leaders: Leader[] = [
  {
    id: "paripoorani",
    name: "Paripoorani Radhakrishnan",
    role: "Chief Executive Officer",
    image: "/images/management/paripoorani.jpg",
    imageAlt: "Paripoorani Radhakrishnan, CEO of Ice Hive Home, in a light grey suit in a marble lobby",
    imagePosition: "50% 6%",
    summary: [
      "Paripoorani leads Ice Hive Home with a disciplined, systems-first approach to running a business. Her background spans trading, healthcare and human resources across the UAE and India, giving her a working understanding of how procurement, operations and people come together to deliver for clients.",
      "She sets the company's direction and holds it to a simple standard: every project delivered on time, every record audit-ready, and every client relationship handled with care and discretion.",
    ],
    focus: ["Company strategy & growth", "Procurement & supplier partnerships", "Client and stakeholder relations"],
    experience: [
      {
        field: "Trading & Procurement",
        detail:
          "End-to-end indenting, purchasing and inventory control in the Dubai trading sector, acting as the link between senior management, sales teams and suppliers, with records maintained in SAP and Microsoft Dynamics.",
      },
      {
        field: "Healthcare Operations",
        detail:
          "Front- and back-office operations in a high-volume medical centre within a leading UAE healthcare group, coordinating clinical and non-clinical teams for a diverse, multicultural clientele.",
      },
      {
        field: "Human Resources",
        detail:
          "Recruitment, onboarding, performance evaluation and regulatory-compliant documentation within hospital environments in India.",
      },
    ],
    contribution: [
      "Defines Ice Hive Home's growth strategy and the standards every project is measured against.",
      "Builds and manages supplier and brand partnerships, securing reliable access to quality smart home technology.",
      "Brings data-led decision making to the business through ERP systems and Power BI reporting.",
      "Represents the company to clients and stakeholders, ensuring every engagement is handled professionally.",
    ],
    expertise: [
      "Procurement & indenting",
      "Inventory control",
      "SAP ERP",
      "Microsoft Dynamics",
      "Power BI reporting",
      "Stakeholder management",
      "Vendor liaison",
      "Process streamlining",
    ],
    education: [
      { degree: "MBA, Hospital Management", school: "SRM University, Chennai" },
      { degree: "BSc, Biochemistry", school: "Holy Cross College, Tiruchirapalli" },
    ],
    languages: ["English", "Tamil", "Malayalam", "Hindi"],
  },
  {
    id: "vishwanath",
    name: "Vishwanath Sampath",
    role: "Chief Operating Officer",
    image: "/images/management/vishwanath.jpg",
    imageAlt: "Vishwanath Sampath, COO of Ice Hive Home, in a dark suit and patterned tie",
    imagePosition: "50% 20%",
    linkedin: "https://linkedin.com/in/vishwanathsampath",
    summary: [
      "Vishwanath brings an engineer's precision and a consultant's eye for efficiency to Ice Hive's operations. Trained in Biomedical Engineering and Hospital Management, he has built his career redesigning how service organisations work — clinics, hospitals and home-healthcare providers across Dubai and India.",
      "He owns the company's operating model, turning complex service delivery into clear, repeatable processes that scale without losing consistency or quality.",
    ],
    focus: ["Operating model & SOP design", "KPI frameworks & MIS reporting", "Quality, compliance & risk"],
    experience: [
      {
        field: "Healthcare Operations Management",
        detail:
          "Led clinic and home-healthcare operations in Dubai — SOP redesign, scheduling, onboarding and KPI dashboards — delivering a 20% reduction in scheduling conflicts with full DHA compliance.",
      },
      {
        field: "Management Consulting",
        detail:
          "Ran operational gap analyses and process-improvement programmes for healthcare facilities, strengthening compliance adherence and service efficiency for clients.",
      },
      {
        field: "Marketing & Business Development",
        detail:
          "Shaped marketing strategy and corporate tie-ups for a Dubai clinic group, improving client flow and revenue visibility.",
      },
      {
        field: "Biomedical Engineering & Quality",
        detail:
          "Supported quality initiatives, operating theatre operations, reporting and data forecasting at major hospital groups in India.",
      },
    ],
    contribution: [
      "Designs the SOPs that govern every Ice Hive installation, from site survey to handover.",
      "Builds the KPI and reporting frameworks that track delivery timelines, quality and client satisfaction.",
      "Applies his engineering background to technical planning, system integration and quality assurance.",
      "Leads continuous improvement, compliance and risk management across all operations.",
    ],
    expertise: [
      "Operational excellence",
      "Process mapping",
      "Business process reengineering",
      "KPI & dashboard design",
      "Compliance (DHA, JCI, NABH)",
      "Cost optimisation",
      "Change management",
      "Root cause analysis",
    ],
    education: [
      { degree: "MBA, Hospital Management", school: "SRM Institute, Chennai" },
      { degree: "B.E., Biomedical Engineering", school: "PSG College of Technology, Coimbatore" },
    ],
    languages: ["English", "Tamil", "Hindi"],
  },
  {
    id: "sayana",
    name: "Sayana Rajendran",
    role: "Director of Operations",
    image: "/images/management/sayana.jpg",
    imageAlt: "Sayana Rajendran, Director of Operations at Ice Hive Home, in a black blazer",
    imagePosition: "50% 30%",
    linkedin: "https://www.linkedin.com/in/sayana-rajendran-r",
    summary: [
      "Sayana directs the day-to-day engine of Ice Hive Home. Her experience spans facility management, procurement, trading and office administration in the UAE and India, giving her a practical command of what it takes to run projects smoothly on the ground.",
      "She ensures that the right materials, people and documentation are in place before every project begins — so clients experience installations that simply run on schedule.",
    ],
    focus: ["Procurement & vendor management", "Inventory & stock control", "Site and facility coordination"],
    experience: [
      {
        field: "Facility Management",
        detail:
          "Coordinated facility operations in the UAE, managing service schedules, inventory and record keeping for building and maintenance teams.",
      },
      {
        field: "Procurement & Purchasing",
        detail:
          "Sourced materials, supplies and services; compared quotations, negotiated with vendors and processed purchase orders to keep operations cost-effective.",
      },
      {
        field: "Trading & Office Administration",
        detail:
          "Ran office operations, stock control, scheduling, data management and customer service for a trading business in India.",
      },
      {
        field: "Industrial & Energy Sectors",
        detail:
          "Management projects in renewable energy and cement manufacturing covering accounts, statutory compliance and workforce wellbeing.",
      },
    ],
    contribution: [
      "Manages purchasing and vendor relationships, securing the right equipment at the right price.",
      "Controls inventory and logistics so every project has its materials ready before work begins.",
      "Coordinates site teams, schedules and documentation for smooth, on-time installations.",
      "Acts as a dependable point of contact for clients throughout project delivery.",
    ],
    expertise: [
      "Procurement & purchasing",
      "Vendor negotiation",
      "Facility operations",
      "Inventory management",
      "Documentation & records",
      "Customer relationships",
      "Tally ERP",
      "Google Workspace",
    ],
    education: [
      { degree: "MBA, HR & Marketing", school: "SRM University, Chennai" },
      { degree: "BSc, Physics", school: "Calicut University, Kerala" },
    ],
    languages: ["English", "Malayalam", "Tamil", "Hindi"],
  },
]
