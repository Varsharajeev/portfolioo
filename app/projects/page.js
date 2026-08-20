import ProjectFilter from "@/components/ProjectFilter";
import { projects } from "@/lib/data";

export const metadata = { title: "Projects — Varsha Rajeev" };

export default function Projects() {
  return (
    <div className="bg-[#0A0A0C] text-white min-h-screen py-16 sm:py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Page Header */}
        <div className="border-b border-white/10 pb-10 mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/40 bg-[#2563EB]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
            02 / PORTFOLIO &amp; WORK
          </div>
          <h1 className="mt-6 font-sans font-black text-5xl sm:text-7xl lg:text-8xl uppercase tracking-tighter">
            SELECTED <span className="text-[#E2FF00]">PROJECTS</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-300 max-w-2xl font-medium">
            Full-stack web applications and AI-driven models built with modern tools, clean architecture, and user-centered design.
          </p>
        </div>

        {/* Project Filter and Bento Grid Stage */}
        <ProjectFilter projects={projects} />
      </div>
    </div>
  );
}
