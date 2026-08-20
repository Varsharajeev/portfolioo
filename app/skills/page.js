import { skills } from "@/lib/data";

export const metadata = { title: "Skills — Varsha Rajeev" };

export default function Skills() {
  return (
    <div className="bg-[#0A0A0C] text-white min-h-screen py-16 sm:py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Page Header */}
        <div className="border-b border-white/10 pb-10 mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00F59B]/40 bg-[#00F59B]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#00F59B]">
            03 / TECHNICAL PROFICIENCY
          </div>
          <h1 className="mt-6 font-sans font-black text-5xl sm:text-7xl lg:text-8xl uppercase tracking-tighter">
            SKILLS &amp; <span className="text-[#00F59B]">TOOLS</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-300 max-w-2xl font-medium">
            Languages, frameworks, machine learning models, and database systems engineered to solve real-world problems.
          </p>
        </div>

        {/* Skills Bento Cards Stage */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Programming Languages Block */}
          <div className="rounded-3xl border border-white/15 bg-[#121218] p-8 sm:p-10 shadow-2xl hover:border-[#E2FF00]/50 transition-colors">
            <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-8">
              <div>
                <span className="font-mono text-xs text-[#E2FF00] font-bold">CATEGORY 01</span>
                <h2 className="font-sans font-black text-3xl uppercase text-white mt-1">
                  LANGUAGES
                </h2>
              </div>
              <span className="rounded-full bg-[#E2FF00] text-black px-4 py-1.5 text-xs font-bold">
                {skills.languages.length} Languages
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {skills.languages.map((lang) => (
                <div
                  key={lang}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 flex items-center gap-3 hover:border-[#E2FF00] hover:bg-white/10 transition-all"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E2FF00]" />
                  <span className="font-sans font-bold text-base text-white">
                    {lang}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Full Stack & AI Frameworks Block */}
          <div className="rounded-3xl border border-white/15 bg-[#121218] p-8 sm:p-10 shadow-2xl hover:border-[#00F59B]/50 transition-colors">
            <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-8">
              <div>
                <span className="font-mono text-xs text-[#00F59B] font-bold">CATEGORY 02</span>
                <h2 className="font-sans font-black text-3xl uppercase text-white mt-1">
                  FULL-STACK &amp; AI
                </h2>
              </div>
              <span className="rounded-full bg-[#00F59B] text-black px-4 py-1.5 text-xs font-bold">
                {skills.fullStack.length} Technologies
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              {skills.fullStack.map((tool) => (
                <span
                  key={tool}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 font-sans font-bold text-sm text-neutral-200 hover:border-[#00F59B] hover:bg-white/10 hover:text-white transition-all cursor-default"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
