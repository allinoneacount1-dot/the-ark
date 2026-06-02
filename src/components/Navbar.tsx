"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  Wallet,
  Search,
} from "lucide-react";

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
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center">
                <span className="text-black font-bold text-sm">A</span>
              </div>
              <span className="text-xl font-bold tracking-wider gradient-text">
                THE ARK
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navGroups.map((group) => (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => setActiveGroup(group.label)}
                  onMouseLeave={() => setActiveGroup(null)}
                >
                  <Link
                    href={group.href}
                    className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors flex items-center gap-1"
                  >
                    {group.label}
                    <ChevronDown
                      className={`w-3 h-3 transition-transform ${
                        activeGroup === group.label ? "rotate-180" : ""
                      }`}
                    />
                  </Link>
                  <AnimatePresence>
                    {activeGroup === group.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-1 w-48 glass rounded-xl p-2 glow-blue"
                      >
                        {group.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3">
              <button className="hidden sm:flex p-2 text-gray-400 hover:text-white transition-colors">
                <Search className="w-5 h-5" />
              </button>

              {/* X / Twitter Button */}
              <a
                href="https://x.com/arknation_hq"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 border border-white/10 text-gray-300 hover:text-amber-400 hover:border-amber-400/30 hover:shadow-[0_0_15px_rgba(245,158,11,0.15)]"
                aria-label="Follow The Ark on X"
              >
                <XIcon className="w-4 h-4" />
                <span>X</span>
              </a>

              <Link
                href="/register"
                className="ark-btn-primary text-sm px-5 py-2.5 flex items-center gap-2"
              >
                <Wallet className="w-4 h-4" />
                <span>Become a Citizen</span>
              </Link>

              {/* Mobile toggle */}
              <button
                className="lg:hidden p-2 text-gray-400 hover:text-white"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden glass border-t border-white/5"
            >
              <div className="px-4 py-4 space-y-2">
                {navGroups.map((group) => (
                  <div key={group.label}>
                    <div className="text-xs uppercase tracking-wider text-gray-500 px-3 py-2">
                      {group.label}
                    </div>
                    {group.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className="block px-3 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ))}
                {/* Mobile X button */}
                <div className="pt-2 border-t border-white/5">
                  <a
                    href="https://x.com/arknation_hq"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-3 py-2.5 text-sm text-gray-300 hover:text-amber-400 rounded-lg transition-colors"
                  >
                    <XIcon className="w-4 h-4" />
                    Follow on X
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Floating X Button - Mobile Only */}
      <a
        href="https://x.com/arknation_hq"
        target="_blank"
        rel="noopener noreferrer"
        className="lg:hidden fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(245,158,11,0.3)]"
        style={{
          background: "linear-gradient(135deg, #0a0a12, #1a1a2e)",
          border: "1px solid rgba(245,158,11,0.3)",
          boxShadow: "0 0 15px rgba(245,158,11,0.15)",
        }}
        aria-label="Follow The Ark on X"
      >
        <XIcon className="w-5 h-5 text-amber-400" />
      </a>
    </>
  );
}
