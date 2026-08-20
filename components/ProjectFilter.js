"use client";

import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";

export default function ProjectFilter({ projects }) {
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const filtered =
    category === "All" ? projects : projects.filter((p) => p.category === category);

  return (
    <div className="space-y-10">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-xs uppercase font-bold tracking-widest text-neutral-400 mr-2">
          Filter Work —
        </span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
              category === cat
                ? "bg-[#E2FF00] text-black shadow-lg shadow-[#E2FF00]/20 scale-105"
                : "border border-white/20 bg-white/5 text-neutral-300 hover:border-white hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]">
        {filtered.map((project, i) => {
          const isFeatured = i === 0 && category === "All";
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

      {filtered.length === 0 && (
        <div className="py-20 text-center rounded-2xl border border-white/10 bg-[#121218]">
          <p className="font-display italic text-xl text-neutral-400">
            No projects filed under this category yet.
          </p>
        </div>
      )}
    </div>
  );
}
