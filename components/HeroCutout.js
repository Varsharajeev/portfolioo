"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { profile, projects, skills } from "@/lib/data";

export default function HeroCutout() {
  const [copied, setCopied] = useState(false);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  const heroProjects = projects.slice(0, 3); // Community, EmoSense, Pet Adoption

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveProjectIndex((prev) => (prev + 1) % heroProjects.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroProjects.length]);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email || "varsharajeev34@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentProject = heroProjects[activeProjectIndex];

  return (
    <section className="relative min-h-[92vh] w-full overflow-hidden bg-[#0A0A0C] text-white flex flex-col justify-between pt-8 pb-14 px-5 sm:px-10 lg:px-16">
      
      {/* Background Kinetic Scrolling Marquee Strip */}
      <div className="pointer-events-none absolute top-[28%] left-0 w-full overflow-hidden select-none opacity-10">
        <div className="animate-marquee whitespace-nowrap font-sans font-black text-8xl sm:text-[11rem] uppercase tracking-tighter text-stroke-white">
          VARSHA RAJEEV · FULL STACK DEVELOPER · AI INNOVATOR · MCA &apos;27 · CHRIST UNIVERSITY · BANGALORE · &nbsp;
        </div>
      </div>

      {/* Dynamic Background Glow Spots */}
      <div className="pointer-events-none absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-radial from-[#2563EB]/25 via-[#E2FF00]/10 to-transparent blur-3xl opacity-50" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[550px] h-[550px] bg-radial from-[#00F59B]/20 via-transparent to-transparent blur-3xl opacity-40" />

      {/* Top Header Bar */}
      <div className="relative z-20 mx-auto w-full max-w-7xl flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#00F59B]/40 bg-[#00F59B]/10 px-4 py-1.5 backdrop-blur-md">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F59B] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00F59B]"></span>
          </span>
          <span className="font-mono text-xs font-bold tracking-wider uppercase text-[#00F59B]">
            {profile.status}
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono text-neutral-400">
          <span>BANGALORE, IN · MCA &apos;27 @ CHRIST</span>
          <button
            onClick={copyEmail}
            className="rounded-full border border-white/20 bg-white/5 px-3.5 py-1 text-white hover:border-[#E2FF00] hover:text-[#E2FF00] transition-colors"
          >
            {copied ? "✓ Copied!" : "📋 Copy Email"}
          </button>
        </div>
      </div>

      {/* Main Asymmetric Editorial Stage (No Photo — Typography & Interactive Bento Showcase) */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center py-8 lg:py-12">
        
        {/* Left Column: Huge Kinetic Typography & Recruiter Action CTAs */}
        <div className="flex flex-col items-start space-y-6">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#E2FF00]">
            <span className="h-2 w-2 rounded-full bg-[#E2FF00]" />
            <span>FULL STACK DEVELOPER &amp; AI ENTHUSIAST</span>
          </div>

          {/* Kinetic Display Name */}
          <h1 className="flex flex-col leading-[0.84] tracking-tight uppercase select-none">
            <span className="font-sans font-black text-6xl sm:text-8xl lg:text-[9.5rem] text-white drop-shadow-xl">
              VARSHA
            </span>
            <span className="font-display italic font-bold text-5xl sm:text-7xl lg:text-[8.5rem] text-[#E2FF00] drop-shadow-xl -mt-1 sm:-mt-2">
              RAJEEV
            </span>
          </h1>

          {/* Tagline / Bio Statement */}
          <p className="max-w-xl text-neutral-300 text-base sm:text-lg leading-relaxed font-medium">
            {profile.objective}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link
              href="#projects"
              className="rounded-full bg-[#E2FF00] text-black px-8 py-4 font-sans font-extrabold text-xs uppercase tracking-wider transition-all duration-200 hover:bg-white hover:scale-105 shadow-xl shadow-[#E2FF00]/20 flex items-center gap-2"
            >
              Explore Selected Work <span>↓</span>
            </Link>
            <Link
              href="/contact"
              className="rounded-full border-2 border-white/25 bg-white/5 backdrop-blur-md text-white px-8 py-4 font-sans font-extrabold text-xs uppercase tracking-wider transition-all duration-200 hover:border-white hover:bg-white/10 hover:scale-105 flex items-center gap-2"
            >
              Contact Me <span>→</span>
            </Link>
          </div>
        </div>

        {/* Right Column: High-Impact Editorial Bento Cards Showcase (Replaces Photo!) */}
        <div className="space-y-6">
          
          {/* Card 1: Interactive Live Feature Teaser */}
          <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-[#161622] via-[#121218] to-[#0A0A0C] p-6 sm:p-8 shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-[#E2FF00]/50">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 mb-4">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#E2FF00]">
                FEATURED WORK SHOWCASE
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[10px] text-neutral-300">
                0{activeProjectIndex + 1} / 0{heroProjects.length}
              </span>
            </div>

            {/* Dynamic Project Spotlight Content */}
            <div className="space-y-3 min-h-[160px] flex flex-col justify-between">
              <div>
                <span className="rounded-full bg-[#2563EB] px-3 py-1 font-mono text-[10px] font-bold uppercase text-white">
                  {currentProject.category}
                </span>
                <h3 className="mt-3 font-sans font-extrabold text-2xl text-white">
                  {currentProject.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-neutral-300 leading-relaxed line-clamp-2">
                  {currentProject.summary}
                </p>
              </div>

              <div className="pt-3 flex items-center justify-between border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {currentProject.tech.slice(0, 3).map((t) => (
                    <span key={t} className="rounded-md bg-white/5 border border-white/10 px-2 py-0.5 font-mono text-[10px] text-neutral-300">
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/projects/${currentProject.id}`}
                  className="inline-flex items-center gap-1 font-sans font-bold text-xs text-[#E2FF00] hover:underline"
                >
                  <span>Inspect</span>
                  <span>↗</span>
                </Link>
              </div>
            </div>

            {/* Project Indicator Dots */}
            <div className="flex items-center justify-center gap-2 mt-4 pt-3 border-t border-white/5">
              {heroProjects.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => setActiveProjectIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeProjectIndex ? "w-6 bg-[#E2FF00]" : "w-2 bg-white/20"
                  }`}
                  aria-label={`Show project ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Card 2: Quick Metrics & Technical Stack Bento Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/15 bg-[#121218] p-5 shadow-xl">
              <p className="font-sans font-black text-3xl sm:text-4xl text-[#00F59B]">
                {projects.length}
              </p>
              <p className="font-mono text-xs uppercase font-bold text-white mt-1">
                Projects Built
              </p>
              <p className="font-mono text-[10px] text-neutral-400 mt-0.5">
                Full Stack &amp; AI Tools
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-[#121218] p-5 shadow-xl">
              <p className="font-sans font-black text-3xl sm:text-4xl text-[#2563EB]">
                {skills.languages.length}
              </p>
              <p className="font-mono text-xs uppercase font-bold text-white mt-1">
                Languages
              </p>
              <p className="font-mono text-[10px] text-neutral-400 mt-0.5">
                Python, Java, JS, C
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Footer Ticker Bar */}
      <div className="relative z-20 mx-auto w-full max-w-7xl flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10 text-xs font-mono text-neutral-400">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#E2FF00]" />
          <span className="text-white font-bold">CHRIST (DEEMED TO BE UNIVERSITY), BANGALORE</span>
        </div>
        <span>VARSHA RAJEEV © {new Date().getFullYear()}</span>
      </div>
    </section>
  );
}
