"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/achievements", label: "Achievements" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0A0A0C]/85 backdrop-blur-md text-white transition-all">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="font-sans text-2xl font-black tracking-tighter uppercase text-white hover:opacity-90 transition-opacity"
          onClick={() => setOpen(false)}
        >
          VARSHA<span className="text-[#E2FF00]">.</span>
        </Link>

        {/* Desktop Navigation Links */}
        <ul className="hidden items-center gap-8 font-sans text-xs font-semibold uppercase tracking-widest md:flex">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  className={`transition-colors duration-200 py-1 ${
                    isActive
                      ? "text-[#E2FF00]"
                      : "text-neutral-300 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
                {isActive && (
                  <span className="absolute -bottom-1 left-0 h-[2px] w-full bg-[#E2FF00] rounded-full" />
                )}
              </li>
            );
          })}
        </ul>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/contact"
            className="rounded-full bg-[#E2FF00] px-5 py-2 text-xs font-bold uppercase tracking-wider text-black transition-all duration-200 hover:bg-white hover:scale-105 shadow-md shadow-[#E2FF00]/10"
          >
            Say Hi ↗
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="flex flex-col gap-1.5 p-2 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-0.5 w-6 bg-white transition-transform ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-[#E2FF00] transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-white transition-transform ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-white/10 bg-[#121218] px-6 py-6 md:hidden">
          <ul className="flex flex-col gap-4 font-sans text-sm font-semibold uppercase tracking-widest">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block py-2 ${
                      isActive ? "text-[#E2FF00]" : "text-neutral-300 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="inline-block rounded-full bg-[#E2FF00] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-black"
              >
                Say Hi ↗
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
