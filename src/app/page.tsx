"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Shield,
  Brain,
  Coins,
  Users,
  Wrench,
  Globe,
  Lock,
  Zap,
  Star,
  ChevronDown,
} from "lucide-react";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* ==================== HERO ==================== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/3 rounded-full blur-3xl" />
        </div>

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-gray-300">Civilization Engine Active</span>
            </div>

            <h1 className="text-6xl sm:text-8xl lg:text-9xl font-black tracking-tighter mb-6">
              <span className="gradient-text">THE ARK</span>
            </h1>

            <p className="text-xl sm:text-2xl text-gray-400 max-w-2xl mx-auto mb-4">
              A Digital Civilization. Built by many, owned by all.
            </p>
            <p className="text-base text-gray-500 max-w-xl mx-auto mb-12">
              Where identity is sovereign, treasury is transparent, intelligence is collective, and governance is code.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register" className="ark-btn-primary text-lg inline-flex items-center justify-center gap-2">
                Become a Citizen <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/manifesto" className="ark-btn text-lg inline-flex items-center justify-center gap-2">
                Read the Manifesto
              </Link>
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="w-6 h-6 text-gray-500" />
          </motion.div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ==================== THE COLLAPSE ==================== */}
      <Section
        id="collapse"
        number="01"
        title="The Collapse"
        subtitle="The old internet is dying"
        animateDelay={0.1}
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              For decades, the internet grew as an open frontier. Then the gates closed. A handful of corporations turned the worlds information highway into a walled garden of surveillance, extraction, and control.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Your data became their product. Your attention became their currency. Your identity became their hostage. The platforms you built your life on can erase you with a single algorithm update.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400">5</div>
                <div className="text-xs text-gray-500">Tech Giants Control 90% of Data</div>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400">$2.4T</div>
                <div className="text-xs text-gray-500">Data Economy Value</div>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-400">0%</div>
                <div className="text-xs text-gray-500">User Ownership</div>
              </div>
            </div>
          </div>
          <div className="glass rounded-2xl p-8 glow-blue">
            <div className="space-y-4">
              <div className="h-2 bg-gradient-to-r from-cyan-500/20 to-transparent rounded" />
              <div className="h-2 bg-gradient-to-r from-purple-500/20 to-transparent rounded w-4/5" />
              <div className="h-2 bg-gradient-to-r from-amber-500/20 to-transparent rounded w-3/5" />
              <div className="h-2 bg-gradient-to-r from-red-500/20 to-transparent rounded w-2/5" />
              <div className="h-2 bg-gradient-to-r from-gray-500/20 to-transparent rounded w-1/5" />
            </div>
            <div className="mt-6 text-center">
              <div className="text-sm text-gray-500">Centralization Index</div>
              <div className="text-5xl font-bold text-red-400 mt-2">97%</div>
            </div>
          </div>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ==================== THE FLOOD ==================== */}
      <Section
        id="flood"
        number="02"
        title="The Flood"
        subtitle="Data exploitation at planetary scale"
        animateDelay={0.1}
      >
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <p className="text-lg text-gray-300 leading-relaxed">
            Every click, every scroll, every heartbeat tracked by your watch — harvested, packaged, and sold. The flood of data exploitation reached a point where privacy became a luxury good. AI systems trained on your digital twin made decisions about your life without your knowledge or consent.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
            {[
              { icon: Lock, label: "Data Breaches", value: "15B+", color: "text-red-400" },
              { icon: Brain, label: "AI Models Trained", value: "10K+", color: "text-purple-400" },
              { icon: Users, label: "Users Tracked", value: "4.9B", color: "text-cyan-400" },
              { icon: Globe, label: "Data Points/Person", value: "1.7K", color: "text-amber-400" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                className="glass rounded-xl p-6 text-center"
                whileHover={{ scale: 1.05, borderColor: "rgba(0,212,255,0.3)" }}
              >
                <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ==================== DISCOVERY ==================== */}
      <Section
        id="discovery"
        number="03"
        title="Discovery"
        subtitle="A new architecture for digital civilization"
        animateDelay={0.1}
      >
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                In the depths of the collapse, a group of builders, researchers, and dreamers discovered something: the technology for a truly decentralized civilization already existed. Blockchain, zero-knowledge proofs, decentralized identity, and AI — all the pieces were there. They just needed to be assembled.
              </p>
              <p className="text-gray-400 leading-relaxed">
                The Ark is that assembly. Not a company. Not a protocol. A civilization engine — an open, transparent, collectively-owned infrastructure for the next era of human coordination.
              </p>
            </div>
            <div className="relative">
              <div className="glass rounded-2xl p-8 glow-purple">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center">
                    <Star className="w-10 h-10 text-white" />
                  </div>
                  <div className="text-2xl font-bold gradient-text">The Discovery</div>
                  <p className="text-sm text-gray-400">
                    "The pieces were always there. We just needed the courage to assemble them."
                  </p>
                  <div className="text-xs text-gray-600">— The Founding Architects</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ==================== BOARDING ==================== */}
      <Section
        id="boarding"
        number="04"
        title="Boarding"
        subtitle="Join the civilization"
        animateDelay={0.1}
      >
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <p className="text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto">
            Boarding The Ark is not just creating an account. It is claiming your seat in a new form of civilization. Every citizen gets identity, voice, and stake.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { step: "01", title: "Create Identity", desc: "Your sovereign digital identity, owned by you alone." },
              { step: "02", title: "Connect Wallet", desc: "Link your wallet to establish your on-chain presence." },
              { step: "03", title: "Become Citizen", desc: "Complete onboarding and receive your Citizen credentials." },
            ].map((item) => (
              <motion.div
                key={item.step}
                className="glass rounded-xl p-6 text-left"
                whileHover={{ y: -5, borderColor: "rgba(0,212,255,0.3)" }}
              >
                <div className="text-4xl font-black text-cyan-500/20 mb-4">{item.step}</div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          <Link href="/register" className="ark-btn-primary inline-flex items-center gap-2 mt-8">
            Start Boarding <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ==================== DISTRICTS ==================== */}
      <Section
        id="districts"
        number="05"
        title="Districts"
        subtitle="Five pillars of civilization"
        animateDelay={0.1}
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Shield, title: "Identity", desc: "Sovereign digital identity. Self-owned, self-controlled, universally recognized.", color: "from-cyan-500 to-blue-600", href: "/systems/identity" },
            { icon: Coins, title: "Treasury", desc: "Transparent collective treasury. Every allocation visible, every transaction auditable.", color: "from-amber-500 to-orange-600", href: "/systems/treasury" },
            { icon: Brain, title: "Intelligence", desc: "Collective AI layer. Agents that research, analyze, and advise the civilization.", color: "from-purple-500 to-pink-600", href: "/systems/intelligence" },
            { icon: Users, title: "Governance", desc: "DAO-powered decision making. Proposals, voting, and execution — all on-chain.", color: "from-green-500 to-emerald-600", href: "/systems/governance" },
            { icon: Wrench, title: "Builders", desc: "Developer infrastructure. Grants, APIs, SDKs, and tools for ecosystem builders.", color: "from-red-500 to-rose-600", href: "/systems/builders" },
          ].map((district, i) => (
            <motion.div
              key={district.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={district.href} className="block glass rounded-2xl p-8 h-full hover:border-white/20 transition-all group">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${district.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <district.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{district.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{district.desc}</p>
                <div className="mt-6 text-cyan-400 text-sm flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      <div className="section-divider" />

      {/* ==================== CIVILIZATION ENGINE ==================== */}
      <Section
        id="engine"
        number="06"
        title="Civilization Engine"
        subtitle="The operating system for a new world"
        animateDelay={0.1}
      >
        <div className="max-w-5xl mx-auto">
          <div className="glass rounded-3xl p-8 md:p-12 glow-blue">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold">How It Works</h3>
                <div className="space-y-4">
                  {[
                    { label: "Identity Layer", desc: "DID-based identity with reputation scoring" },
                    { label: "Treasury Layer", desc: "Multi-sig wallets with transparent allocation" },
                    { label: "Intelligence Layer", desc: "AI agents for research, analysis, and automation" },
                    { label: "Governance Layer", desc: "Proposal creation, voting, and execution engine" },
                    { label: "Builder Layer", desc: "Grants, APIs, and SDKs for ecosystem development" },
                  ].map((item, i) => (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-cyan-400 text-sm font-bold">{i + 1}</span>
                      </div>
                      <div>
                        <div className="font-semibold text-sm">{item.label}</div>
                        <div className="text-xs text-gray-500">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative w-64 h-64">
                  {/* Animated rings */}
                  <div className="absolute inset-0 rounded-full border border-cyan-500/20 animate-ping" style={{ animationDuration: "3s" }} />
                  <div className="absolute inset-4 rounded-full border border-purple-500/20 animate-ping" style={{ animationDuration: "4s" }} />
                  <div className="absolute inset-8 rounded-full border border-amber-500/20 animate-ping" style={{ animationDuration: "5s" }} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-400 via-purple-500 to-amber-500 flex items-center justify-center">
                      <Zap className="w-10 h-10 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ==================== FUTURE ==================== */}
      <Section
        id="future"
        number="07"
        title="The Future"
        subtitle="What we are building toward"
        animateDelay={0.1}
      >
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <p className="text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto">
            The Ark is not a destination. It is a vessel. A living, evolving digital civilization that grows with every citizen who boards, every builder who contributes, and every idea that takes root.
          </p>
          <div className="grid md:grid-cols-4 gap-6 pt-8">
            {[
              { era: "Era 1", title: "Foundation", status: "Active" },
              { era: "Era 2", title: "Expansion", status: "Coming" },
              { era: "Era 3", title: "Autonomy", status: "Roadmap" },
              { era: "Era 4", title: "Civilization", status: "Vision" },
            ].map((era, i) => (
              <motion.div
                key={era.era}
                className="glass rounded-xl p-6"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-xs text-gray-500 mb-2">{era.era}</div>
                <div className="text-lg font-bold mb-2">{era.title}</div>
                <div className={`text-xs px-3 py-1 rounded-full inline-block ${
                  era.status === "Active" ? "bg-green-500/10 text-green-400" :
                  era.status === "Coming" ? "bg-cyan-500/10 text-cyan-400" :
                  "bg-gray-500/10 text-gray-400"
                }`}>
                  {era.status}
                </div>
              </motion.div>
            ))}
          </div>
          <Link href="/roadmap" className="ark-btn inline-flex items-center gap-2 mt-8">
            View Full Roadmap <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </Section>

      <div className="section-divider" />

      {/* ==================== BECOME CITIZEN CTA ==================== */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-cyan-500/5 via-purple-500/5 to-amber-500/5 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-6xl font-black mb-6">
              <span className="gradient-text">Become a Citizen</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-xl mx-auto mb-10">
              The Ark is not built for spectators. It is built for those willing to shape the future of digital civilization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register" className="ark-btn-primary text-lg inline-flex items-center justify-center gap-2">
                Board The Ark <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/civilization" className="ark-btn text-lg inline-flex items-center justify-center gap-2">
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

/* ==================== SECTION WRAPPER ==================== */
function Section({
  id,
  number,
  title,
  subtitle,
  children,
  animateDelay = 0,
}: {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  animateDelay?: number;
}) {
  return (
    <section id={id} className="py-24 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: animateDelay }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="text-sm font-mono text-cyan-500/50">{number}</span>
            <div className="w-12 h-px bg-cyan-500/30" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-black mb-3">{title}</h2>
          <p className="text-lg text-gray-500">{subtitle}</p>
        </motion.div>
        {children}
      </div>
    </section>
  );
}
