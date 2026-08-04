import {
  Home,
  Clapperboard,
  CalendarClock,
  User,
  Settings,
  Sparkles,
  Film,
  Layers,
  Puzzle,
  Bot,
  Users,
  CreditCard,
  Shield,
  type LucideIcon,
} from "lucide-react";

export interface NavItemConfig {
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  badgeVariant?: "default" | "violet" | "cyan" | "muted";
  disabled?: boolean;
}

export interface NavGroupConfig {
  groupLabel?: string;
  items: NavItemConfig[];
}

export const mainNavGroup: NavGroupConfig = {
  groupLabel: "Menu",
  items: [
    {
      title: "Home",
      href: "/dashboard",
      icon: Home,
    },
    {
      title: "My Videos",
      href: "/videos",
      icon: Clapperboard,
    },
    {
      title: "Schedule Post",
      href: "/schedule",
      icon: CalendarClock,
    },
  ],
};

export const futureToolsNavGroup: NavGroupConfig = {
  groupLabel: "AI Tools & Studio",
  items: [
    {
      title: "AI Video Editor",
      href: "/editor",
      icon: Sparkles,
      badge: "Soon",
      badgeVariant: "violet",
      disabled: true,
    },
    {
      title: "Projects & Drafts",
      href: "/projects",
      icon: Film,
      badge: "Soon",
      badgeVariant: "muted",
      disabled: true,
    },
    {
      title: "Templates & Presets",
      href: "/templates",
      icon: Layers,
      badge: "Soon",
      badgeVariant: "muted",
      disabled: true,
    },
    {
      title: "AI Providers & Models",
      href: "/ai-models",
      icon: Bot,
      badge: "Soon",
      badgeVariant: "cyan",
      disabled: true,
    },
    {
      title: "Plugins & Extensions",
      href: "/plugins",
      icon: Puzzle,
      badge: "Soon",
      badgeVariant: "muted",
      disabled: true,
    },
  ],
};

export const futureWorkspaceNavGroup: NavGroupConfig = {
  groupLabel: "Workspace & System",
  items: [
    {
      title: "Team Workspace",
      href: "/team",
      icon: Users,
      badge: "Soon",
      badgeVariant: "muted",
      disabled: true,
    },
    {
      title: "Billing & Usage",
      href: "/billing",
      icon: CreditCard,
      badge: "Soon",
      badgeVariant: "muted",
      disabled: true,
    },
    {
      title: "Admin Panel",
      href: "/admin",
      icon: Shield,
      badge: "Admin",
      badgeVariant: "muted",
      disabled: true,
    },
  ],
};

export const footerNavGroup: NavGroupConfig = {
  groupLabel: "Account",
  items: [
    {
      title: "Profile",
      href: "/profile",
      icon: User,
    },
    {
      title: "Settings",
      href: "/settings",
      icon: Settings,
    },
  ],
};

export const allNavGroups: NavGroupConfig[] = [
  mainNavGroup,
  futureToolsNavGroup,
  futureWorkspaceNavGroup,
];

export interface PageMetadata {
  title: string;
  description: string;
  breadcrumb: { label: string; href?: string }[];
}

export function getPageMetadata(pathname: string): PageMetadata {
  // Normalize trailing slashes
  const cleanPath = pathname === "/" ? "/dashboard" : pathname.replace(/\/$/, "");

  if (cleanPath.startsWith("/dashboard")) {
    return {
      title: "Dashboard",
      description: "Overview of your AI video generation activities, stats, and quick actions.",
      breadcrumb: [
        { label: "Dashboard", href: "/dashboard" },
        { label: "Overview" },
      ],
    };
  }

  if (cleanPath.startsWith("/videos")) {
    return {
      title: "My Videos",
      description: "Manage, export, and preview your generated AI videos.",
      breadcrumb: [
        { label: "Dashboard", href: "/dashboard" },
        { label: "My Videos" },
      ],
    };
  }

  if (cleanPath.startsWith("/schedule")) {
    return {
      title: "Schedule Post",
      description: "Plan and automate social media publishing for your videos.",
      breadcrumb: [
        { label: "Dashboard", href: "/dashboard" },
        { label: "Schedule Post" },
      ],
    };
  }

  if (cleanPath.startsWith("/profile")) {
    return {
      title: "User Profile",
      description: "View and manage your account details and identity.",
      breadcrumb: [
        { label: "Dashboard", href: "/dashboard" },
        { label: "Profile" },
      ],
    };
  }

  if (cleanPath.startsWith("/settings")) {
    return {
      title: "Settings",
      description: "Configure system preferences, API keys, and notification options.",
      breadcrumb: [
        { label: "Dashboard", href: "/dashboard" },
        { label: "Settings" },
      ],
    };
  }

  // Fallback for custom or unknown sub-routes
  const pathSegment = cleanPath.split("/").pop() || "Dashboard";
  const formattedTitle = pathSegment.charAt(0).toUpperCase() + pathSegment.slice(1);

  return {
    title: formattedTitle,
    description: `Manage your ${formattedTitle.toLowerCase()} settings and workspace resources.`,
    breadcrumb: [
      { label: "Dashboard", href: "/dashboard" },
      { label: formattedTitle },
    ],
  };
}
