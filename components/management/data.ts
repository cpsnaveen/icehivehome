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
  experience: { org: string; role: string; period: string; detail: string }[]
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
      "Paripoorani leads Ice Hive Home with a disciplined, systems-first approach to running a business. Her career has been built in the operational backbone of organisations across trading and healthcare in the UAE and India — procurement, inventory control, documentation and the cross-departmental communication that keeps complex teams moving in one direction.",
      "As CEO she sets the company's direction and holds it to a simple standard: every project delivered on time, every record audit-ready, and every client relationship handled with care and discretion. Her fluency in ERP platforms and data reporting means decisions at Ice Hive are made on numbers, not guesswork.",
    ],
    focus: ["Company strategy & growth", "Procurement & supplier partnerships", "Client and stakeholder relations"],
    experience: [
      {
        org: "Regal Traders, Dubai",
        role: "Administrative Assistant & Operations Coordinator",
        period: "2025 – 2026",
        detail:
          "Ran end-to-end indenting and procurement, acting as the central link between senior management, sales teams and external stakeholders while maintaining fully audit-ready records in SAP and Microsoft Dynamics.",
      },
      {
        org: "L.L.H Medical Center – Burjeel Holdings, Dubai",
        role: "Customer Service Representative",
        period: "2024",
        detail:
          "Managed front- and back-office operations in a high-volume medical centre, coordinating clinical and non-clinical teams for a diverse, multicultural patient base.",
      },
      {
        org: "Rajiv Gandhi Co-operative Hospital & Palakkad Co-operative Hospital, India",
        role: "HR & Operations Intern",
        period: "2023",
        detail:
          "Supported recruitment, onboarding and performance evaluation, and maintained regulatory-compliant records within hospital operations.",
      },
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
      "Vishwanath brings an engineer's precision and a consultant's eye for efficiency to Ice Hive's operations. With a Biomedical Engineering degree and an MBA in Hospital Management, he has spent his career redesigning how service organisations work — clinics, hospitals and home-healthcare providers across Dubai and India.",
      "As COO he owns the operating model: the SOPs that govern every installation, the KPI dashboards that track delivery and quality, and the scheduling and compliance frameworks that let the team scale without losing consistency. His work has repeatedly delivered measurable gains — including a 20% reduction in scheduling conflicts with full regulatory compliance.",
    ],
    focus: ["Operating model & SOP design", "KPI frameworks & MIS reporting", "Quality, compliance & risk"],
    experience: [
      {
        org: "Sidra Home Healthcare, Dubai",
        role: "Operations Executive",
        period: "2025 – Present",
        detail:
          "Optimised scheduling and onboarding workflows, cutting scheduling conflicts by 20% with 100% DHA compliance, and built the operational KPIs and MIS reports used by management.",
      },
      {
        org: "Vida Clinics, Dubai",
        role: "Operations & Marketing Manager",
        period: "2025",
        detail:
          "Led end-to-end clinic operations — SOP redesign, KPI dashboards and marketing strategy — improving patient flow, revenue visibility and corporate tie-ups within three months.",
      },
      {
        org: "Medagg Health Care, Chennai",
        role: "Healthcare Consultant",
        period: "2024 – 2025",
        detail:
          "Ran operational gap analyses and process-improvement programmes across client facilities, strengthening compliance adherence and service efficiency.",
      },
      {
        org: "VIMS Hospital, Manipal Hospital & MGM Health Care, India",
        role: "Management Trainee & Operations Intern",
        period: "2022 – 2024",
        detail: "Supported quality initiatives, OT operations, reporting and inpatient data forecasting.",
      },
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
      "Sayana directs the day-to-day engine of Ice Hive Home. With more than four years in office operations, procurement and vendor coordination — most recently supporting facility management operations in the UAE — she ensures that the right materials, people and documentation are in place before every project begins.",
      "She oversees purchasing, supplier negotiation, inventory and site coordination, translating the company's operating model into reliable execution on the ground. Clients experience her work as projects that simply run smoothly.",
    ],
    focus: ["Procurement & vendor management", "Inventory & stock control", "Site and facility coordination"],
    experience: [
      {
        org: "Marina Facility Management, UAE",
        role: "Operations & Procurement Specialist",
        period: "2025 – Present",
        detail:
          "Procures materials, supplies and services; collects and compares quotations; processes purchase orders; and coordinates facility operations, inventory and record keeping.",
      },
      {
        org: "JSD Traders, Kerala",
        role: "Office Administrator",
        period: "2021 – 2024",
        detail:
          "Managed office operations, stock, daily schedules, data and customer service for a trading business over three years.",
      },
      {
        org: "Indo-Wind Energy & Malabar Cements, India",
        role: "Management Projects",
        period: "2017 – 2018",
        detail: "Studied accounts and statutory compliance, and quality of work life across industrial workforces.",
      },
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
