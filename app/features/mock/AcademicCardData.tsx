import { CardProps } from "@/app/components/card/AcademicCard";
import {
  Paintbrush,
  Users,
  Monitor,
  Calendar,
  Package,
  Sparkles,
  LucideIcon,
} from "lucide-react";
export const academicCardsData: CardProps[] = [
  {
    icon: Paintbrush,
    stepNumber: "01",
    category: "CURRICULUM",
    title: "What Can I Learn?",
    description:
      "Foundational graphite sketching, Charles Bargue sight-size charcoal plates, botanical watermedia, structural acrylics, and multi-tier Flemish oil glazing.",
    tags: ["Charcoal", "Watermedia", "Oil Glaze"],
  },
  {
    icon: Users,
    stepNumber: "02",
    category: "DEMOGRAPHICS",
    title: "Who Can Join?",
    description:
      "Age cohorts span 8 to 80+. Absolute beginners receive step-by-step mark-making fundamentals, while practicing professionals refine anatomical precision.",
    tags: ["Youth (8–13)", "Adult Atelier", "Senior Fellows"],
  },
  {
    icon: Monitor,
    stepNumber: "03",
    category: "PEDAGOGY FORMAT",
    title: "Online or Offline?",
    description:
      "True dual-mode flexibility: Attend physical sessions in our high-ceilinged studio quarter or access our multi-angle 4K interactive live digital classroom.",
    tags: ["Physical Easels", "Dual-Angle 4K", "Hybrid Archiving"],
  },
  {
    icon: Calendar,
    stepNumber: "04",
    category: "CADENCE",
    title: "When & Schedule?",
    description:
      "Weekday morning daylight sessions (9:30–12:30), evening working artist tracks (18:30–21:30), and comprehensive Saturday & Sunday intensive workshops.",
    tags: ["Morning Cohorts", "Evening Lab", "Weekend Blocks"],
  },
  {
    icon: Package,
    stepNumber: "05",
    category: "MATERIALS POLICY",
    title: "Pricing & Kit?",
    description:
      "Straightforward monthly tuition with zero hidden studio fees. Every enrolled student receives our curated Master Starter Casket with archival pigments & hog brushes.",
    tags: ["Starter Box Free", "Modular Billing", "Scholarships"],
  },
  {
    icon: Sparkles,
    stepNumber: "06",
    category: "PUBLIC OUTCOME",
    title: "Exhibition Pathways?",
    description:
      "Every participant finishes the semester with an evaluated portfolio and the privilege to mount framed works in our public winter and spring juried salons.",
    tags: ["Annual Salon", "Portfolio Review", "Gallery Catalogue"],
  },
];
