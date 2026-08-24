"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Search, Bell, Menu, X } from "lucide-react";
import { cn } from "lib/utils";
import Button from "../ui/Button";

const links = [
  { href: "/", label: "Home" },
  { href: "/matches", label: "Matches" },
  { href: "/series", label: "Series" },
  { href: "/teams", label: "Teams" },
  { href: "/news", label: "News" },
  { href: "/stats", label: "Stats" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-monolith-border bg-monolith-cream/90 backdrop-blur-md">
      <div className="container-site flex h-[76px] items-center justify-between">
        <Link href="/" className="flex flex-shrink-0 items-center" aria-label="Monolith Cricket Live home">
          <Image
            src="/logo-h-Photoroom.png"
            alt="Monolith Cricket Live"
            width={220}
            height={48}
            priority
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {links.map((l) => {
            const isActive = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative pb-1 text-sm font-semibold transition-colors",
                  isActive
                    ? "text-monolith-green"
                    : "text-monolith-muted hover:text-monolith-text"
                )}
              >
                {l.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-monolith-green" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            className="hidden h-9 w-9 items-center justify-center rounded-full text-monolith-muted hover:bg-monolith-surface-soft sm:flex"
            aria-label="Search"
          >
            <Search size={18} />
          </button>

          <button
            className="hidden h-9 w-9 items-center justify-center rounded-full text-monolith-muted hover:bg-monolith-surface-soft sm:flex"
            aria-label="Notifications"
          >
            <Bell size={18} />
          </button>

          <Button as="button" className="hidden py-2.5 sm:inline-flex">
            Sign In
          </Button>

          <button
            className="flex h-9 w-9 items-center justify-center rounded-full text-monolith-text lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-monolith-border bg-white px-6 py-4 lg:hidden" aria-label="Mobile">
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block rounded-md px-2 py-2.5 text-sm font-semibold text-monolith-text hover:bg-monolith-surface-soft"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}