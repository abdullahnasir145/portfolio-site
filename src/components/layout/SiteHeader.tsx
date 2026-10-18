import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/types/portfolio";

interface SiteHeaderProps {
  name: string;
  items: NavItem[];
}

function NavEntry({ item, onNavigate, className }: { item: NavItem; onNavigate?: () => void; className: string }) {
  if (item.to) {
    return (
      <Link to="/projects" onClick={onNavigate} className={className}>
        {item.label}
      </Link>
    );
  }
  return (
    <Link to="/" hash={item.hash} onClick={onNavigate} className={className}>
      {item.label}
    </Link>
  );
}

export function SiteHeader({ name, items }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    firstLink.current?.querySelector("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const [first, last] = name.split(" ");

  return (
    <header
      className={`sticky top-0 z-40 transition-[background,border-color] duration-300 ${
        scrolled || open ? "border-b border-border bg-background/90 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between md:h-20">
        <Link to="/" className="font-display text-lg font-semibold tracking-tight" aria-label={`${name}, home`}>
          {first}
          <span className="text-primary">.</span>
          <span className="text-muted-foreground">{last?.[0]}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {items.map((item) => (
            <NavEntry key={item.label} item={item} className="link-underline font-display text-sm text-foreground/80 hover:text-foreground" />
          ))}
          <Link to="/" hash="contact" className="btn-primary !min-h-10 !py-2 text-sm">
            Contact
          </Link>
        </nav>

        <button
          ref={menuButton}
          type="button"
          className="grid size-11 place-items-center rounded-full border border-border md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={firstLink}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden md:hidden"
          >
            <nav aria-label="Mobile" className="container-page flex flex-col pb-8 pt-2">
              {[...items, { label: "Contact", hash: "contact" }].map((item, i) => (
                <NavEntry
                  key={item.label}
                  item={item}
                  onNavigate={() => setOpen(false)}
                  className="flex items-baseline gap-4 border-b border-border py-4 font-display text-2xl font-medium"
                />
              )).map((el, i) => (
                <div key={i}>{el}</div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
