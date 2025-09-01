"use client";
import Link from "next/link";
import { Book, Calendar, FileText, LogOut, LayoutDashboard } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

const navLinks = [
  { href: "/dashboard", icon: <LayoutDashboard />, label: "Dashboard" },
  { href: "/dashboard/books", icon: <Book />, label: "Books" },
  { href: "/dashboard/planner", icon: <Calendar />, label: "Planner" },
  { href: "/dashboard/planner-2", icon: <FileText />, label: "Planner 2" }
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`transition-all bg-white shadow h-screen flex flex-col ${collapsed ? "w-16" : "w-56"}`}>
      <div className="flex items-center justify-between p-4">
        {!collapsed && <span className="font-bold text-lg">LL Lore</span>}
        <Button variant="ghost" size="icon" onClick={() => setCollapsed(!collapsed)}>
          <span className="sr-only">Toggle Sidebar</span>
          <svg width="24" height="24" fill="none"><path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="2" /></svg>
        </Button>
      </div>
      <nav className="flex-1 flex flex-col gap-1">
        {navLinks.map(({ href, icon, label }) => (
          <Link href={href} key={href} className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 rounded">
            <span>{icon}</span>
            {!collapsed && <span>{label}</span>}
          </Link>
        ))}
      </nav>
      <div className="p-4 mt-auto">
        <Link href="/">
          <Button variant="outline" className="w-full flex gap-2 items-center">
            <LogOut size={18} /> {!collapsed && "Logout"}
          </Button>
        </Link>
      </div>
    </aside>
  );
}