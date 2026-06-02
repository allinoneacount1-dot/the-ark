"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Wallet, Search } from "lucide-react";

const navGroups = [
  {
    label: "Explore",
    href: "/",
    children: [
      { label: "Home", href: "/" },
      { label: "Civilization", href: "/civilization" },
      { label: "Citizens", href: "/citizens" },
      { label: "Projects", href: "/projects" },
    ],
  },
  {
    label: "Learn",
    href: "/about",
    children: [
      { label: "About", href: "/about" },
      { label: "Manifesto", href: "/manifesto" },
      { label: "Roadmap", href: "/roadmap" },
      { label: "Docs", href: "/docs" },
    ],
  },
  {
    label: "Governance",
    href: "/governance",
    children: [
      { label: "DAO", href: "/governance" },
      { label: "Treasury", href: "/treasury" },
      { label: "Builders", href: "/builders" },
    ],
  },
  {
    label: "More",
    href: "/blog",
    children: [
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
      { label: "Partners", href: "/partners" },
    ],
  },
];

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState<string | null>(null);

  return (
    <>
      {/* ── Desktop Nav: Layered depth with pseudo-isometric edge ── */}
      <nav className="fixed top-0 left-0 right-0 z-50">
        {/* Deep background layer */}
        <div className="absolute inset-0 bg-[#020204]/90 backdrop-blur-xl border-b border-white/[0.06]" />
        {/* Subtle top-edge highlight (perspective depth) */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#00BD7D]/20 to-transparent" />
        {/* Bottom isometric shadow */}
        <div className="absolute -bottom-[2px] inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00BD7D]/5 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo — layered emblem style */}
            <Link href="/" className="flex items-center gap-3 group relative">
              {/* Glow layer under logo */}
              <div className="absolute -inset-2 rounded-xl bg-[#00BD7D]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg" />
              <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-[#00BD7D] to-[#006E4A] flex items-center justify-center shadow-[0_2px_10px_rgba(0,189,125,0.25)] group-hover:shadow-[0_4px_20px_rgba(0,189,125,0.4)] transition-all duration-300">
                <span className="text-white font-bold text-sm tracking-tight" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>A</span>
              </div>
              <span className="text-lg font-extrabold tracking-[0.08em] text-white/90 group-hover:text-white transition-colors" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>
                THE ARK
              </span>
            </Link>

            {/* Desktop Nav — floating pill style with perspective depth */}
            <div className="hidden lg:flex items-center gap-0.5 relative">
              {/* Nav background pill with isometric shadow */}
              <div className="absolute -inset-x-4 -inset-y-1 rounded-2xl bg-white/[0.02] border border-white/[0.04]" />
              {navGroups.map((group) => (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => setActiveGroup(group.label)}
                  onMouseLeave={() => setActiveGroup(null)}
                >
                  <Link
                    href={group.href}
                    className="relative px-4 py-2 text-[13px] font-medium text-white/60 hover:text-white transition-all duration-200 flex items-center gap-1 tracking-wide"
                    style={{ fontFamily: 'var(--font-poppins)', fontWeight: 500 }}
                  >
                    {group.label}
                    <ChevronDown
                      className={`w-3 h-3 transition-transform duration-200 ${
                        activeGroup === group.label ? "rotate-180" : ""
                      }`}
                    />
                  </Link>
                  {/* Dropdown — lifted layer with perspective */}
                  <AnimatePresence>
                    {activeGroup === group.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-2 w-52 rounded-xl overflow-hidden"
                        style={{
                          boxShadow: "0 20px 50px rgba(0,0,0,0.4), 0 4px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.05)",
                        }}
                      >
                        {/* Dropdown depth layer */}
                        <div className="absolute inset-0 bg-[#0a0a14]/95 backdrop-blur-xl border border-white/[0.06] rounded-xl" />
                        <div className="relative p-1.5">
                          {group.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="block px-3.5 py-2.5 text-[13px] text-white/50 hover:text-white hover:bg-white/[0.04] rounded-lg transition-all duration-150"
                              style={{ fontFamily: 'var(--font-poppins)', fontWeight: 400 }}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Right side actions — communication terminal style */}
            <div className="flex items-center gap-2 relative">
              {/* Search */}
              <button className="flex p-2.5 text-white/40 hover:text-white transition-colors rounded-lg hover:bg-white/[0.03]">
                <Search className="w-[18px] h-[18px]" />
              </button>

              {/* X / Terminal button */}
              <a
                href="https://x.com/arknation_hq"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-lg text-[13px] font-medium transition-all duration-300 group relative"
                style={{
                  border: "1px solid rgba(255,255,255,0.06)",
                  fontFamily: 'var(--font-poppins)', fontWeight: 500,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(0,189,125,0.3)";
                  e.currentTarget.style.color = "#00BD7D";
                  e.currentTarget.style.boxShadow = "0 0 20px rgba(0,189,125,0.1), inset 0 0 20px rgba(0,189,125,0.03)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                  e.currentTarget.style.color = "";
                  e.currentTarget.style.boxShadow = "none";
                }}
                aria-label="Follow The Ark on X"
              >
                <XIcon className="w-3.5 h-3.5" />
                <span>X</span>
              </a>

              {/* CTA — elevated button with isometric depth */}
              <Link
                href="/register"
                className="relative group"
              >
                {/* Isometric shadow layer */}
                <div className="absolute inset-0 rounded-lg bg-[#00BD7D]/20 blur-sm translate-y-0.5 group-hover:translate-y-1 transition-transform" />
                <div className="relative flex items-center gap-2 px-4 py-2.5 rounded-lg text-[13px] font-semibold text-[#020204] transition-all duration-200 group-hover:translate-y-[-1px]"
                  style={{
                    background: "linear-gradient(135deg, #00BD7D, #00E599)",
                    fontFamily: 'var(--font-poppins)', fontWeight: 600,
                    boxShadow: "0 2px 12px rgba(0,189,125,0.3), inset 0 1px 0 rgba(255,255,255,0.2)",
                  }}
                >
                  <Wallet className="w-3.5 h-3.5" />
                  <span>Become a Citizen</span>
                </div>
              </Link>

              {/* Mobile toggle */}
              <button
                className="lg:hidden p-2.5 text-white/50 hover:text-white rounded-lg hover:bg-white/[0.03] transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden relative"
          >
            <div className="absolute inset-0 bg-[#020204]/95 backdrop-blur-xl border-t border-white/[0.04]" />
            <div className="relative px-4 py-4 space-y-1">
              {navGroups.map((group) => (
                <div key={group.label}>
                  <div className="text-[10px] uppercase tracking-[0.15em] text-white/20 px-3 py-2 mt-2" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 600 }}>
                    {group.label}
                  </div>
                  {group.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-2.5 text-[13px] text-white/50 hover:text-white hover:bg-white/[0.03] rounded-lg transition-all"
                      style={{ fontFamily: 'var(--font-poppins)', fontWeight: 400 }}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ))}
              <div className="pt-2 border-t border-white/[0.04]">
                <a
                  href="https://x.com/arknation_hq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-3 py-2.5 text-[13px] text-white/40 hover:text-[#00BD7D] rounded-lg transition-colors"
                  style={{ fontFamily: 'var(--font-poppins)', fontWeight: 500 }}
                >
                  <XIcon className="w-4 h-4" />
                  Follow on X
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Floating X — Mobile: fixed depth shadow */}
      <a
        href="https://x.com/arknation_hq"
        target="_blank"
        rel="noopener noreferrer"
        className="lg:hidden fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 group"
        style={{
          background: "linear-gradient(135deg, #08080f, #0d0d18)",
          border: "1px solid rgba(0,189,125,0.2)",
          boxShadow: "4px 8px 24px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,189,125,0.05), 0 0 20px rgba(0,189,125,0.08)",
        }}
        aria-label="Follow The Ark on X"
      >
        <div className="absolute -inset-1 rounded-full bg-[#00BD7D]/10 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300" />
        <XIcon className="relative w-5 h-5 text-[#00BD7D]" />
      </a>
    </>
  );
}
