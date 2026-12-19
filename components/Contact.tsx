"use client";

import emailjs from "@emailjs/browser";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CircleAlert, CircleCheck, Download, Linkedin, Mail } from "lucide-react";
import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/story";

// EmailJS public identifiers are safe to ship to the browser. Override them with
// NEXT_PUBLIC_EMAILJS_* in `.env.local` / Vercel if you rotate them.
const EMAILJS = {
  service: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "service_cyw18x4",
  template: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "template_mkjbt4r",
  key: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "XE70Bku_mFTQgjj_I",
};

type Status = "idle" | "loading" | "success" | "invalid" | "error";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const empty = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<Status>("idle");

  const update =
    (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !emailPattern.test(form.email.trim()) || !form.message.trim()) {
      setStatus("invalid");
      return;
    }
    setStatus("loading");
    try {
      await emailjs.send(
        EMAILJS.service,
        EMAILJS.template,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          subject: form.subject.trim() || "Contact form submission",
          message: form.message.trim(),
        },
        EMAILJS.key
      );
      setStatus("success");
      setForm(empty);
    } catch (err) {
      console.warn("Contact form could not send:", err);
      setStatus("error");
    }
  };

  const links = [
    { href: `mailto:${profile.email}`, icon: Mail, label: "Email", value: profile.email, ext: false },
    { href: profile.linkedin, icon: Linkedin, label: "LinkedIn", value: profile.linkedinHandle, ext: true },
    { href: profile.resume, icon: Download, label: "Résumé", value: "PDF on Google Drive", ext: true },
  ];

  const messages: Partial<Record<Status, { tone: "pos" | "neg"; text: React.ReactNode }>> = {
    success: { tone: "pos", text: "Message sent. I'll reply by email." },
    invalid: { tone: "neg", text: "Add your name, a valid email and a message." },
    error: {
      tone: "neg",
      text: (
        <>
          The message didn&apos;t go through. Email me at{" "}
          <a className="link" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </>
      ),
    },
  };
  const msg = messages[status];

  return (
    <section id="contact" className="section-y border-t border-line">
      <div className="container-x">
        <SectionHeading
          label="Contact"
          title="Get in touch"
          intro="Open to revenue and commercial data analyst, BI analyst and revenue operations roles. Based in San Jose and open to relocation."
        />

        <Reveal className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
          <form onSubmit={submit} noValidate className="card p-5 md:p-6" aria-describedby="form-status">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="text-sm font-medium">
                  Name
                </label>
                <input
                  id="c-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={update("name")}
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="c-email" className="text-sm font-medium">
                  Email
                </label>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@company.com"
                  className="field"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="c-subject" className="text-sm font-medium">
                Subject <span className="font-normal text-ink-muted">(optional)</span>
              </label>
              <input
                id="c-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={update("subject")}
                className="field"
              />
            </div>

            <div className="mt-4">
              <label htmlFor="c-message" className="text-sm font-medium">
                Message
              </label>
              <textarea
                id="c-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={update("message")}
                placeholder="The role, team or question"
                className="field resize-y"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === "loading"}
                className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? "Sending…" : "Send message"}
              </button>

              <div id="form-status" role="status" aria-live="polite" className="min-w-0 flex-1">
                <AnimatePresence mode="wait">
                  {msg && (
                    <motion.p
                      key={status}
                      data-status={status}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className={`flex items-start gap-2 text-sm ${msg.tone === "pos" ? "text-pos" : "text-neg"}`}
                    >
                      {msg.tone === "pos" ? (
                        <CircleCheck className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden />
                      ) : (
                        <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden />
                      )}
                      <span>{msg.text}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </form>

          <div>
            <h3 className="text-base font-medium">Direct</h3>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.ext ? "_blank" : undefined}
                    rel={l.ext ? "noopener noreferrer" : undefined}
                    className="group flex min-h-14 items-center gap-3 py-2 transition-colors duration-150 hover:text-accent-deep"
                  >
                    <l.icon className="h-[18px] w-[18px] shrink-0 text-ink-muted" strokeWidth={1.5} aria-hidden />
                    <span className="w-20 shrink-0 text-sm text-ink-body">{l.label}</span>
                    <span className="min-w-0 flex-1 break-words text-[15px]">{l.value}</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-ink-muted transition-colors duration-150 group-hover:text-accent-deep"
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <footer className="mt-16 flex flex-wrap justify-between gap-2 border-t border-line pt-6 text-sm text-ink-muted">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <a href="#top" className="link">
            Back to top
          </a>
        </footer>
      </div>
    </section>
  );
}
