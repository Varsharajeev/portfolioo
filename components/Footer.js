"use client";

import { profile, contact } from "@/lib/data";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/10 bg-[#0A0A0C] text-white relative overflow-hidden">
      {/* Decorative Oversized Watermark */}
      <div className="pointer-events-none select-none py-6 text-center overflow-hidden border-b border-white/5">
        <span className="font-sans font-black text-6xl sm:text-8xl md:text-9xl uppercase tracking-tighter text-stroke-white opacity-15 whitespace-nowrap block">
          VARSHA RAJEEV · {new Date().getFullYear()}
        </span>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          {/* Brand & Copyright */}
          <div>
            <p className="font-sans font-extrabold text-xl tracking-tight">
              VARSHA<span className="text-[#E2FF00]">.</span>
            </p>
            <p className="mt-1 text-xs text-neutral-400 font-medium">
              © {new Date().getFullYear()} Varsha Rajeev. Engineered with Next.js &amp; Tailwind CSS.
            </p>
          </div>

          {/* Availability Status Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00F59B]/30 bg-[#00F59B]/10 px-4 py-1.5 text-xs font-semibold text-[#00F59B]">
            <span className="h-2 w-2 rounded-full bg-[#00F59B] animate-pulse" />
            <span>{profile.status}</span>
          </div>

          {/* Social Links & Back-to-top */}
          <div className="flex items-center gap-6 text-xs font-semibold uppercase tracking-widest text-neutral-300">
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E2FF00] transition-colors"
            >
              GitHub
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E2FF00] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="hover:text-[#E2FF00] transition-colors"
            >
              Email
            </a>

            <button
              onClick={scrollToTop}
              className="ml-2 rounded-full border border-white/20 p-2.5 hover:border-[#E2FF00] hover:bg-[#E2FF00] hover:text-black transition-all"
              aria-label="Back to top"
              title="Back to top"
            >
              ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
