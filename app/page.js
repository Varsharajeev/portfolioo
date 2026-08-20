import Link from "next/link";
import HeroCutout from "@/components/HeroCutout";
import Terminal from "@/components/Terminal";
import ProjectCard from "@/components/ProjectCard";
import { profile, projects, skills } from "@/lib/data";

export default function Home() {
  const featuredProjects = projects;

  return (
    <div className="bg-[#0A0A0C] text-white overflow-hidden">
      {/* 1. Hero Section: Kinetic Cutout & Parallax Stage */}
      <HeroCutout />

      {/* 2. High-Voltage Color-Block Section: Stats & Terminal */}
      <section className="w-full bg-[#E2FF00] text-black py-20 px-5 sm:px-8 border-y-2 border-black">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <p className="font-mono text-xs font-bold tracking-widest uppercase text-black/70">
                01 / SYSTEM METRICS
              </p>
              <h2 className="font-sans font-black text-4xl sm:text-6xl tracking-tight uppercase mt-1">
                BUILDER AT A GLANCE
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base font-semibold text-black/80">
              Merging software engineering fundamentals with modern AI/ML workflows to create scalable web solutions.
            </p>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {[
              { label: "Projects Built", value: projects.length, tag: "Full Stack & AI" },
              { label: "Core Languages", value: skills.languages.length, tag: "Python, Java, JS, C" },
              { label: "Tools & Frameworks", value: skills.fullStack.length, tag: "React, Next, Node, ML" },
              { label: "Current Degree", value: "MCA '27", tag: "CHRIST University" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border-2 border-black bg-white p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all"
              >
                <p className="font-sans font-black text-4xl sm:text-5xl text-black">
                  {stat.value}
                </p>
                <p className="font-sans font-bold text-xs uppercase tracking-wider text-black mt-2">
                  {stat.label}
                </p>
                <p className="font-mono text-[10px] text-neutral-600 mt-1">
                  {stat.tag}
                </p>
              </div>
            ))}
          </div>

          {/* Embedded Terminal Component */}
          <div className="mt-8">
            <Terminal />
          </div>
        </div>
      </section>

      {/* 3. Selected Work Section: Asymmetric Bento Grid */}
      <section id="projects" className="w-full bg-[#0A0A0C] text-white py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4 border-b border-white/10 pb-8">
            <div>
              <p className="font-mono text-xs font-bold tracking-widest uppercase text-[#E2FF00]">
                02 / SELECTED WORK
              </p>
              <h2 className="font-sans font-black text-4xl sm:text-6xl tracking-tight uppercase mt-1">
                FEATURED PROJECTS
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 font-sans text-xs font-bold uppercase tracking-wider text-white hover:border-[#E2FF00] hover:bg-[#E2FF00] hover:text-black transition-all"
            >
              <span>View All Projects</span>
              <span>→</span>
            </Link>
          </div>

          {/* Asymmetric Bento Grid Stage */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]">
            {featuredProjects.map((project, i) => {
              const isFeatured = i === 0;
              return (
                <div
                  key={project.id}
                  className={isFeatured ? "md:col-span-2 md:row-span-2" : "col-span-1"}
                >
                  <ProjectCard project={project} isFeatured={isFeatured} index={i} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Technical Capabilities Section: Stark Light Color-Block */}
      <section className="w-full bg-[#F6F5F0] text-black py-24 px-5 sm:px-8 border-t-2 border-black">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div>
              <p className="font-mono text-xs font-bold tracking-widest uppercase text-neutral-600">
                03 / STACK &amp; TOOLS
              </p>
              <h2 className="font-sans font-black text-4xl sm:text-6xl tracking-tight uppercase mt-1">
                TECHNICAL SKILLS
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base font-medium text-neutral-700">
              Languages, full-stack frameworks, machine learning libraries, and database tools used to build end-to-end applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Languages Block */}
            <div className="rounded-2xl border-2 border-black bg-white p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-center justify-between border-b-2 border-black pb-4 mb-6">
                <h3 className="font-sans font-black text-2xl uppercase">Languages</h3>
                <span className="rounded-full bg-black text-white px-3 py-1 text-xs font-bold">
                  {skills.languages.length} Stack
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                {skills.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-xl border-2 border-black bg-[#E2FF00] px-4 py-2 font-sans font-bold text-sm text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Frameworks & Tools Block */}
            <div className="rounded-2xl border-2 border-black bg-white p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-center justify-between border-b-2 border-black pb-4 mb-6">
                <h3 className="font-sans font-black text-2xl uppercase">Full-Stack &amp; AI</h3>
                <span className="rounded-full bg-black text-white px-3 py-1 text-xs font-bold">
                  {skills.fullStack.length} Tools
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {skills.fullStack.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-xl border-2 border-black bg-[#00F59B] px-3.5 py-2 font-sans font-bold text-xs text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Call-to-Action High-Voltage Banner */}
      <section className="w-full bg-[#2563EB] text-white py-20 px-5 sm:px-8 border-t-2 border-black">
        <div className="mx-auto max-w-5xl text-center space-y-6">
          <p className="font-mono text-xs font-bold tracking-widest uppercase text-[#E2FF00]">
            04 / OPEN TO OPPORTUNITIES
          </p>
          <h2 className="font-sans font-black text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tighter leading-none">
            LET&apos;S BUILD SOMETHING EXTRAORDINARY
          </h2>
          <p className="max-w-xl mx-auto text-base sm:text-lg text-blue-100 font-medium leading-relaxed">
            Whether you have a full-stack role, an AI project, or want to collaborate, feel free to reach out directly.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-[#E2FF00] text-black px-10 py-4 font-sans font-extrabold text-sm uppercase tracking-wider hover:bg-white hover:scale-105 transition-all shadow-xl shadow-black/20"
            >
              Get In Touch ↗
            </Link>
            <a
              href={`mailto:${profile.email || "varsharajeev34@gmail.com"}`}
              className="rounded-full border-2 border-white bg-white/10 text-white px-10 py-4 font-sans font-extrabold text-sm uppercase tracking-wider hover:bg-white hover:text-black hover:scale-105 transition-all"
            >
              Send Email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
