import { cloudinaryAsset } from "@/lib/cloudinary";

export type PlacementPage = {
  title: string;
  description: string;
  rowImages?: string[];
  fullImages?: string[];
};

export const placementStats = [
  {
    value: "₹30.0 LPA",
    label: "Highest Package",
  },
  {
    value: "₹11.20 LPA",
    label: "Average Package",
  },
  {
    value: "100%",
    label: "Placement Rate",
    href: "/placement/placement-rate",
  },
  {
    value: "128+",
    label: "Companies Visited",
    href: "/placement/companies-visited",
  },
] as const;

export const placementPages = {
  "placement-rate": {
    title: "Our Placements",
    description:
      "FOSTIIMA Business School's placement outcomes and student placement highlights.",
    rowImages: [
      "/placement/col1.webp",
      "/placement/col2.webp",
      "/placement/col3.webp",
      "/placement/col4.webp",
      "/placement/col5.webp",
    ],
    fullImages: [
      "/placement/placement1.webp",
      "/placement/placement2.webp",
    ],
  },

  "companies-visited": {
    title: "Companies Visited",
    description:
      "Companies and recruiters associated with FOSTIIMA's placement opportunities.",
    rowImages: [],
    fullImages: [
      "/placement/company1.webp",
      "/placement/company2.webp",
    ],
  },
} as const;

export const placementAdvantages = [
  {
    number: "01",
    // Card titles from "FOSTIIMA PLACEMENT CONTENT.docx"; the card texts are unchanged.
    title: "Corporate Links via IIT-IIM Alumni",
    description:
      "FOSTIIMA has a wide Pan IIT-IIM alumni network, with alumni holding leadership positions across industries.",
  },
  {
    number: "02",
    title: "Learn from Cross-Functional Industry Experts",
    description:
      "Students get opportunities to interact with industry veterans with cross-functional and cross-industry experience.",
  },
  {
    number: "03",
    title: "IIMA Alumni-Led Placement Cell",
    description:
      "The placement cell supports students through industry interactions and campus placement opportunities.",
  },
  {
    number: "04",
    title: "Classroom Theory Meets Business Practice",
    description:
      "FOSTIIMA combines management theory with practical and experiential learning to connect classroom learning with business situations.",
  },
] as const;

export const placementHighlights = [
  "Wide Pan IIT-IIM alumni network",
  "Campus placement opportunities",
  "Placement cell headed by IIMA alumni",
  "Interaction with industry veterans",
  "Cross-functional and cross-industry experience",
  "Practical and experiential learning",
] as const;

export const placementDomains = [
  "Finance",
  "Human Resources",
  "Marketing",
  "Sales",
  "Digital Marketing",
  "Operations",
  "Logistics",
  "Analytics",
  "Research & Consulting",
] as const;
