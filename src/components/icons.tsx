import {
  BarChart3,
  Bot,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  CircleDollarSign,
  Cpu,
  DatabaseZap,
  Handshake,
  LayoutDashboard,
  LineChart,
  Megaphone,
  MousePointerClick,
  Rocket,
  Settings2,
  Sparkles,
  Target,
  TrendingUp,
  Workflow,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { IconName } from "@/data/portfolio";

export const iconMap: Record<IconName, LucideIcon> = {
  ai: Bot,
  automation: Workflow,
  briefcase: BriefcaseBusiness,
  chart: ChartNoAxesCombined,
  checkout: MousePointerClick,
  crm: DatabaseZap,
  efficiency: Zap,
  growth: TrendingUp,
  marketing: Megaphone,
  partnership: Handshake,
  profit: CircleDollarSign,
  salesforce: LayoutDashboard,
  strategy: Target,
  systems: Settings2,
  website: LineChart,
};

export const supportingIcons = {
  barChart: BarChart3,
  cpu: Cpu,
  rocket: Rocket,
  sparkles: Sparkles,
};
