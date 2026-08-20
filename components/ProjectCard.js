"use client";

import Link from "next/link";
import ProjectCardTilt from "@/components/ProjectCardTilt";

const categoryStyles = {
  Web: { bg: "bg-[#2563EB]", text: "text-white", border: "border-[#2563EB]" },
  AI: { bg: "bg-[#FF2E4D]", text: "text-white", border: "border-[#FF2E4D]" },
};

export default function ProjectCard({ project, isFeatured = false, index = 0 }) {
  const catStyle = categoryStyles[project.category] || {
    bg: "bg-[#00F59B]",
    text: "text-black",
    border: "border-[#00F59B]",
  };

  return (
    <ProjectCardTilt className="h-full">
      <div
        className={`group relative flex h-full flex-col justify-between rounded-2xl border p-6 sm:p-8 transition-all duration-300 ${
          isFeatured
            ? "border-[#E2FF00]/40 bg-gradient-to-br from-[#16161E] via-[#101016] to-[#0A0A0E] shadow-2xl shadow-[#E2FF00]/5"
            : "border-white/10 bg-[#121218] hover:border-white/25 hover:bg-[#161620]"
        }`}
      >
        {/* Top Header: Category Badge & Project Index Number */}
        <div>
          <div className="flex items-center justify-between gap-4">
            <span
              className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${catStyle.bg} ${catStyle.text}`}
            >
              {project.category}
            </span>
            <span className="font-mono text-xs font-bold text-neutral-500 group-hover:text-[#E2FF00] transition-colors">
              0{index + 1}
            </span>
          </div>

          {/* Project Title */}
          <h3
            className={`mt-5 font-sans font-extrabold tracking-tight text-white group-hover:text-[#E2FF00] transition-colors ${
              isFeatured ? "text-2xl sm:text-4xl" : "text-xl sm:text-2xl"
            }`}
          >
            {project.title}
          </h3>

          {/* Summary / Description */}
          <p
            className={`mt-3 leading-relaxed text-neutral-300 ${
              isFeatured ? "text-base sm:text-lg max-w-xl" : "text-sm"
            }`}
          >
            {isFeatured ? project.description : project.summary}
          </p>
        </div>

        {/* Bottom Section: Tech Stack Badges & Links */}
        <div className="mt-8 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {project.tech.slice(0, isFeatured ? 6 : 4).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-neutral-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="rounded-full bg-white/10 p-2 text-white hover:bg-[#E2FF00] hover:text-black transition-colors"
                title="View GitHub Repository"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>
            )}

            <Link
              href={`/projects/${project.id}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-white text-black font-bold text-xs px-4 py-2 hover:bg-[#E2FF00] transition-colors"
            >
              <span>Explore</span>
              <span className="text-sm">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </ProjectCardTilt>
  );
}
