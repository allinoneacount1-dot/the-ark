"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
};

const staggerChild = (i: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay: i * 0.1, duration: 0.6 },
});

export default function ManifestoPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-32 md:py-40 overflow-hidden">
        <div className="absolute inset-0 vanishing-lines opacity-40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#00BD7D]/[0.04] rounded-full blur-[100px]" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <motion.div {...fadeInUp}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#00BD7D]/60 font-medium" style={{ fontFamily: 'var(--font-poppins)' }}>The Ark Manifesto</span>
            </div>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight mb-6" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 900 }}>
              <span className="gradient-text">The Covenant</span>
            </h1>
            <p className="text-base text-white/35 max-w-lg mx-auto leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
              The founding principles of a digital civilization. Not a whitepaper. A declaration.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Preamble */}
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4">
          <motion.div {...fadeInUp} className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[11px] text-[#00BD7D]/40 tracking-wider" style={{ fontFamily: 'var(--font-mono)', fontWeight: 500 }}>PREAMBLE</span>
              <div className="w-8 h-px bg-[#00BD7D]/20" />
            </div>
            <p className="text-2xl sm:text-3xl text-white/80 leading-snug mb-6" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>
              We are the generation that watched the internet become a prison.
            </p>
            <p className="text-base text-white/45 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
              We built our lives, our businesses, our identities on platforms that could delete us with a single algorithm update. We entrusted our most intimate data to corporations that sold it without hesitation. We accepted terms of service we never read because the alternative was exile from the digital world.
            </p>
          </motion.div>

          <div className="section-divider mb-16" />

          {/* Principle 1 */}
          <motion.div {...staggerChild(0)} className="mb-16">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-xl bg-[#00BD7D]/10 flex items-center justify-center flex-shrink-0">
                <span className="text-xl font-black text-[#00BD7D]" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 900 }}>I</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white/90 mb-3" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>Sovereign Identity</h3>
                <p className="text-sm text-white/40 leading-relaxed mb-3" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
                  Your identity belongs to you. Not to a platform, not to a corporation, not to a government. It is cryptographically secured, universally recognized, and impossible to revoke by any single authority.
                </p>
                <p className="text-sm text-white/25 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
                  Every citizen of The Ark owns their digital self. Your reputation, your credentials, your history — all portable, all yours.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Principle 2 */}
          <motion.div {...staggerChild(1)} className="mb-16">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-xl bg-[#7c3aed]/10 flex items-center justify-center flex-shrink-0">
                <span className="text-xl font-black text-[#7c3aed]" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 900 }}>II</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white/90 mb-3" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>Transparent Treasury</h3>
                <p className="text-sm text-white/40 leading-relaxed mb-3" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
                  Every coin, every allocation, every transaction is visible to all citizens. No hidden fees. No black-box accounting. No foundation insiders making backroom deals with your money.
                </p>
                <p className="text-sm text-white/25 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
                  The treasury is the lifeblood of the civilization. Its transparency is not a feature — it is a founding principle.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Principle 3 */}
          <motion.div {...staggerChild(2)} className="mb-16">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-xl bg-[#D97706]/10 flex items-center justify-center flex-shrink-0">
                <span className="text-xl font-black text-[#D97706]" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 900 }}>III</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white/90 mb-3" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>Collective Intelligence</h3>
                <p className="text-sm text-white/40 leading-relaxed mb-3" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
                  The power of AI should not be concentrated in the hands of a few corporations. The Ark's intelligence layer is open, collectively governed, and designed to serve the civilization — not to extract from it.
                </p>
                <p className="text-sm text-white/25 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
                  Agentic systems that research, analyze, and advise — owned by the many, not the few.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Principle 4 */}
          <motion.div {...staggerChild(3)} className="mb-16">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-xl bg-[#16A34A]/10 flex items-center justify-center flex-shrink-0">
                <span className="text-xl font-black text-[#16A34A]" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 900 }}>IV</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white/90 mb-3" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>Governance by Code</h3>
                <p className="text-sm text-white/40 leading-relaxed mb-3" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
                  Rules encoded in smart contracts. Proposals created by any citizen. Voting weighted by contribution and reputation. Execution automatic and transparent.
                </p>
                <p className="text-sm text-white/25 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
                  No kings, no CEOs, no unelected boards. The code is the constitution.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Principle 5 */}
          <motion.div {...staggerChild(4)} className="mb-16">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-xl bg-[#DC2626]/10 flex items-center justify-center flex-shrink-0">
                <span className="text-xl font-black text-[#DC2626]" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 900 }}>V</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white/90 mb-3" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>Builder Sovereignty</h3>
                <p className="text-sm text-white/40 leading-relaxed mb-3" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
                  Builders are the architects of civilization. The Ark provides the infrastructure — grants, APIs, SDKs, and tools — so builders can create without asking permission.
                </p>
                <p className="text-sm text-white/25 leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
                  What you build, you own. What you contribute, you're rewarded for.
                </p>
              </div>
            </div>
          </motion.div>

          <div className="section-divider mb-16" />

          {/* Closing */}
          <motion.div {...fadeInUp} className="text-center">
            <p className="text-lg text-white/50 italic mb-6 max-w-xl mx-auto leading-relaxed" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
              "We do not ask for permission to build the future. We build it, and invite the world to join."
            </p>
            <p className="text-sm text-white/20" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 400 }}>
              — The Founding Architects
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-[#00BD7D]/[0.05] rounded-full blur-[80px]" />
        <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl sm:text-4xl font-black mb-4" style={{ fontFamily: 'var(--font-oswald)', fontWeight: 700 }}>
              <span className="gradient-text">Join the Covenant</span>
            </h2>
            <p className="text-sm text-white/30 mb-8 max-w-md mx-auto" style={{ fontFamily: 'var(--font-poppins)', fontWeight: 300 }}>
              Read it. Believe it. Build it.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/register" className="ark-btn-primary inline-flex items-center justify-center gap-3 group">
                <span>Become a Citizen</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/civilization" className="ark-btn inline-flex items-center justify-center gap-3">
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
