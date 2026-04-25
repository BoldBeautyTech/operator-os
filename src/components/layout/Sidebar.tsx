"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FolderOpen,
  Home,
  LayoutGrid,
  Settings,
  Target,
  Video,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "This Week", href: "/this-week", icon: Calendar },
  { label: "Flow Library", href: "/flows", icon: LayoutGrid },
  { label: "Mentors", href: "/mentors", icon: Bot },
  { label: "Asset Library", href: "/assets", icon: FolderOpen },
  { label: "Pipeline", href: "/pipeline", icon: Target },
  { label: "Live Room", href: "/live", icon: Video },
  { label: "Progress", href: "/progress", icon: CheckCircle2 },
  { label: "Settings", href: "/settings", icon: Settings },
];

const externalLinks = [
  { label: "Open Circle Community", href: "#" },
  { label: "Book Coach Call", href: "#" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-[260px] flex-col border-r border-white/10 bg-[#141417] px-4 py-5">
      <div className="flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-[#0A0A0B] text-sm font-semibold">
          OS
        </div>
        <div>
          <p className="text-sm font-semibold text-white">
            {BRAND.productName}
          </p>
          <p className="text-xs text-neutral-400">by {BRAND.parentBrand}</p>
        </div>
      </div>

      <div className="mt-6 rounded-md border border-white/10 bg-[#0A0A0B] p-3">
        <p className="text-sm font-medium text-white">Founder Name</p>
        <Badge variant="secondary" className="mt-2 bg-white/10 text-neutral-200">
          Founders Cohort I
        </Badge>
      </div>

      <div className="my-5 h-px bg-white/10" />

      <nav className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(pathname, item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium text-neutral-400 transition-colors hover:bg-white/10 hover:text-white",
                active && "bg-white/10 text-white",
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-5 h-px bg-white/10" />

      <div className="mt-5 space-y-1">
        {externalLinks.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>{item.label}</span>
          </a>
        ))}
      </div>
    </aside>
  );
}
