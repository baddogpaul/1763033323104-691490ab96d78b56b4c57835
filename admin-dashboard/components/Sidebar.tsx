"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Image,
  Users,
  Settings,
  CreditCard,
  Calendar,
  BarChart,
} from "lucide-react";

interface SidebarProps {
  schoolId: string;
}

export default function Sidebar({ schoolId }: SidebarProps) {
  const pathname = usePathname();

  const navItems = [
    {
      href: `/dashboard/${schoolId}`,
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      href: `/dashboard/${schoolId}/pages`,
      label: "Pages",
      icon: FileText,
    },
    {
      href: `/dashboard/${schoolId}/media`,
      label: "Media",
      icon: Image,
    },
    {
      href: `/dashboard/${schoolId}/users`,
      label: "Users",
      icon: Users,
    },
    {
      href: `/dashboard/${schoolId}/analytics`,
      label: "Analytics",
      icon: BarChart,
    },
    {
      href: `/dashboard/${schoolId}/events`,
      label: "Events",
      icon: Calendar,
    },
    {
      href: `/dashboard/${schoolId}/billing`,
      label: "Billing",
      icon: CreditCard,
    },
    {
      href: `/dashboard/${schoolId}/settings`,
      label: "Settings",
      icon: Settings,
    },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-border">
      <div className="p-6">
        <h2 className="text-xl font-bold text-foreground">School CMS</h2>
      </div>
      <nav className="px-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "bg-primary text-white"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
