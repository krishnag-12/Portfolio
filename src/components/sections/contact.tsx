"use client";

import { Mail, Send } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin, InstagramIcon as Instagram } from "@/components/shared/brand-icons";
import { SectionHeader } from "@/components/shared/section-header";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { CopyEmail } from "@/components/shared/copy-email";
import { PERSONAL } from "@/lib/constants";

/**
 * Contact section — email with copy, social links, and simple mailto form.
 */
export function Contact() {
  const socials = [
    { icon: Github, href: PERSONAL.github, label: "GitHub", handle: "krishnag-12" },
    { icon: Linkedin, href: PERSONAL.linkedin, label: "LinkedIn", handle: "krishnagupta125" },
    { icon: Instagram, href: PERSONAL.instagram, label: "Instagram", handle: "krishna.gupta_88" },
  ];

  return (
    <section id="contact" className="section">
      <div className="container-narrow">
        <SectionHeader
          label="// Contact"
          title="Let's connect"
          description="Open to internship opportunities, research collaborations, and conversations about hardware engineering."
          align="center"
        />

        <div className="flex flex-col items-center">
          {/* Email */}
          <ScrollReveal>
            <div className="flex justify-center mb-8">
              <CopyEmail email={PERSONAL.email} />
            </div>
          </ScrollReveal>

          {/* Send Email CTA */}
          <ScrollReveal delay={0.1}>
            <div className="flex justify-center mb-12">
              <a
                href={`mailto:${PERSONAL.email}`}
                className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-medium rounded-lg transition-all duration-200"
                style={{
                  backgroundColor: "var(--accent-green)",
                  color: "var(--bg-primary)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = "0.9";
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = "1";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <Mail size={16} />
                Send Email
              </a>
            </div>
          </ScrollReveal>

          {/* Social Links */}
          <ScrollReveal delay={0.2}>
            <div
              className="pt-8 text-center"
              style={{ borderTop: "1px solid var(--border-primary)" }}
            >
              <p
                className="text-xs uppercase tracking-wider mb-4"
                style={{ color: "var(--text-tertiary)" }}
              >
                Also find me on
              </p>
              <div className="flex items-center justify-center gap-6">
                {socials.map(({ icon: Icon, href, label, handle }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm transition-colors duration-200"
                    style={{ color: "var(--text-tertiary)" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "var(--text-primary)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "var(--text-tertiary)";
                    }}
                  >
                    <Icon size={16} />
                    <span className="hidden sm:inline">{handle}</span>
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
