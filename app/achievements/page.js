import { achievements } from "@/lib/data";

export const metadata = { title: "Achievements — Varsha Rajeev" };

function AchievementCategoryCard({ title, items, emptyText, accentColor }) {
  return (
    <div className="rounded-3xl border border-white/15 bg-[#121218] p-8 shadow-2xl flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
          <h2 className="font-sans font-black text-2xl uppercase text-white">
            {title}
          </h2>
          <span className={`h-3 w-3 rounded-full ${accentColor}`} />
        </div>

        {items.length === 0 ? (
          <p className="py-8 text-sm font-mono text-neutral-500 italic text-center">
            {emptyText}
          </p>
        ) : (
          <ul className="space-y-4">
            {items.map((item, i) => (
              <li
                key={i}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:border-white/20 hover:bg-white/10 transition-all"
              >
                <p className="font-sans font-extrabold text-base text-white">
                  {item.title}
                </p>
                <div className="mt-1 flex items-center justify-between font-mono text-xs text-neutral-400">
                  <span className="text-[#E2FF00] font-semibold">{item.issuer}</span>
                  {item.year && <span>{item.year}</span>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function Achievements() {
  return (
    <div className="bg-[#0A0A0C] text-white min-h-screen py-16 sm:py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Page Header */}
        <div className="border-b border-white/10 pb-10 mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF2E4D]/40 bg-[#FF2E4D]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FF2E4D]">
            04 / CERTIFICATIONS &amp; INTERNSHIPS
          </div>
          <h1 className="mt-6 font-sans font-black text-5xl sm:text-7xl lg:text-8xl uppercase tracking-tighter">
            HONORS &amp; <span className="text-[#FF2E4D]">CREDENTIALS</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-300 max-w-2xl font-medium">
            Professional certifications, virtual industry internships, and awards earned along the way.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <AchievementCategoryCard
            title="Certifications"
            items={achievements.certifications}
            emptyText="// No certifications listed"
            accentColor="bg-[#E2FF00]"
          />
          <AchievementCategoryCard
            title="Internships"
            items={achievements.internships}
            emptyText="// No internships listed"
            accentColor="bg-[#00F59B]"
          />
          <AchievementCategoryCard
            title="Awards"
            items={achievements.awards}
            emptyText="// No awards added yet"
            accentColor="bg-[#FF2E4D]"
          />
        </div>
      </div>
    </div>
  );
}
