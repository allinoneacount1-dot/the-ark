"use client";

import Link from "next/link";
import { Globe, MessageCircle } from "lucide-react";

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Civilization", href: "/civilization" },
      { label: "Citizens", href: "/citizens" },
      { label: "Projects", href: "/projects" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "About", href: "/about" },
      { label: "Manifesto", href: "/manifesto" },
      { label: "Roadmap", href: "/roadmap" },
      { label: "Docs", href: "/docs" },
    ],
  },
  {
    title: "Governance",
    links: [
      { label: "DAO", href: "/governance" },
      { label: "Treasury", href: "/treasury" },
      { label: "Builders", href: "/builders" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
      { label: "Partners", href: "/partners" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative">
      {/* ── Join The Signal — elevated layered panel ── */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Back layer — isometric depth */}
        <div className="absolute -bottom-2 left-8 right-8 h-8 bg-[#00BD7D]/[0.02] rounded-b-3xl blur-xl" />
        
        <div className="relative rounded-2xl overflow-hidden">
          {/* Base layer */}
          <div className="absolute inset-0 bg-white/[0.02] border border-white/[0.06]" />
          {/* Gradient overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#00BD7D]/[0.03] via-transparent to-purple-500/[0.02]" />
          {/* Edge highlight (top) */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

          <div className="relative p-8 md:p-12 lg:p-16 text-center">
            {/* Section label */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.06] mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-[#00BD7D]" />
              <span className="text-[11px] uppercase tracking-[0.12em] text-white/30" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 500 }}>
                Stay Connected
              </span>
            </div>

            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-4" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>
              <span className="gradient-text">Join The Signal</span>
            </h3>
            <p className="text-white/40 max-w-md mx-auto mb-10 text-sm leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 400 }}>
              Follow the journey as The Ark evolves into a digital civilization.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              {/* X button — terminal style */}
              <a
                href="https://x.com/arknation_hq"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-xl text-[13px] font-semibold transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, rgba(0,189,125,0.08), rgba(0,189,125,0.03))",
                  border: "1px solid rgba(0,189,125,0.2)",
                  fontFamily: 'var(--font-poppins)', fontWeight: 600,
                  color: "#00BD7D",
                  boxShadow: "0 4px 20px rgba(0,189,125,0.08), inset 0 1px 0 rgba(255,255,255,0.03)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "linear-gradient(135deg, rgba(0,189,125,0.15), rgba(0,189,125,0.06))";
                  e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,189,125,0.15), inset 0 1px 0 rgba(255,255,255,0.05)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "linear-gradient(135deg, rgba(0,189,125,0.08), rgba(0,189,125,0.03))";
                  e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,189,125,0.08), inset 0 1px 0 rgba(255,255,255,0.03)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <XIcon className="w-4 h-4" />
                Follow on X
              </a>

              {/* CTA — elevated Primary */}
              <Link
                href="/register"
                className="group relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-[13px] font-semibold text-[#020204] transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, #00BD7D, #00E599)",
                  boxShadow: "0 4px 20px rgba(0,189,125,0.25), inset 0 1px 0 rgba(255,255,255,0.2)",
                  fontFamily: 'var(--font-poppins)', fontWeight: 600,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,189,125,0.4), inset 0 1px 0 rgba(255,255,255,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,189,125,0.25), inset 0 1px 0 rgba(255,255,255,0.2)";
                }}
              >
                Become a Citizen
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Footer links — layered sections ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00BD7D] to-[#006E4A] flex items-center justify-center">
                <span className="text-white font-bold text-xs" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>A</span>
              </div>
              <span className="text-base font-extrabold tracking-[0.08em] text-white/80" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>
                THE ARK
              </span>
            </Link>
            <p className="text-xs text-white/25 leading-relaxed max-w-[200px]" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 400 }}>
              A digital civilization. Built by many, owned by all.
            </p>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-[11px] uppercase tracking-[0.12em] text-white/30 mb-4" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 600 }}>
                {group.title}
              </h4>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-white/30 hover:text-[#00BD7D] transition-colors duration-200"
                      style={{ fontFamily: 'var(--font-poppins)', fontWeight: 400 }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar — minimal terminal style */}
        <div className="border-t border-white/[0.04] pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <SocialLink href="https://x.com/arknation_hq" icon={XIcon} label="X" />
            <SocialLink href="https://github.com/" icon={MessageCircle} label="GitHub" />
            <SocialLink href="https://t.me/" icon={MessageCircle} label="Telegram" />
            <SocialLink href="https://theark.io" icon={Globe} label="Website" />
          </div>
          <div className="flex items-center gap-5 text-[11px] text-white/20" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 400 }}>
            <Link href="/privacy" className="hover:text-[#00BD7D] transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-[#00BD7D] transition-colors">Terms</Link>
            <Link href="/cookies" className="hover:text-[#00BD7D] transition-colors">Cookies</Link>
          </div>
          <div className="text-[11px] text-white/15" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 400 }}>
            © {new Date().getFullYear()} The Ark
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-white/20 hover:text-[#00BD7D] transition-colors duration-200"
      aria-label={label}
    >
      <Icon className="w-4 h-4" />
    </a>
  );
}
