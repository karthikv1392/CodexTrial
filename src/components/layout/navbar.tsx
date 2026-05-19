"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/learn", label: "Learn" },
  { href: "/arena", label: "Arena" },
  { href: "/patterns", label: "Patterns" },
  { href: "/gallery", label: "Gallery" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold text-zinc-900">
          <span className="text-indigo-600">&#9679;</span>
          <span>AI Agent Arena</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium sm:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "transition-colors hover:text-zinc-900",
                pathname.startsWith(link.href)
                  ? "text-zinc-900"
                  : "text-zinc-500"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 text-sm">
          <Link
            href="/profile"
            className="text-zinc-500 hover:text-zinc-900 transition-colors"
          >
            Profile
          </Link>
        </div>
      </div>
    </header>
  );
}
