import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { PERSON } from "./data";
import { Logo } from "./Logo";
import { EASE } from "./motion";

type Phase = "idle" | "reveal" | "exit" | "done";

const STORAGE_KEY = "folio-welcome-seen";

function readSeen(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    /* ignore */
  }
}

export function WelcomeScreen() {
  const reduced = !!useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const enteredRef = useRef(false);
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  const clearTimers = () => {
    for (const t of timersRef.current) clearTimeout(t);
    timersRef.current = [];
  };

  const enter = useCallback(() => {
    if (enteredRef.current) return;
    enteredRef.current = true;
    markSeen();
    clearTimers();
    setPhase("exit");
  }, []);

  // Resolve before paint so first-time visitors never flash page content.
  useLayoutEffect(() => {
    if (readSeen()) setPhase("done");
    else setPhase("reveal");
  }, []);

  useEffect(() => {
    if (phase !== "reveal") return;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    if (reduced) {
      timersRef.current.push(setTimeout(enter, 500));
      return () => {
        clearTimers();
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
      };
    }

    timersRef.current.push(setTimeout(() => enter(), 3800));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
        e.preventDefault();
        enter();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      clearTimers();
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [phase, reduced, enter]);

  useEffect(() => {
    if (phase !== "exit") return;
    const t = setTimeout(
      () => {
        setPhase("done");
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
      },
      reduced ? 100 : 850,
    );
    return () => clearTimeout(t);
  }, [phase, reduced]);

  if (phase === "idle" || phase === "done") return null;

  return (
    <AnimatePresence>
      {phase === "reveal" && (
        <motion.div
          key="welcome"
          role="dialog"
          aria-modal="true"
          aria-label="Welcome to the portfolio"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-paper text-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <div aria-hidden className="grain-overlay !z-0 !opacity-[0.05]" />

          {/* Editorial frame — top */}
          <motion.div
            aria-hidden
            className="absolute inset-x-0 top-0 h-[3px] origin-left bg-ink"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.95, ease: EASE, delay: 0.05 }}
          />
          <motion.div
            aria-hidden
            className="absolute inset-x-0 top-[5px] h-px origin-left bg-ink"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.95, ease: EASE, delay: 0.16 }}
          />
          {/* Editorial frame — bottom */}
          <motion.div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-[3px] origin-right bg-ink"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.95, ease: EASE, delay: 0.05 }}
          />
          <motion.div
            aria-hidden
            className="absolute inset-x-0 bottom-[5px] h-px origin-right bg-ink"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.95, ease: EASE, delay: 0.16 }}
          />

          {/* Corner marks */}
          {(
            [
              "left-4 top-8 border-l border-t sm:left-8 sm:top-10",
              "right-4 top-8 border-r border-t sm:right-8 sm:top-10",
              "bottom-8 left-4 border-b border-l sm:left-8 sm:bottom-10",
              "bottom-8 right-4 border-b border-r sm:right-8 sm:bottom-10",
            ] as const
          ).map((cls) => (
            <motion.span
              key={cls}
              aria-hidden
              className={`absolute h-7 w-7 border-ink/35 sm:h-8 sm:w-8 ${cls}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.55 }}
            />
          ))}

          {/* Top meta */}
          <motion.p
            className="eyebrow absolute top-11 text-[9px] tracking-[0.34em] text-muted-foreground sm:top-14 sm:text-[10px]"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.4 }}
          >
            Est. {PERSON.since} · Private Edition
          </motion.p>

          {/* Center stack */}
          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            {/* Logo */}
            <motion.div
              className="relative mb-6 sm:mb-8"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.12 }}
            >
              <div aria-hidden className="absolute -inset-5 rounded-full bg-primary/10 blur-2xl" />
              <Logo className="relative size-[4.5rem] text-ink sm:size-24" />
            </motion.div>

            {/* Name — mask reveal */}
            <div className="overflow-hidden pb-1">
              <motion.h1
                className="font-display text-[clamp(1.6rem,5.5vw,3rem)] font-black uppercase leading-none tracking-[0.16em] text-ink"
                initial={{ y: "115%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.28 }}
              >
                {PERSON.paper.replace(/^The\s+/, "")}
              </motion.h1>
            </div>

            {/* Double rule */}
            <motion.div
              aria-hidden
              className="mt-4 w-40 sm:w-56"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.75, ease: EASE, delay: 0.58 }}
              style={{ transformOrigin: "center" }}
            >
              <div className="h-[2px] bg-ink" />
              <div className="mt-[3px] h-px bg-ink" />
            </motion.div>

            {/* Role */}
            <motion.p
              className="eyebrow mt-5 max-w-sm text-[9.5px] leading-relaxed tracking-[0.26em] text-muted-foreground sm:max-w-md sm:text-[10.5px] sm:tracking-[0.3em]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE, delay: 0.72 }}
            >
              {PERSON.role}
            </motion.p>

            {/* Welcome copy */}
            <motion.p
              className="mt-5 max-w-md font-serif text-[0.9rem] italic leading-relaxed text-ink-soft sm:text-[0.975rem]"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.92 }}
            >
              Welcome — a curated edition of selected work, experience & craft.
            </motion.p>

            {/* CTA */}
            <motion.button
              type="button"
              onClick={enter}
              className="eyebrow group mt-8 inline-flex items-center gap-3 border-2 border-ink bg-ink px-7 py-3.5 text-[10.5px] tracking-[0.24em] text-paper transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:mt-10 sm:px-8 sm:py-4 sm:text-[11px]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE, delay: 1.15 }}
            >
              Enter Portfolio
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>

            <motion.p
              className="eyebrow mt-3.5 text-[8.5px] tracking-[0.2em] text-muted-foreground/75 sm:text-[9px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.45 }}
            >
              Press Enter · Space · Esc
            </motion.p>
          </div>

          {/* Bottom — progress + location */}
          <motion.div
            className="absolute inset-x-0 bottom-11 flex flex-col items-center gap-3.5 px-6 sm:bottom-14"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 1.2 }}
          >
            <div className="h-[2px] w-36 overflow-hidden bg-border sm:w-52">
              <motion.div
                className="h-full bg-primary"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                style={{ transformOrigin: "left" }}
                transition={{
                  duration: reduced ? 0.01 : 2.35,
                  ease: "linear",
                  delay: reduced ? 0 : 1.2,
                }}
              />
            </div>
            <p className="eyebrow text-[8.5px] tracking-[0.3em] text-muted-foreground sm:text-[9px]">
              {PERSON.city}
            </p>
          </motion.div>

          {/* Side vertical label */}
          <motion.span
            aria-hidden
            className="eyebrow absolute left-4 top-1/2 hidden -translate-y-1/2 -rotate-90 text-[8.5px] tracking-[0.35em] text-muted-foreground/70 lg:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            Portfolio · {new Date().getFullYear()}
          </motion.span>
          <motion.span
            aria-hidden
            className="eyebrow absolute right-4 top-1/2 hidden -translate-y-1/2 rotate-90 text-[8.5px] tracking-[0.35em] text-muted-foreground/70 lg:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            Welcome Edition
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
