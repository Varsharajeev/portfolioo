"use client";

import { useState } from "react";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  function validate(values) {
    const next = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.email.trim()) {
      next.email = "Please enter your email.";
    } else if (!emailPattern.test(values.email)) {
      next.email = "Enter a valid email address.";
    }
    if (!values.message.trim()) {
      next.message = "Please enter a message.";
    } else if (values.message.trim().length < 10) {
      next.message = "Message should be at least 10 characters.";
    }
    return next;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setStatus(null);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div>
        <label
          htmlFor="name"
          className="block font-mono text-xs uppercase tracking-wider text-neutral-300 font-bold mb-2"
        >
          Your Name
        </label>
        <input
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full rounded-xl border border-white/15 bg-[#181822] px-5 py-3.5 text-sm text-white placeholder-neutral-500 outline-none transition-colors focus:border-[#E2FF00]"
          placeholder="e.g. Sarah Jenkins"
        />
        {errors.name && (
          <p className="mt-2 font-mono text-xs text-[#FF2E4D] font-bold">
            ⚠ {errors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="email"
          className="block font-mono text-xs uppercase tracking-wider text-neutral-300 font-bold mb-2"
        >
          Your Email Address
        </label>
        <input
          id="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          className="w-full rounded-xl border border-white/15 bg-[#181822] px-5 py-3.5 text-sm text-white placeholder-neutral-500 outline-none transition-colors focus:border-[#E2FF00]"
          placeholder="you@example.com"
        />
        {errors.email && (
          <p className="mt-2 font-mono text-xs text-[#FF2E4D] font-bold">
            ⚠ {errors.email}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="block font-mono text-xs uppercase tracking-wider text-neutral-300 font-bold mb-2"
        >
          Your Message
        </label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={5}
          className="w-full resize-none rounded-xl border border-white/15 bg-[#181822] px-5 py-3.5 text-sm text-white placeholder-neutral-500 outline-none transition-colors focus:border-[#E2FF00]"
          placeholder="Tell me about your project, role, or ideas..."
        />
        {errors.message && (
          <p className="mt-2 font-mono text-xs text-[#FF2E4D] font-bold">
            ⚠ {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-[#E2FF00] px-8 py-4 font-sans text-xs font-extrabold uppercase tracking-wider text-black hover:bg-white hover:scale-[1.02] transition-all shadow-lg shadow-[#E2FF00]/15"
      >
        Send Message ↗
      </button>

      {status === "success" && (
        <div className="rounded-2xl border border-[#00F59B]/30 bg-[#00F59B]/10 p-4 font-sans text-sm font-bold text-[#00F59B] text-center">
          ✓ Message sent successfully! I&apos;ll get back to you soon.
        </div>
      )}
    </form>
  );
}
