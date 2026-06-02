"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, Brain, Coins, Users, Wrench, ArrowRight, Globe, Lock, Zap } from "lucide-react";
import Footer from "@/components/Footer";

const systems = [
  {
    icon: Shield, title: "Identity", color: "from-cyan-500 to-blue-600",
    desc: "Self-sovereign digital identity. Decentralized identifiers, verifiable credentials, and reputation systems that put citizens in control of their digital presence.",
    features: ["DID-based identity", "Verifiable credentials", "Reputation scoring", "Cross-platform recognition"],
    href: "/systems/identity",
  },
  {
    icon: Coins, title: "Treasury", color: "from-amber-500 to-orange-600",
    desc: "Transparent collective treasury. Multi-sig wallets, on-chain governance for allocations, and real-time visibility into every transaction and holding.",
    features: ["Multi-sig security", "On-chain allocation", "Real-time audit", "Yield strategies"],
    href: "/systems/treasury",
  },
  {
    icon: Brain, title: "Intelligence", color: "from-purple-500 to-pink-600",
    desc: "Collective AI layer. Research agents, governance advisors, treasury analysts, and builder tools — all powered by AI that serves the civilization.",
    features: ["Research agents", "Governance advisors", "Treasury analysis", "Automated reporting"],
    href: "/systems/intelligence",
  },
  {
    icon: Users, title: "Governance", color: "from-green-500 to-emerald-600",
    desc: "DAO-powered collective decision making. Proposal creation, delegation, voting, and execution — all transparent and on-chain.",
    features: ["Proposal system", "Delegated voting", "On-chain execution", "Governance history"],
    href: "/systems/governance",
  },
  {
    icon: Wrench, title: "Builders", color: "from-red-500 to-rose-600",
    desc: "Developer infrastructure for the ecosystem. Grants, APIs, SDKs, templates, and documentation to accelerate ecosystem development.",
    features: ["Grant programs", "API access", "SDK libraries", "Developer docs"],
    href: "/systems/builders",
  },
];

export default function CivilizationPage() {
  return (
    <div className="min-h-screen">
      <section className="py-32 text-center relative">
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl sm:text-7xl font-black mb-6 gradient-text">Civilization</h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Five interconnected systems working in harmony.
            </p>
          </motion.div>
        </div>
      </section>

      {/* System Map */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="glass rounded-3xl p-8 md:p-12 glow-blue">
            <div className="grid grid-cols-5 gap-4 mb-8">
              {systems.map((sys) => (
                <div key={sys.title} className="text-center">
                  <Link href={sys.href} className="group">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${sys.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                      <sys.icon className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-sm font-medium">{sys.title}</span>
                  </Link>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-px bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-amber-500/20" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* System Details */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 space-y-8">
          {systems.map((sys, i) => (
            <motion.div
              key={sys.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-8 md:p-12 hover:border-white/20 transition-all"
            >
              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${sys.color} flex items-center justify-center`}>
                      <sys.icon className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold">{sys.title}</h2>
                  </div>
                  <p className="text-gray-400 leading-relaxed">{sys.desc}</p>
                  <Link href={sys.href} className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors">
                    Explore {sys.title} System <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Features</h4>
                  {sys.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm text-gray-300">
                      <Zap className="w-3 h-3 text-cyan-500" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center">
        <div className="max-w-2xl mx-auto px-4 space-y-8">
          <h2 className="text-4xl font-black gradient-text">Explore the Systems</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/systems/identity" className="ark-btn-primary inline-flex items-center justify-center gap-2">
              Start with Identity <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/register" className="ark-btn inline-flex items-center justify-center gap-2">
              Become a Citizen
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
