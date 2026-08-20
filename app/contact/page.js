import ContactForm from "@/components/ContactForm";
import { contact } from "@/lib/data";

export const metadata = { title: "Contact — Varsha Rajeev" };

const links = [
  { label: "Email", value: contact.email, href: `mailto:${contact.email}`, tag: "PRIMARY MAIL" },
  { label: "LinkedIn", value: "linkedin.com/in/varsha-rajeev", href: contact.linkedin, tag: "NETWORKING" },
  { label: "GitHub", value: "github.com/varsharajeev", href: contact.github, tag: "SOURCE CODE" },
];

export default function Contact() {
  return (
    <div className="bg-[#0A0A0C] text-white min-h-screen py-16 sm:py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Page Header */}
        <div className="border-b border-white/10 pb-10 mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00F59B]/40 bg-[#00F59B]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#00F59B]">
            05 / DIRECT INQUIRIES
          </div>
          <h1 className="mt-6 font-sans font-black text-5xl sm:text-7xl lg:text-8xl uppercase tracking-tighter">
            LET&apos;S <span className="text-[#E2FF00]">TALK</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-300 max-w-2xl font-medium">
            Have a project, an open role, or an AI collaboration idea? Drop a message below or connect directly through social channels.
          </p>
        </div>

        {/* Contact Layout Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12">
          {/* Direct Channels Column */}
          <div className="space-y-6">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#00F59B]">
              DIRECT CHANNELS
            </h2>

            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.label !== "Email" ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-3xl border border-white/15 bg-[#121218] p-6 hover:border-[#E2FF00] hover:bg-[#161622] transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    {link.tag}
                  </span>
                  <span className="font-sans font-bold text-[#E2FF00] group-hover:translate-x-1 transition-transform">
                    ↗
                  </span>
                </div>
                <div className="mt-4">
                  <p className="font-sans text-xs uppercase font-semibold text-neutral-400">
                    {link.label}
                  </p>
                  <p className="font-sans font-black text-lg text-white group-hover:text-[#E2FF00] transition-colors">
                    {link.value}
                  </p>
                </div>
              </a>
            ))}

            <div className="rounded-3xl border border-white/15 bg-[#121218] p-6 flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                  CURRENT LOCATION
                </p>
                <p className="font-sans font-extrabold text-base text-white mt-1">
                  📍 {contact.location}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Form Card Column */}
          <div className="rounded-3xl border border-white/15 bg-[#121218] p-8 sm:p-10 shadow-2xl">
            <h2 className="font-sans font-black text-2xl uppercase text-white mb-6">
              SEND A DIRECT MESSAGE
            </h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
