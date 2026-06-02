"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, ChevronRight } from "lucide-react";
import Footer from "@/components/Footer";

const chapters = [
  {
    number: "01",
    title: "The Old Internet",
    slug: "old-internet",
    content: `The internet began as a dream of liberation. A world where information flows freely, where distance is irrelevant, where every voice can be heard. TCP/IP connected machines. HTTP connected documents. HTML connected ideas. For a brief, beautiful moment, the internet was what its creators envisioned — an open frontier.

But frontiers attract settlers, and settlers build walls. The platforms that promised connection became prisons of attention. The tools that promised empowerment became instruments of extraction. Social media promised community and delivered addiction. Search promised knowledge and delivered advertising. Cloud promised freedom and delivered lock-in.

The old internet is not broken — it is working exactly as designed. It was designed to extract value from users and deliver it to shareholders. The algorithm does not care about your wellbeing. The platform does not care about your growth. Your attention is the product. Your data is the currency. Your loyalty is the trap.

We do not need to destroy the old internet. We need to build something better and let it render the obsolete irrelevant.`,
  },
  {
    number: "02",
    title: "The Ownership Crisis",
    slug: "ownership-crisis",
    content: "You do not own your digital life. Your social media accounts can be suspended. Your digital purchases can be revoked. Your game items exist at the pleasure of corporations. Your creative work is licensed to platforms the moment you upload. Your reputation is locked inside walled gardens. This is not ownership. This is tenancy. And the landlord can evict you at any time. The ownership crisis is not just about digital goods — it is about the fundamental right to exist in digital space. When a platform controls your identity, your connections, and your history, they control your digital existence. The Ark rejects this model entirely.",
  },
  {
    number: "03",
    title: "The Intelligence Revolution",
    slug: "intelligence-revolution",
    content: "Artificial intelligence is the most powerful technology ever created by humanity. It can write, reason, create, analyze, and decide. But today, AI serves the few. The most powerful models are controlled by a handful of corporations. Training data is harvested without consent. Outputs are monetized without sharing value. The intelligence revolution will either concentrate power into an unassailable corporate oligarchy, or it will distribute it to every human being on Earth. There is no middle ground. The Ark chooses distribution. Collective intelligence. AI agents that serve citizens, not shareholders.",
  },
  {
    number: "04",
    title: "The New Civilization",
    slug: "new-civilization",
    content: "Civilization is not just cities and governments. It is coordinated human activity at scale. Every coordination mechanism in history — tribes, kingdoms, nations, corporations — has been about solving the same problem: how do large groups of humans make collective decisions and share collective resources? Until now, every solution has required hierarchy. Someone at the top makes decisions. Everyone below follows. The Ark proposes something new: a civilization engine. Not a government. Not a company. An operating system for collective human coordination at scale.",
  },
  {
    number: "05",
    title: "The Ark",
    slug: "the-ark",
    content: "The Ark is the vessel. Not a destination, but a vehicle for journey. It carries the principles of sovereignty, transparency, intelligence, governance, and creation. Every citizen who boards adds to its strength. Every builder who contributes adds to its capability. Every idea that takes root adds to its intelligence. This is not a product launch. This is a founding. The Ark is open, and it will remain open. It is collectively owned, and it will remain collectively governed. It is a living digital civilization, and it grows with every citizen. Welcome aboard.",
  },
];

export default function ManifestoPage() {
  return (
    <div className="min-h-screen">
      <section className="py-32 text-center relative">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-purple-500/5 to-cyan-500/5 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-gray-300">The Ark Manifesto</span>
            </div>
            <h1 className="text-5xl sm:text-7xl font-black mb-6 gradient-text">Manifesto</h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              The core ideology behind a new digital civilization.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="space-y-8">
          {chapters.map((chapter, i) => (
            <motion.article
              key={chapter.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-3xl p-8 md:p-12 hover:border-white/20 transition-all"
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="text-sm font-mono text-cyan-500/50">Chapter {chapter.number}</span>
                <div className="w-12 h-px bg-cyan-500/30" />
              </div>
              <h2 className="text-3xl font-black mb-6">{chapter.title}</h2>
              <div className="prose prose-invert max-w-none">
                {chapter.content.split("\n\n").map((para, j) => (
                  <p key={j} className="text-gray-300 leading-relaxed mb-4">{para}</p>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-16 space-y-8">
          <h2 className="text-4xl font-black gradient-text">The Ark Awaits</h2>
          <p className="text-gray-400">Read. Understand. Build.</p>
          <Link href="/register" className="ark-btn-primary inline-flex items-center gap-2">
            Join the Civilization <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
