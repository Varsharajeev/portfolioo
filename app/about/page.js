import Image from "next/image";
import { profile, education } from "@/lib/data";

export const metadata = { title: "About — Varsha Rajeev" };

export default function About() {
  return (
    <div className="bg-[#0A0A0C] text-white min-h-screen py-16 sm:py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Page Header */}
        <div className="border-b border-white/10 pb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E2FF00]/40 bg-[#E2FF00]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#E2FF00]">
            01 / BIOGRAPHY &amp; EDUCATION
          </div>
          <h1 className="mt-6 font-sans font-black text-5xl sm:text-7xl lg:text-8xl uppercase tracking-tighter">
            ABOUT <span className="text-[#E2FF00]">VARSHA</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-300 max-w-2xl font-medium">
            {profile.role} · Based in {profile.location}
          </p>
        </div>

        {/* Bio Section with Floating Cutout */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 items-center">
          {/* Photo Stage */}
          <div className="flex flex-col items-center justify-center p-8 rounded-3xl border border-white/10 bg-[#121218] relative overflow-hidden">
            <div className="absolute inset-0 bg-radial from-[#2563EB]/20 via-transparent to-transparent opacity-50 blur-2xl" />
            <div className="relative z-10 w-56 sm:w-64 aspect-[3/4]">
              <Image
                src="/images/varsha-cutout.png"
                alt="Varsha Rajeev"
                fill
                sizes="256px"
                className="object-contain filter drop-shadow-[0_20px_25px_rgba(0,0,0,0.8)]"
                priority
              />
            </div>
            <div className="ground-shadow w-48 h-6 -mt-3 rounded-full opacity-80" />
            <span className="mt-4 font-mono text-xs text-neutral-400 font-semibold tracking-wider">
              VARSHA RAJEEV · BANGALORE
            </span>
          </div>

          {/* Bio Text Card */}
          <div className="rounded-3xl border border-white/10 bg-[#121218] p-8 sm:p-10 space-y-6 shadow-2xl">
            <div className="inline-block rounded-full bg-[#2563EB] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
              BUILDER PHILOSOPHY
            </div>
            <p className="text-base sm:text-lg text-neutral-200 leading-relaxed font-normal">
              {profile.bio}
            </p>
            <div className="pt-4 border-t border-white/10 flex flex-wrap gap-4 text-xs font-mono text-neutral-400">
              <span>LOCATION: {profile.location}</span>
              <span>·</span>
              <span>STATUS: {profile.status}</span>
            </div>
          </div>
        </div>

        {/* Education Timeline Section */}
        <div className="mt-24">
          <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-12">
            <div>
              <p className="font-mono text-xs font-bold tracking-widest uppercase text-[#00F59B]">
                ACADEMIC JOURNEY
              </p>
              <h2 className="font-sans font-black text-3xl sm:text-5xl uppercase tracking-tight mt-1">
                EDUCATION LOG
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {education.map((item, i) => (
              <div
                key={item.id}
                className="group relative rounded-3xl border border-white/10 bg-[#121218] p-8 transition-all duration-300 hover:border-[#00F59B]/50 hover:bg-[#161622]"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full bg-[#00F59B] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-black">
                    {item.period}
                  </span>
                  <span className="font-mono text-xs text-neutral-500 font-bold">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="mt-6 font-sans font-black text-2xl text-white group-hover:text-[#00F59B] transition-colors">
                  {item.degree}
                </h3>
                <p className="mt-2 font-mono text-xs text-[#E2FF00] font-semibold">
                  {item.institution}
                </p>
                <p className="mt-4 text-sm text-neutral-300 leading-relaxed">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
