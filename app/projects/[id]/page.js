import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";

export async function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export default async function ProjectDetail({ params }) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) notFound();

  return (
    <div className="bg-[#0A0A0C] text-white min-h-screen py-16 sm:py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Navigation Link */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#E2FF00] hover:underline"
        >
          <span>←</span>
          <span>Back to all projects</span>
        </Link>

        {/* Header Block */}
        <div className="mt-8 border-b border-white/10 pb-10">
          <span className="inline-block rounded-full bg-[#2563EB] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
            {project.category}
          </span>
          <h1 className="mt-6 font-sans font-black text-4xl sm:text-6xl uppercase tracking-tighter">
            {project.title}
          </h1>
          <p className="mt-4 text-lg text-neutral-300 font-medium leading-relaxed">
            {project.summary}
          </p>
        </div>

        {/* Deep Dive Description Card */}
        <div className="mt-12 rounded-3xl border border-white/10 bg-[#121218] p-8 sm:p-10 space-y-6 shadow-2xl">
          <h2 className="font-sans font-extrabold text-xl uppercase text-[#E2FF00]">
            PROJECT OVERVIEW
          </h2>
          <p className="text-base sm:text-lg text-neutral-200 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Tech Stack Pills Block */}
        <div className="mt-12 rounded-3xl border border-white/10 bg-[#121218] p-8">
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-neutral-400 mb-4">
            TECHNOLOGIES &amp; TOOLS USED
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 font-sans text-xs font-bold text-white"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        {(project.link || project.github) && (
          <div className="mt-12 flex flex-wrap gap-4 pt-4">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#E2FF00] px-8 py-3.5 text-xs font-extrabold uppercase tracking-wider text-black hover:bg-white hover:scale-105 transition-all shadow-lg shadow-[#E2FF00]/20"
              >
                Live Demo ↗
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-white/30 bg-white/5 backdrop-blur-md px-8 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white hover:border-white hover:bg-white/10 hover:scale-105 transition-all"
              >
                View Source on GitHub ↗
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
