import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { Reveal } from "@/components/common/Reveal";
import { profile } from "@/utils/content";

export function ContactContainer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-ink text-on-ink">
      <div className="container-page section-space">
        <Reveal>
          <p className="eyebrow !text-on-ink/60"><span className="text-primary">06</span> / Contact</p>
          <h2 className="mt-8 max-w-[16ch] text-display font-semibold leading-[1.02]">
            {profile.contactHeadline.split("Let's")[0]}
            <span className="italic text-primary">Let's{profile.contactHeadline.split("Let's")[1]}</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-14 flex flex-col gap-6 border-t border-on-ink/20 pt-8 md:flex-row md:items-center md:justify-between">
          <a href={`mailto:${profile.email}`} className="break-all font-display text-xl font-medium link-underline sm:text-2xl md:text-3xl">
            {profile.email}
          </a>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn-primary !bg-primary !text-primary-foreground hover:!bg-primary-deep">
              <Mail className="size-4" /> Send an email
            </a>
            <button type="button" onClick={copyEmail} className="btn-outline !border-on-ink/30 !text-on-ink hover:!border-primary" aria-live="polite">
              {copied ? <Check className="size-4" /> : <Copy className="size-4" />} {copied ? "Copied" : "Copy email"}
            </button>
          </div>
        </Reveal>
        <div className="mt-10 flex gap-6 font-display text-sm">
          <a href={profile.github} target="_blank" rel="noreferrer" className="link-underline">GitHub ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link-underline">LinkedIn ↗</a>
        </div>
      </div>
    </section>
  );
}
