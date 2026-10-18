import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { profile, projects, skills } from "@/utils/content";
import { TechIcon } from "@/components/common/TechIcon";

const ease = [0.22, 1, 0.36, 1] as const;
const STACK = ["react", "expo", "typescript", "tailwind", "tanstack-query"];

export function HeroContainer() {
  const [first, last] = profile.name.split(" ");
  const stack = skills.skills.filter((s) => STACK.includes(s.id));

  return (
    <section id="top" className="relative overflow-hidden">
      <motion.div
        aria-hidden
        className="grain pointer-events-none absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ duration: 1.4 }}
      />
      <div className="container-page relative grid gap-12 pb-20 pt-12 md:grid-cols-12 md:pb-28 md:pt-20">
        <div className="md:col-span-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <p className="eyebrow">{profile.role}</p>
            {profile.available && (
              <p className="eyebrow flex items-center gap-2 !text-accent">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-50 [animation-iteration-count:3]" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                {profile.availabilityLabel}
              </p>
            )}
          </motion.div>

          <h1 className="mt-8 font-display text-hero font-semibold leading-[0.9] tracking-[-0.05em]">
            {[first, last].map((word, i) => (
              <span key={word} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${i === 1 ? "pl-[8vw] italic text-primary md:pl-[14vw]" : ""}`}
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease }}
                >
                  {word}
                  {i === 1 && <span className="text-foreground not-italic">.</span>}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        <motion.div
          className="md:col-span-6 md:col-start-1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease }}
        >
          <p className="max-w-[22ch] font-display text-title font-medium leading-tight">{profile.headline}</p>
        </motion.div>

        <motion.div
          className="md:col-span-5 md:col-start-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease }}
        >
          <p className="text-lead leading-relaxed text-muted-foreground">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" hash="work" className="btn-primary">
              View my work <ArrowDownRight className="size-4" />
            </Link>
            <Link to="/" hash="contact" className="btn-outline">
              Contact me
            </Link>
          </div>
          <div className="mt-6 flex gap-5 text-sm">
            <a href={profile.github} target="_blank" rel="noreferrer" className="link-underline font-display">
              GitHub ↗
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link-underline font-display">
              LinkedIn ↗
            </a>
          </div>
        </motion.div>

        <motion.div
          className="md:col-span-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.75 }}
        >
          <div className="flex flex-col gap-4 border-t border-border-strong pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-xs text-muted-foreground">
              <span className="text-primary">{"<"}</span>stack{" "}
              <span className="text-accent">projects</span>=<span className="text-primary">{`{${projects.length}}`}</span>{" "}
              <span className="text-primary">{"/>"}</span>
            </p>
            <ul className="flex flex-wrap gap-2" aria-label="Core technologies">
              {stack.map((s) => (
                <li key={s.id} className="chip gap-2">
                  <TechIcon icon={s.icon} name={s.name} className="size-3.5" />
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
