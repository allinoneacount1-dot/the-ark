"use client";

import Link from "next/link";
import { Globe, Share2, MessageCircle } from "lucide-react";

const Twitter = Globe;
const GitHub = Share2;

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
    <footer className="border-t border-white/5 bg-black/50">
      {/* Join The Signal - Social CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="glass rounded-3xl p-8 md:p-12 text-center glow-blue">
          <h3 className="text-3xl sm:text-4xl font-black mb-4 gradient-text">
            Join The Signal
          </h3>
          <p className="text-gray-400 max-w-xl mx-auto mb-8">
            Follow the journey as The Ark evolves into a digital civilization.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://x.com/arknation_hq"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #0a0a12, #1a1a2e)",
                border: "1px solid rgba(245,158,11,0.3)",
                boxShadow: "0 0 20px rgba(245,158,11,0.1)",
              }}
            >
              <XIcon className="w-5 h-5 text-amber-400" />
              Follow on X
            </a>
            <Link
              href="/register"
              className="ark-btn-primary inline-flex items-center justify-center gap-2"
            >
              Become a Citizen
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center">
                <span className="text-black font-bold text-sm">A</span>
              </div>
              <span className="text-lg font-bold tracking-wider gradient-text">
                THE ARK
              </span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed">
              A digital civilization. Built by many, owned by all.
            </p>
          </div>

          {/* Link groups */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-semibold text-gray-300 mb-4">
                {group.title}
              </h4>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-500 hover:text-cyan-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <SocialLink href="https://x.com/arknation_hq" icon={XIcon} label="X" />
            <SocialLink href="https://github.com/" icon={GitHub} label="GitHub" />
            <SocialLink href="https://t.me/" icon={MessageCircle} label="Telegram" />
            <SocialLink href="https://theark.io" icon={Globe} label="Website" />
          </div>
          <div className="flex items-center gap-6 text-xs text-gray-600">
            <Link href="/privacy" className="hover:text-gray-400 transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-gray-400 transition-colors">
              Terms
            </Link>
            <Link href="/cookies" className="hover:text-gray-400 transition-colors">
              Cookies
            </Link>
          </div>
          <div className="text-xs text-gray-600">
            © {new Date().getFullYear()} The Ark. All rights reserved.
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
      className="text-gray-500 hover:text-cyan-400 transition-colors"
      aria-label={label}
    >
      <Icon className="w-5 h-5" />
    </a>
  );
}
