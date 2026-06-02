"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight, Shield, Brain, Coins, Users, Wrench, Globe, Lock, Zap, Star, ChevronDown,
} from "lucide-react";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen" style={{ perspective: "1200px" }}>

      {/* ═══════ HERO — Vanishing Point ═══════ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Vanishing point background */}
        <div className="absolute inset-0 vanishing-lines opacity-60" />
        <div className="absolute inset-0 isometric-grid" />

        {/* Orb layers at different Z-depths */}
        <div className="absolute top-[15%] left-[20%] w-[500px] h-[500px] rounded-full bg-[#00BD7D]/[0.03] blur-[100px] layer-bg" />
        <div className="absolute bottom-[10%] right-[15%] w-[400px] h-[400px] rounded-full bg-purple-500/[0.02] blur-[80px] layer-bg" />
        <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-[#00BD7D]/[0.04] blur-[60px]" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40, rotateX: 5 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Status badge — floating terminal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full mb-10 relative"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
                border: "1px solid rgba(255,255,255,0.06)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.03)",
              }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#00BD7D] animate-pulse" />
              <span className="text-[11px] uppercase tracking-[0.15em] text-white/40" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 500 }}>
                Civilization Engine Active
              </span>
            </motion.div>

            {/* Title — massive with depth glow */}
            <h1 className="text-7xl sm:text-[100px] lg:text-[130px] font-black tracking-[-0.04em] leading-[0.85] mb-8 relative" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 900 }}>
              <span className="relative">
                <span className="gradient-text">THE</span>
                <br />
                <span className="gradient-text">ARK</span>
                {/* Depth shadow text */}
                <span className="absolute inset-0 gradient-text opacity-20 blur-2xl pointer-events-none">THE ARK</span>
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-white/40 max-w-xl mx-auto mb-3 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
              A Digital Civilization. Built by many, owned by all.
            </p>
            <p className="text-sm text-white/20 max-w-lg mx-auto mb-14 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
              Where identity is sovereign, treasury is transparent, intelligence is collective, and governance is code.
            </p>

            {/* CTA buttons — elevated with isometric shadow */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/register" className="group relative">
                <div className="absolute inset-0 rounded-xl bg-[#00BD7D]/30 blur-md translate-y-1 group-hover:translate-y-2 transition-transform" />
                <div className="relative inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-sm font-semibold text-[#020204] transition-all duration-300 group-hover:translate-y-[-2px]"
                  style={{
                    background: "linear-gradient(135deg, #00BD7D, #00E599)",
                    boxShadow: "0 4px 24px rgba(0,189,125,0.3), inset 0 1px 0 rgba(255,255,255,0.2)",
                    fontFamily: 'var(--font-poppins)', fontWeight: 600,
                  }}
                >
                  Become a Citizen <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
              <Link href="/manifesto"
                className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-sm font-medium text-white/60 hover:text-white transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
                  border: "1px solid rgba(255,255,255,0.08)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.03)",
                  fontFamily: 'var(--font-poppins)', fontWeight: 500,
                }}
              >
                Read the Manifesto
              </Link>
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-5 h-5 text-white/15" />
          </motion.div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══════ SECTION: The Collapse — Layered panels ═══════ */}
      <Section number="01" title="The Collapse" subtitle="The old internet is dying" animateDelay={0.1}>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <p className="text-base text-white/50 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
              For decades, the internet grew as an open frontier. Then the gates closed. A handful of corporations turned the world's information highway into a walled garden of surveillance, extraction, and control.
            </p>
            <p className="text-sm text-white/30 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
              Your data became their product. Your attention became their currency. Your identity became their hostage. The platforms you built your life on can erase you with a single algorithm update.
            </p>
            {/* Stats — isometric row */}
            <div className="flex items-center gap-6 pt-4">
              {[
                { value: "5", label: "Tech Giants Control 90% of Data", color: "text-[#00BD7D]" },
                { value: "$2.4T", label: "Data Economy Value", color: "text-purple-400" },
                { value: "0%", label: "User Ownership", color: "text-[#D97706]" },
              ].map((stat, i) => (
                <div key={stat.label} className="text-center">
                  <div className={`text-2xl font-bold ${stat.color}`} style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>{stat.value}</div>
                  <div className="text-[10px] text-white/20 mt-1 max-w-[100px]" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 400 }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          {/* Visualization card — perspective depth */}
          <div className="perspective-card-layered">
            <div className="perspective-card rounded-2xl p-8">
              <div className="space-y-3">
                {[100, 80, 60, 40, 20].map((w, i) => (
                  <div key={i} className="h-2 rounded-full overflow-hidden bg-white/[0.03]">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width: `${w}%`,
                        background: i === 0 ? "linear-gradient(90deg, #00BD7D, #00E599)" : i === 1 ? "linear-gradient(90deg, #7c3aed, #a855f7)" : i === 2 ? "linear-gradient(90deg, #D97706, #f59e0b)" : i === 3 ? "linear-gradient(90deg, #DC2626, #ef4444)" : "linear-gradient(90deg, #374151, #4B5563)",
                        opacity: 0.4,
                      }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-6 text-center">
                <div className="text-[10px] uppercase tracking-[0.15em] text-white/20 mb-1" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 500 }}>Centralization Index</div>
                <div className="text-5xl font-black text-[#DC2626]" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 900 }}>97%</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ═══════ SECTION: The Flood — Floating stat cards ═══════ */}
      <Section number="02" title="The Flood" subtitle="Data exploitation at planetary scale" animateDelay={0.1}>
        <div className="max-w-4xl mx-auto text-center space-y-10">
          <p className="text-base text-white/45 leading-relaxed max-w-2xl mx-auto" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
            Every click, every scroll, every heartbeat tracked by your watch — harvested, packaged, and sold. The flood of data exploitation reached a point where privacy became a luxury good.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Lock, label: "Data Breaches", value: "15B+", color: "#DC2626" },
              { icon: Brain, label: "AI Models Trained", value: "10K+", color: "#7c3aed" },
              { icon: Users, label: "Users Tracked", value: "4.9B", color: "#00BD7D" },
              { icon: Globe, label: "Data Points/Person", value: "1.7K", color: "#D97706" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="perspective-card rounded-xl p-5 text-center group"
              >
                <stat.icon className="w-6 h-6 mx-auto mb-3" style={{ color: stat.color }} />
                <div className="text-xl font-bold" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700, color: stat.color }}>{stat.value}</div>
                <div className="text-[10px] text-white/25 mt-1" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 400 }}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ═══════ SECTION: Discovery — Layered reveal ═══════ */}
      <Section number="03" title="Discovery" subtitle="A new architecture for digital civilization" animateDelay={0.1}>
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <p className="text-base text-white/45 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
                In the depths of the collapse, a group of builders, researchers, and dreamers discovered something: the technology for a truly decentralized civilization already existed.
              </p>
              <p className="text-sm text-white/30 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
                The Ark is that assembly. Not a company. Not a protocol. A civilization engine — an open, transparent, collectively-owned infrastructure for the next era of human coordination.
              </p>
            </div>
            {/* Quote card — elevated with glow */}
            <div className="perspective-card-layered">
              <div className="perspective-card rounded-2xl p-8 text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#00BD7D] to-[#006E4A] flex items-center justify-center mb-5 shadow-[0_4px_20px_rgba(0,189,125,0.2)]">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <div className="text-xl font-bold gradient-text mb-3" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>The Discovery</div>
                <p className="text-sm text-white/30 italic leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
                  "The pieces were always there. We just needed the courage to assemble them."
                </p>
                <div className="text-[10px] text-white/15 mt-3" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 400 }}>— The Founding Architects</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ═══════ SECTION: Boarding — Step cards with depth ═══════ */}
      <Section number="04" title="Boarding" subtitle="Join the civilization" animateDelay={0.1}>
        <div className="max-w-4xl mx-auto text-center space-y-10">
          <p className="text-base text-white/45 leading-relaxed max-w-xl mx-auto" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
            Boarding The Ark is not just creating an account. It is claiming your seat in a new form of civilization. Every citizen gets identity, voice, and stake.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { step: "01", title: "Create Identity", desc: "Your sovereign digital identity, owned by you alone." },
              { step: "02", title: "Connect Wallet", desc: "Link your wallet to establish your on-chain presence." },
              { step: "03", title: "Become Citizen", desc: "Complete onboarding and receive your Citizen credentials." },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="perspective-card rounded-xl p-6 text-left group"
              >
                <div className="text-4xl font-black text-white/[0.06] mb-4" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 900 }}>{item.step}</div>
                <h3 className="text-base font-bold mb-2 text-white/80" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 600 }}>{item.title}</h3>
                <p className="text-xs text-white/30 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
          <Link href="/register" className="group relative inline-block mt-4">
            <div className="absolute inset-0 rounded-xl bg-[#00BD7D]/30 blur-md translate-y-1 group-hover:translate-y-2 transition-transform" />
            <div className="relative inline-flex items-center gap-2.5 px-8 py-4 rounded-xl text-sm font-semibold text-[#020204] transition-all duration-300 group-hover:translate-y-[-2px]"
              style={{
                background: "linear-gradient(135deg, #00BD7D, #00E599)",
                boxShadow: "0 4px 24px rgba(0,189,125,0.3), inset 0 1px 0 rgba(255,255,255,0.2)",
                fontFamily: 'var(--font-poppins)', fontWeight: 600,
              }}
            >
              Start Boarding <ArrowRight className="w-4 h-4" />
            </div>
          </Link>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ═══════ SECTION: Districts — 3D card grid ═══════ */}
      <Section number="05" title="Districts" subtitle="Five pillars of civilization" animateDelay={0.1}>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: Shield, title: "Identity", desc: "Sovereign digital identity. Self-owned, self-controlled, universally recognized.", gradient: "from-[#00BD7D] to-[#006E4A]", href: "/systems/identity" },
            { icon: Coins, title: "Treasury", desc: "Transparent collective treasury. Every allocation visible, every transaction auditable.", gradient: "from-[#D97706] to-[#92400E]", href: "/systems/treasury" },
            { icon: Brain, title: "Intelligence", desc: "Collective AI layer. Agents that research, analyze, and advise the civilization.", gradient: "from-[#7c3aed] to-[#4c1d95]", href: "/systems/intelligence" },
            { icon: Users, title: "Governance", desc: "DAO-powered decision making. Proposals, voting, and execution — all on-chain.", gradient: "from-[#16A34A] to-[#166534]", href: "/systems/governance" },
            { icon: Wrench, title: "Builders", desc: "Developer infrastructure. Grants, APIs, SDKs, and tools for ecosystem builders.", gradient: "from-[#DC2626] to-[#991B1B]", href: "/systems/builders" },
          ].map((district, i) => (
            <motion.div
              key={district.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link href={district.href} className="perspective-card rounded-2xl p-7 h-full block group">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${district.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <district.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-white/80" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 700 }}>{district.title}</h3>
                <p className="text-xs text-white/30 leading-relaxed mb-4" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>{district.desc}</p>
                <div className="text-[11px] text-[#00BD7D] flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 500 }}>
                  Explore <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      <div className="section-divider" />

      {/* ═══════ SECTION: Civilization Engine — Layered visualization ═══════ */}
      <Section number="06" title="Civilization Engine" subtitle="The operating system for a new world" animateDelay={0.1}>
        <div className="max-w-5xl mx-auto">
          <div className="perspective-card rounded-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-white/80" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>How It Works</h3>
                <div className="space-y-4">
                  {[
                    { label: "Identity Layer", desc: "DID-based identity with reputation scoring", color: "#00BD7D" },
                    { label: "Treasury Layer", desc: "Multi-sig wallets with transparent allocation", color: "#D97706" },
                    { label: "Intelligence Layer", desc: "AI agents for research, analysis, and automation", color: "#7c3aed" },
                    { label: "Governance Layer", desc: "Proposal creation, voting, and execution engine", color: "#16A34A" },
                    { label: "Builder Layer", desc: "Grants, APIs, and SDKs for ecosystem development", color: "#DC2626" },
                  ].map((item, i) => (
                    <div key={item.label} className="flex items-start gap-3 group">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: `${item.color}15` }}>
                        <span className="text-xs font-bold" style={{ color: item.color, fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{i + 1}</span>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white/70" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 600 }}>{item.label}</div>
                        <div className="text-[11px] text-white/25" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 400 }}>{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Animated rings — depth visualization */}
              <div className="flex items-center justify-center">
                <div className="relative w-56 h-56">
                  {[3, 4, 5].map((duration, i) => (
                    <div
                      key={i}
                      className="absolute rounded-full border"
                      style={{
                        inset: `${i * 20}px`,
                        borderColor: `rgba(0,189,125,${0.15 - i * 0.03})`,
                        animation: `ping ${duration}s cubic-bezier(0, 0, 0.2, 1) infinite`,
                      }}
                    />
                  ))}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00BD7D] via-[#7c3aed] to-[#D97706] flex items-center justify-center shadow-[0_4px_30px_rgba(0,189,125,0.3)]">
                      <Zap className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ═══════ SECTION: The Future — Era timeline ═══════ */}
      <Section number="07" title="The Future" subtitle="What we are building toward" animateDelay={0.1}>
        <div className="max-w-4xl mx-auto text-center space-y-10">
          <p className="text-base text-white/45 leading-relaxed max-w-xl mx-auto" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
            The Ark is not a destination. It is a vessel. A living, evolving digital civilization that grows with every citizen who boards.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { era: "Era 1", title: "Foundation", status: "Active", active: true },
              { era: "Era 2", title: "Expansion", status: "Coming", active: false },
              { era: "Era 3", title: "Autonomy", status: "Roadmap", active: false },
              { era: "Era 4", title: "Civilization", status: "Vision", active: false },
            ].map((era, i) => (
              <motion.div
                key={era.era}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="perspective-card rounded-xl p-5"
              >
                <div className="text-[10px] uppercase tracking-[0.15em] text-white/20 mb-2" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 500 }}>{era.era}</div>
                <div className="text-base font-bold text-white/70 mb-3" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>{era.title}</div>
                <div className={`text-[10px] px-2.5 py-1 rounded-full inline-block ${era.active ? "bg-[#00BD7D]/10 text-[#00BD7D]" : "bg-white/[0.03] text-white/25"}`} style={{ fontFamily: 'var(--font-poppins)', fontWeight: 500 }}>
                  {era.status}
                </div>
              </motion.div>
            ))}
          </div>
          <Link href="/roadmap"
            className="group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-medium text-white/50 hover:text-white transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
              fontFamily: 'var(--font-poppins)', fontWeight: 500,
            }}
          >
            View Full Roadmap <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ═══════ FINAL CTA — Elevated beacon ═══════ */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#00BD7D]/[0.03] rounded-full blur-[80px]" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight mb-6" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 900 }}>
              <span className="gradient-text">Become a Citizen</span>
            </h2>
            <p className="text-base text-white/35 max-w-md mx-auto mb-10 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
              The Ark is not built for spectators. It is built for those willing to shape the future of digital civilization.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/register" className="group relative">
                <div className="absolute inset-0 rounded-xl bg-[#00BD7D]/30 blur-md translate-y-1 group-hover:translate-y-2 transition-transform" />
                <div className="relative inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-sm font-semibold text-[#020204] transition-all duration-300 group-hover:translate-y-[-2px]"
                  style={{
                    background: "linear-gradient(135deg, #00BD7D, #00E599)",
                    boxShadow: "0 4px 24px rgba(0,189,125,0.3), inset 0 1px 0 rgba(255,255,255,0.2)",
                    fontFamily: 'var(--font-poppins)', fontWeight: 600,
                  }}
                >
                  Board The Ark <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
              <Link href="/civilization"
                className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-sm font-medium text-white/50 hover:text-white transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
                  border: "1px solid rgba(255,255,255,0.08)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                  fontFamily: 'var(--font-poppins)', fontWeight: 500,
                }}
              >
                Explore the Ecosystem
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

/* ═══════ Section wrapper with perspective ═══════ */
function Section({
  number, title, subtitle, children, animateDelay = 0,
}: {
  number: string; title: string; subtitle: string; children: React.ReactNode; animateDelay?: number;
}) {
  return (
    <section className="py-20 md:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: animateDelay }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[11px] font-mono text-[#00BD7D]/30 tracking-wider" style={{ fontFamily: 'var(--font-mono)', fontWeight: 500 }}>{number}</span>
            <div className="w-8 h-px bg-[#00BD7D]/15" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-2 text-white/90" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>{title}</h2>
          <p className="text-sm text-white/25" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 400 }}>{subtitle}</p>
        </motion.div>
        {children}
      </div>
    </section>
  );
}
