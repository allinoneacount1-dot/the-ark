"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Brain, Coins, Users, Wrench, Globe, Zap, Star, Lock, Eye, Cpu, Network } from "lucide-react";
import Footer from "@/components/Footer";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
};

export default function CivilizationPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-32 md:py-40 overflow-hidden">
        <div className="absolute inset-0 vanishing-lines opacity-40" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#7c3aed]/[0.05] rounded-full blur-[120px]" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div {...fadeInUp}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#7c3aed]/60 font-medium" style={{ fontFamily: 'var(--font-poppins)' }}>The Ecosystem</span>
            </div>
            <h1 className="text-5xl sm:text-7xl font-black tracking-tight mb-6" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 900 }}>
              <span className="gradient-text">The Civilization</span>
            </h1>
            <p className="text-base text-white/35 max-w-xl mx-auto leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
              Five interconnected systems working in harmony. Each one essential. None sufficient alone.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Architecture Overview */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-black mb-4" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>
              <span className="gradient-text">Architecture</span>
            </h2>
            <p className="text-sm text-white/25 max-w-lg mx-auto" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
              The Ark is not a single product. It is an ecosystem of interoperable systems.
            </p>
          </motion.div>

          {/* System Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Shield, title: "Identity System", href: "/systems/identity",
                desc: "Decentralized identity with on-chain reputation. Your credentials are sovereign — impossible to revoke, universal across the ecosystem.",
                gradient: "from-[#00BD7D] to-[#006E4A]",
                specs: ["DID-native", "Reputation scoring", "Cross-chain", "Self-sovereign"],
              },
              {
                icon: Coins, title: "Treasury System", href: "/systems/treasury",
                desc: "Multi-sig wallets with full on-chain transparency. Every allocation visible to every citizen in real-time.",
                gradient: "from-[#D97706] to-[#92400E]",
                specs: ["Multi-sig governance", "Real-time analytics", "Streaming payments", "Public audit trail"],
              },
              {
                icon: Brain, title: "Intelligence System", href: "/systems/intelligence",
                desc: "Collective AI agents for research, analysis, and automation. Trained on civilization data, governed by civilization rules.",
                gradient: "from-[#7c3aed] to-[#4c1d95]",
                specs: ["AI agents", "On-chain inference", "Collective training", "Open models"],
              },
              {
                icon: Users, title: "Governance System", href: "/systems/governance",
                desc: "DAO-powered decision making. Proposals, voting, delegation, and execution — all transparent and automatic.",
                gradient: "from-[#16A34A] to-[#166534]",
                specs: ["Liquid delegation", "Quadratic voting", "Auto-execution", "Timelock security"],
              },
              {
                icon: Wrench, title: "Builder System", href: "/systems/builders",
                desc: "Developer infrastructure including grants, APIs, SDKs, and deployment tools. Build on The Ark without permission.",
                gradient: "from-[#DC2626] to-[#991B1B]",
                specs: ["Grant programs", "Public APIs", "SDK suite", "One-click deploy"],
              },
            ].map((system, i) => (
              <motion.div
                key={system.title}
                {...fadeInUp}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <Link href={system.href} className="perspective-card rounded-2xl p-7 h-full block group">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${system.gradient} flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                    <system.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold mb-3 text-white/80 group-hover:text-white transition-colors" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 700 }}>{system.title}</h3>
                  <p className="text-xs text-white/30 leading-relaxed mb-5" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>{system.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {system.specs.map((spec) => (
                      <span key={spec} className="text-[9px] px-2 py-0.5 rounded-full bg-white/[0.04] text-white/25 border border-white/[0.04]" style={{ fontFamily: 'var(--font-mono)', fontWeight: 500 }}>{spec}</span>
                    ))}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* How It All Connects */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="perspective-card rounded-2xl p-8 md:p-12 glow-primary">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div {...fadeInUp}>
                <h3 className="text-3xl font-bold mb-4 text-white/90" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>How It Connects</h3>
                <div className="space-y-4">
                  {[
                    { text: "Identity gates access to Treasury, Governance, Builder, and Intelligence systems", icon: Shield },
                    { text: "Treasury funds Builders, Intelligence training, and Governance proposals", icon: Coins },
                    { text: "Intelligence informs Governance decisions with data-driven analysis", icon: Brain },
                    { text: "Governance controls Treasury allocation and system upgrades", icon: Users },
                    { text: "Builders extend all systems with new applications and integrations", icon: Wrench },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      className="flex items-start gap-3"
                    >
                      <item.icon className="w-4 h-4 text-[#00BD7D]/50 mt-1 flex-shrink-0" />
                      <p className="text-xs text-white/35 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 400 }}>{item.text}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              <motion.div
                {...fadeInUp}
                className="flex items-center justify-center"
              >
                <div className="relative w-56 h-56">
                  {/* Concentric rings */}
                  {[3, 4, 5, 6].map((dur, i) => (
                    <motion.div
                      key={i}
                      className="absolute rounded-full border border-[#00BD7D]/20"
                      style={{ inset: `${i * 18}px` }}
                      animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }}
                      transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                    />
                  ))}
                  {/* Center */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#00BD7D] via-[#7c3aed] to-[#D97706] flex items-center justify-center glow-primary-lg"
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <Globe className="w-10 h-10 text-white" />
                    </motion.div>
                  </div>
                  {/* Orbiting icons */}
                  {[
                    { icon: Shield, angle: 0 },
                    { icon: Coins, angle: 72 },
                    { icon: Brain, angle: 144 },
                    { icon: Users, angle: 216 },
                    { icon: Wrench, angle: 288 },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-8 h-8 rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center"
                      style={{
                        top: `${50 + 42 * Math.sin((item.angle * Math.PI) / 180)}%`,
                        left: `${50 + 42 * Math.cos((item.angle * Math.PI) / 180)}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20 + i * 3, repeat: Infinity, ease: "linear" }}
                    >
                      <item.icon className="w-3.5 h-3.5 text-[#00BD7D]/60" />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#7c3aed]/[0.05] rounded-full blur-[80px]" />
        <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-4xl sm:text-5xl font-black mb-6" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 900 }}>
              <span className="gradient-text">Explore the Systems</span>
            </h2>
            <p className="text-sm text-white/30 mb-8 max-w-md mx-auto" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
              Each system is a world of its own. Dive in.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/systems/identity" className="ark-btn-primary inline-flex items-center justify-center gap-3">
                Start with Identity <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/manifesto" className="ark-btn inline-flex items-center justify-center gap-3">
                Read the Manifesto
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
