"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Target, Eye, Rocket, Shield, Lock, Zap, Globe, Users } from "lucide-react";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <SectionHeader
        title="About The Ark"
        subtitle="Why we exist, what we believe, and where we are headed."
      />

      {/* Why The Ark Exists */}
      <Section number="01" title="Why The Ark Exists">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              The internet was built on a promise of openness and decentralization. That promise has been broken. Today, a handful of corporations control the vast majority of digital infrastructure, data, and identity.
            </p>
            <p className="text-gray-400 leading-relaxed">
              The Ark exists to restore that promise. Not through protest or regulation, but by building something better — a digital civilization where power is distributed, ownership is real, and every citizen has a voice.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Shield, label: "Sovereign Identity", color: "from-cyan-500 to-blue-600" },
              { icon: Lock, label: "Data Ownership", color: "from-purple-500 to-pink-600" },
              { icon: Globe, label: "Open Access", color: "from-green-500 to-emerald-600" },
              { icon: Users, label: "Collective Governance", color: "from-amber-500 to-orange-600" },
            ].map((item) => (
              <div key={item.label} className="glass rounded-xl p-6 text-center">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-3`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-sm font-medium">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* The Problem */}
      <Section number="02" title="The Problem">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Identity Theft", desc: "Your digital identity is fragmented across hundreds of platforms, each a potential point of failure and exploitation.", stat: "2.4B", statLabel: "records leaked yearly" },
              { title: "Data Exploitation", desc: "Your personal data is harvested, packaged, and sold without your meaningful consent or compensation.", stat: "$500B", statLabel: "data economy value" },
              { title: "Governance Capture", desc: "Decisions that affect billions are made by unelected boards in closed boardrooms.", stat: "5", statLabel: "companies control 90%" },
            ].map((problem) => (
              <motion.div key={problem.title} className="glass rounded-2xl p-8" whileHover={{ borderColor: "rgba(239,68,68,0.3)" }}>
                <h3 className="text-lg font-bold mb-3 text-red-400">{problem.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">{problem.desc}</p>
                <div className="text-3xl font-black text-red-400/50">{problem.stat}</div>
                <div className="text-xs text-gray-600">{problem.statLabel}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* The Mission */}
      <Section number="03" title="The Mission">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <p className="text-2xl font-light text-gray-300 leading-relaxed">
            &ldquo;To build the infrastructure for a self-sovereign digital civilization — where every human being owns their identity, controls their data, and has a voice in the systems that govern their digital lives.&rdquo;
          </p>
          <div className="flex items-center justify-center gap-8 pt-8">
            {[
              { icon: Target, label: "Focus" },
              { icon: Eye, label: "Vision" },
              { icon: Rocket, label: "Execution" },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <div className="w-16 h-16 rounded-full glass flex items-center justify-center mx-auto mb-3 glow-blue">
                  <item.icon className="w-7 h-7 text-cyan-400" />
                </div>
                <div className="text-sm font-medium">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Long-Term Vision */}
      <Section number="04" title="Long-Term Vision">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="glass rounded-3xl p-8 md:p-12 glow-purple">
            <div className="space-y-6 text-center">
              <Zap className="w-12 h-12 text-amber-400 mx-auto" />
              <h3 className="text-3xl font-bold">A World Where</h3>
              <div className="grid md:grid-cols-2 gap-6 text-left">
                {[
                  "Identity is truly owned by the individual — no platform can revoke it.",
                  "Data flows with consent, and value is shared with those who create it.",
                  "Governance is transparent, participatory, and accountable.",
                  "AI serves the collective intelligence, not corporate surveillance.",
                  "Builders are funded by the communities they serve, not venture capital.",
                  "Civilizational-scale coordination happens without centralized control.",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-xs font-bold text-white">{i + 1}</span>
                    </div>
                    <p className="text-gray-300">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Founding Principles */}
      <Section number="05" title="Founding Principles">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Radical Transparency", desc: "Every decision, every transaction, every allocation is visible to all citizens. No back rooms. No hidden agendas.", icon: Eye },
            { title: "Distributed Ownership", desc: "Power is distributed across citizens, not concentrated in founders or investors. The Ark belongs to its people.", icon: Users },
            { title: "Sovereign Identity", desc: "Your identity is yours. Self-owned, self-controlled, and universally recognized across the ecosystem.", icon: Shield },
            { title: "Collective Intelligence", desc: "AI agents serve the civilization — researching, analyzing, and advising based on collective data.", icon: Brain },
            { title: "Builder-First", desc: "The ecosystem is designed for builders. Grants, APIs, SDKs, and infrastructure to accelerate development.", icon: Wrench },
            { title: "Progressive Decentralization", desc: "We start centralized to move fast, then progressively hand over control to the community.", icon: Globe },
          ].map((principle, i) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-8 hover:border-white/20 transition-all"
            >
              <principle.icon className="w-8 h-8 text-cyan-400 mb-4" />
              <h3 className="text-xl font-bold mb-3">{principle.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{principle.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="py-24 text-center">
        <div className="max-w-2xl mx-auto px-4 space-y-8">
          <h2 className="text-4xl font-black gradient-text">Ready to Build?</h2>
          <p className="text-gray-400">
            The Ark is not built for spectators. Join the civilization.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="ark-btn-primary inline-flex items-center justify-center gap-2">
              Become a Citizen <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/manifesto" className="ark-btn inline-flex items-center justify-center gap-2">
              Read the Manifesto
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="py-32 text-center relative">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-cyan-500/5 to-purple-500/5 rounded-full blur-3xl" />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl sm:text-7xl font-black mb-6 gradient-text"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-gray-400"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}

function Section({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return (
    <section className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="text-sm font-mono text-cyan-500/50">{number}</span>
            <div className="w-12 h-px bg-cyan-500/30" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black">{title}</h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

/* Re-import icons */
import { Brain, Wrench } from "lucide-react";
