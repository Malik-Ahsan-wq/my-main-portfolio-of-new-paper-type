import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Lock, Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { NAV, PERSON } from "./data";
import { ThemeToggle } from "./ThemeToggle";
import { Logo } from "./Logo";

function LiveDate() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);
  return (
    <span>
      {now.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })}
    </span>
  );
}

export function Masthead() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      const progress = Math.min(1, Math.max(0, ratio));
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
      setScrolled(window.scrollY > 80);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-paper/97 backdrop-blur-sm">
      {/* Reading progress bar */}
      <div
        ref={progressRef}
        className="absolute top-0 left-0 h-[2px] w-full origin-left bg-primary will-change-transform z-10"
        style={{ transform: "scaleX(0)" }}
        aria-hidden
      />

      {/* Utility bar — hidden when scrolled */}
      <AnimatePresence initial={false}>
        {!scrolled && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-border"
          >
            <div className="mx-auto max-w-6xl px-5 py-1.5 flex items-center justify-between">
              <p className="eyebrow text-[10px] text-muted-foreground tracking-[0.22em]">
                <LiveDate />
              </p>
              <p className="eyebrow text-[10px] text-muted-foreground tracking-[0.22em] hidden sm:block">
                Building Digital Experiences Since {PERSON.since}
              </p>
              <p className="eyebrow text-[10px] text-muted-foreground tracking-[0.22em]">
                Est. {PERSON.since}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Double rule */}
      {!scrolled && (
        <>
          <div className="h-[3px] bg-ink" />
          <div className="mt-[3px] h-px bg-ink" />
        </>
      )}

      {/* Nav bar */}
      <div className={`border-b border-ink/80 ${scrolled ? "shadow-[0_2px_12px_rgb(0,0,0,0.08)]" : ""}`}>
        <div className="mx-auto max-w-6xl px-5">
          <nav aria-label="Sections" className="flex items-center gap-x-6 py-2.5">
            {/* Logo — only visible when scrolled */}
            <AnimatePresence>
              {scrolled && (
                <motion.div
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link to="/" aria-label="Go to homepage" className="mr-2 flex items-center gap-2">
                    <Logo className="size-7 shrink-0" />
                    <span className="font-display text-sm font-black tracking-[0.1em] uppercase hidden sm:block">
                      {PERSON.name}
                    </span>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>

            <ul className="hidden flex-1 flex-wrap items-center justify-center gap-x-7 md:flex">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    to="/"
                    hash={item.href.slice(1)}
                    className="eyebrow text-[10.5px] link-underline text-ink-soft transition-colors hover:text-primary py-1 block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="ml-auto flex shrink-0 items-center gap-2">
              <Link
                to="/admin"
                aria-label="Update projects"
                title="Update projects"
                className="inline-flex size-8 items-center justify-center border border-border bg-card text-ink-soft transition-colors hover:border-primary hover:text-primary"
              >
                <Lock className="size-3.5" />
              </Link>
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="inline-flex size-8 items-center justify-center border border-border bg-card text-ink-soft transition-colors hover:border-primary hover:text-primary md:hidden"
              >
                {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
              </button>
            </div>
          </nav>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-border bg-paper/97 backdrop-blur-sm md:hidden"
          >
            <ul className="mx-auto max-w-6xl space-y-0 px-5 py-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    to="/"
                    hash={item.href.slice(1)}
                    onClick={() => setMenuOpen(false)}
                    className="eyebrow flex items-center justify-between border-b border-border py-3.5 text-ink transition-colors hover:text-primary last:border-0"
                  >
                    {item.label}
                    <span className="text-primary opacity-60">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
