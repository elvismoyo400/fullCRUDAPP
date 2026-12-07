"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  GraduationCap,
  LayoutDashboard,
  Menu,
  UserPlus,
  Users,
  X,
} from "lucide-react";

const links = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/students", label: "Students", icon: Users },
  { href: "/students/new", label: "Add Student", icon: UserPlus },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  function renderLinks() {
    return links.map(({ href, label, icon: Icon }) => {
      const active =
        href === "/"
          ? pathname === "/"
          : href === "/students"
            ? pathname === "/students" ||
              (/^\/students\/[^/]+$/.test(pathname) && pathname !== "/students/new")
            : pathname === href;

      return (
        <Link
          key={href}
          href={href}
          onClick={() => setMenuOpen(false)}
          aria-current={active ? "page" : undefined}
          className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
            active
              ? "bg-blue-600 text-white"
              : "text-slate-200 hover:bg-slate-800 hover:text-white"
          }`}
        >
          <Icon className="h-4 w-4" />
          {label}
        </Link>
      );
    });
  }

  return (
    <>
      <header className="flex items-center justify-between bg-slate-950 px-4 py-3 text-white md:hidden">
        <Link href="/" className="flex min-w-0 items-center gap-2 font-semibold">
          <GraduationCap className="h-7 w-7 shrink-0" />
          <span className="truncate">Student Portal</span>
        </Link>
        <button
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="ml-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-white"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      <div
        id="mobile-primary-navigation"
        className={menuOpen ? "fixed inset-0 z-50 md:hidden" : "hidden"}
        role="dialog"
        aria-modal="true"
        aria-label="Primary navigation"
      >
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
          className="absolute inset-0 bg-slate-950/60"
        />
        <aside className="absolute inset-y-0 right-0 flex w-72 max-w-[85vw] flex-col bg-slate-950 p-5 text-white shadow-2xl">
          <div className="mb-8 flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2 font-semibold">
              <GraduationCap className="h-7 w-7 shrink-0" />
              <span className="truncate">Gwaai Valley School</span>
            </div>
            <button
              type="button"
              aria-label="Close navigation"
              onClick={() => setMenuOpen(false)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-1">{renderLinks()}</nav>
        </aside>
      </div>

      <aside className="hidden shrink-0 bg-slate-950 p-4 text-white md:sticky md:top-0 md:flex md:h-screen md:w-56 md:flex-col">
        <div className="mb-8 mt-2 flex flex-col items-center gap-2 text-center">
          <GraduationCap className="h-9 w-9" />
          <span className="text-sm font-semibold">Gwaai Valley School</span>
        </div>
        <nav className="flex flex-1 flex-col gap-1">{renderLinks()}</nav>
      </aside>
    </>
  );
}
