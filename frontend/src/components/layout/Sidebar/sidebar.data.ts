import {
  LayoutDashboard,
  Server,
  Sparkles,
  FileText,
  CheckCircle2,
  Settings,
  Receipt,
} from "lucide-react";

export const sidebarItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    path: "/",
  },
  {
    title: "Resources",
    icon: Server,
    path: "/resources",
  },
  {
    title: "Cost Audit",
    icon: Receipt,
    path: "/cost-audit",
  },
  {
    title: "AI Recommendations",
    icon: Sparkles,
    path: "/recommendations",
  },
  {
    title: "Executive Summary",
    icon: FileText,
    path: "/executive-summary",
  },
  {
    title: "Approval Workflow",
    icon: CheckCircle2,
    path: "/approval-workflow",
  },
  {
    title: "Settings",
    icon: Settings,
    path: "/settings",
  },
];