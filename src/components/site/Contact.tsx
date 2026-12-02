import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  Mail,
  Linkedin,
  MapPin,
  MessageCircle,
  Download,
  Github,
  ArrowUpRight,
  Send,
  CheckCheck,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { PERSON } from "./data";
import { sendContactEmail, type ContactPayload } from "@/lib/send-contact-email";
import qrCode from "@/assets/qrcode.png";
import { Logo } from "./Logo";
import { fadeUp, stagger, viewportOnce, EASE } from "./motion";

type SendStatus = "idle" | "sending" | "sent";

const LISTINGS = [
  { icon: Mail,          label: "Email",     value: PERSON.email,       href: `mailto:${PERSON.email}` },
  { icon: MessageCircle, label: "WhatsApp",  value: PERSON.phone,       href: `https://wa.me/${PERSON.whatsapp}` },
  { icon: Linkedin,      label: "LinkedIn",  value: "Ahsan Bashir",     href: PERSON.linkedin },
  { icon: Github,        label: "GitHub",    value: "github.com/ahsanbashir", href: "https://github.com/ahsanbashir" },
  { icon: MapPin,        label: "Location",  value: PERSON.city,        href: "https://www.google.com/maps/place/Faisalabad,+Pakistan" },
];

const childStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const cardIn = {
  hidden: { opacity: 0, y: 16 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

export function Contact() {
  const [status, setStatus] = useState<SendStatus>("idle");
  const [form, setForm]     = useState<ContactPayload>({ name: "", email: "", message: "" });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const result = await sendContactEmail({ data: form });
      if (!result.ok) { setStatus("idle"); toast.error(result.error); return; }
      setForm({ name: "", email: "", message: "" });
      setStatus("sent");
      toast.success("Message sent — I'll reply within two working days.");
    } catch {
      setStatus("idle");
      toast.error("Something went wrong. Please try again later.");
    }
  };

  return (
    <section id="contact" className="border-b border-ink/80 bg-paper" aria-labelledby="contact-title">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mx-auto max-w-6xl px-5 py-16 sm:py-20"
      >

        {/* ── Section header ── */}
        <motion.div variants={fadeUp} className="mb-12">
          <div className="flex items-baseline justify-between border-b-[3px] border-ink pb-0">
            <div className="flex items-baseline gap-4">
              <span className="eyebrow text-[10px] text-primary tracking-[0.25em]">Classifieds</span>
              <h2
                id="contact-title"
                className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-black uppercase tracking-[0.04em] text-ink"
              >
                Contact
              </h2>
            </div>
            {/* Live availability pill */}
            <span className="hidden items-center gap-2 sm:inline-flex">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              <span className="eyebrow text-[10px] text-muted-foreground tracking-[0.2em]">
                Available for work
              </span>
            </span>
          </div>
          <div className="mt-[3px] h-px bg-ink" />
          <p className="mt-4 max-w-lg text-[14.5px] leading-relaxed text-ink-soft">
            Have a project in mind? Let's build something great together. Fill in the form or
            reach out directly — I typically respond within 24 hours.
          </p>
        </motion.div>

        {/* ── 3-column grid ── */}
        <div className="grid gap-6 lg:grid-cols-[1fr_18rem_14rem]">

          {/* COL 1 — Form */}
          <motion.form
            variants={fadeUp}
            onSubmit={onSubmit}
            className="border-2 border-ink bg-card shadow-paper"
          >
            {/* Form header */}
            <div className="border-b-[3px] border-ink px-6 py-3">
              <p className="eyebrow text-[10px] text-primary tracking-[0.25em]">Start a project</p>
            </div>

            <div className="space-y-0 px-6 py-5">
              {/* Name + Email row */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="eyebrow block text-[9.5px] text-muted-foreground tracking-[0.2em]">
                    Full Name
                  </label>
                  <input
                    id="name" name="name" required autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
                    disabled={status === "sending"}
                    placeholder="John Doe"
                    className="mt-2 w-full border-b-2 border-border bg-transparent pb-2 font-serif text-[15px] text-ink outline-none placeholder:text-muted-foreground/50 transition-colors duration-200 focus:border-primary disabled:opacity-60"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="eyebrow block text-[9.5px] text-muted-foreground tracking-[0.2em]">
                    Email Address
                  </label>
                  <input
                    id="email" name="email" type="email" required autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
                    disabled={status === "sending"}
                    placeholder="john@example.com"
                    className="mt-2 w-full border-b-2 border-border bg-transparent pb-2 font-serif text-[15px] text-ink outline-none placeholder:text-muted-foreground/50 transition-colors duration-200 focus:border-primary disabled:opacity-60"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="pt-5">
                <label htmlFor="message" className="eyebrow block text-[9.5px] text-muted-foreground tracking-[0.2em]">
                  Message
                </label>
                <textarea
                  id="message" name="message" rows={5} required
                  value={form.message}
                  onChange={(e) => setForm(f => ({ ...f, message: e.target.value }))}
                  disabled={status === "sending"}
                  placeholder="Tell me about your project…"
                  className="mt-2 w-full resize-none border-b-2 border-border bg-transparent pb-2 font-serif text-[15px] text-ink outline-none placeholder:text-muted-foreground/50 transition-colors duration-200 focus:border-primary disabled:opacity-60"
                />
              </div>

              {/* Submit */}
              <div className="pt-6">
                <motion.button
                  type="submit"
                  disabled={status === "sending" || status === "sent"}
                  whileHover={status === "idle" ? { y: -2 } : {}}
                  transition={{ duration: 0.2, ease: EASE }}
                  className="eyebrow group inline-flex w-full items-center justify-center gap-2 border-2 border-ink bg-ink px-6 py-3.5 text-[10px] text-paper tracking-[0.2em] transition-colors duration-300 hover:border-primary hover:bg-primary disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "sending" && <Loader2 className="size-3.5 animate-spin" />}
                  {status === "sent"    && <CheckCheck className="size-3.5 text-emerald-400" />}
                  {status === "idle"    && <Send className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />}
                  {status === "sending" ? "Sending…" : status === "sent" ? "Sent — thank you!" : "Send Message"}
                </motion.button>
              </div>
            </div>
          </motion.form>

          {/* COL 2 — Contact listings */}
          <motion.div
            variants={childStagger}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="flex flex-col gap-3"
          >
            <motion.div variants={cardIn} className="border-b-[3px] border-ink pb-2">
              <p className="eyebrow text-[10px] text-primary tracking-[0.25em]">Direct Contact</p>
            </motion.div>

            {LISTINGS.map((l) => (
              <motion.a
                key={l.label}
                variants={cardIn}
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2, ease: EASE }}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex items-center gap-3 border border-border bg-card px-4 py-3 shadow-paper transition-[border-color,box-shadow] duration-250 hover:border-primary/50 hover:shadow-paper-lift"
              >
                <span className="flex size-8 shrink-0 items-center justify-center border border-border bg-muted transition-colors duration-250 group-hover:border-primary/40 group-hover:bg-primary/5">
                  <l.icon className="size-3.5 text-primary" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="eyebrow block text-[9px] text-muted-foreground tracking-[0.18em]">{l.label}</span>
                  <span className="block truncate text-[12.5px] text-ink">{l.value}</span>
                </span>
                <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground opacity-0 transition-all duration-250 group-hover:opacity-100 group-hover:text-primary" />
              </motion.a>
            ))}

            {/* Resume download */}
            <motion.a
              variants={cardIn}
              whileHover={{ x: 3 }}
              transition={{ duration: 0.2, ease: EASE }}
              href={PERSON.resume}
              download
              className="group mt-auto flex items-center gap-3 border-2 border-ink bg-ink px-4 py-3 text-paper transition-colors duration-250 hover:border-primary hover:bg-primary"
            >
              <Download className="size-3.5 shrink-0" />
              <span className="eyebrow text-[10px] tracking-[0.18em]">Download Resume</span>
              <ArrowUpRight className="ml-auto size-3.5 transition-transform duration-250 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </motion.a>
          </motion.div>

          {/* COL 3 — QR card */}
          <motion.div variants={fadeUp} className="flex flex-col gap-3">
            <div className="border-b-[3px] border-ink pb-2">
              <p className="eyebrow text-[10px] text-primary tracking-[0.25em]">Scan to Connect</p>
            </div>

            <a
              href={`https://wa.me/${PERSON.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-1 flex-col items-center gap-3 border-2 border-ink bg-card p-5 shadow-paper transition-[border-color,box-shadow] duration-300 hover:border-primary hover:shadow-paper-lift"
            >
              <div className="border border-border bg-paper p-2">
                <img
                  src={qrCode}
                  alt={`${PERSON.name} WhatsApp QR code`}
                  width={267}
                  height={264}
                  className="size-36 object-contain"
                />
              </div>
              <div className="text-center">
                <p className="eyebrow text-[9px] text-primary tracking-[0.2em]">WhatsApp</p>
                <p className="mt-1 text-[12px] text-ink-soft">{PERSON.phone}</p>
              </div>
              <span className="eyebrow inline-flex items-center gap-1.5 border border-border px-3 py-1.5 text-[9px] text-ink tracking-[0.16em] transition-colors duration-250 group-hover:border-primary group-hover:text-primary">
                Open Chat <ArrowUpRight className="size-3" />
              </span>
            </a>

            {/* Response time badge */}
            <div className="border border-border bg-card px-4 py-3 text-center">
              <p className="eyebrow text-[9px] text-muted-foreground tracking-[0.18em]">Avg. Response</p>
              <p className="font-display text-[1.4rem] font-black text-primary leading-none mt-1">24h</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">or less</p>
            </div>
          </motion.div>

        </div>
      </motion.div>

      {/* ── Big animated name banner ── */}
      <div className="overflow-hidden border-t-2 border-ink bg-ink select-none">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045 } } }}
          className="flex flex-wrap items-center justify-center gap-0 px-4 pt-8 pb-2"
        >
          {"Ahsan M.Bashir".split("").map((char, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { opacity: 0, y: 60, rotateX: -40 },
                show:   { opacity: 1, y: 0,  rotateX: 0,
                  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
              }}
              className="font-display font-black text-paper leading-none tracking-tight"
              style={{
                fontSize: "clamp(3.2rem, 10vw, 9rem)",
                display: "inline-block",
                color: char === "." ? "var(--primary)" : undefined,
              }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.div>

        {/* Scrolling marquee sub-line */}
        <div
          className="overflow-hidden border-t border-paper/10 py-2.5"
          style={{
            maskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
          }}
        >
          <motion.div
            className="flex w-max gap-10 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="eyebrow flex items-center gap-10 text-[10px] text-paper/40 tracking-[0.28em]">
                Full-Stack Developer
                <span className="size-1 rotate-45 bg-primary/60" />
                Shopify Expert
                <span className="size-1 rotate-45 bg-primary/60" />
                Next.js Engineer
                <span className="size-1 rotate-45 bg-gold/60" />
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── Footer ── */}
      <footer className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-5 py-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Left — logo + copyright */}
            <div className="flex items-center gap-3">
              <Logo className="size-8 shrink-0 invert" />
              <div>
                <p className="font-display text-[13px] font-black uppercase tracking-[0.14em] text-paper">
                  {PERSON.paper}
                </p>
                <p className="text-[11px] text-paper/50">
                  © {new Date().getFullYear()} — All Rights Reserved
                </p>
              </div>
            </div>

            {/* Right — links */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={PERSON.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="eyebrow text-[9.5px] text-paper/60 tracking-[0.18em] transition-colors hover:text-paper"
              >
                LinkedIn
              </a>
              <span className="size-1 rotate-45 bg-paper/20" />
              <a
                href="https://github.com/ahsanbashir"
                target="_blank"
                rel="noopener noreferrer"
                className="eyebrow text-[9.5px] text-paper/60 tracking-[0.18em] transition-colors hover:text-paper"
              >
                GitHub
              </a>
              <span className="size-1 rotate-45 bg-paper/20" />
              <a
                href={`mailto:${PERSON.email}`}
                className="eyebrow text-[9.5px] text-paper/60 tracking-[0.18em] transition-colors hover:text-paper"
              >
                Email
              </a>
              <span className="size-1 rotate-45 bg-paper/20" />
              <p className="text-[11px] italic text-paper/40">
                Printed on the open web, in {PERSON.city}.
              </p>
            </div>
          </div>
        </div>

        {/* Double rule */}
        <div className="h-[3px] bg-primary" />
        <div className="mt-[3px] h-px bg-paper/20" />
      </footer>
    </section>
  );
}
