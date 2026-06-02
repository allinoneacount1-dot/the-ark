"use client";
import { motion } from "framer-motion";
import { ArrowRight, Users, DollarSign, Activity } from "lucide-react";
import Footer from "@/components/Footer";

const projects = [
  { name: "ArkID", category: "Identity", status: "Live", funding: "$2.4M", builders: 12, desc: "Decentralized identity protocol for The Ark citizens." },
  { name: "ArkFi", category: "DeFi", status: "Live", funding: "$5.1M", builders: 8, desc: "Decentralized exchange and liquidity infrastructure." },
  { name: "MindCollective", category: "AI", status: "Beta", funding: "$1.8M", builders: 6, desc: "AI agent network for collective intelligence." },
  { name: "GovPortal", category: "Governance", status: "Live", funding: "$800K", builders: 4, desc: "DAO governance interface and voting system." },
  { name: "BuildKit", category: "Infrastructure", status: "Alpha", funding: "$1.2M", builders: 15, desc: "SDK and developer toolkit for Ark ecosystem." },
  { name: "ArkBridge", category: "Infrastructure", status: "Development", funding: "$3.0M", builders: 7, desc: "Cross-chain bridge for multi-chain interoperability." },
  { name: "RepScore", category: "Identity", status: "Beta", funding: "$600K", builders: 3, desc: "Reputation scoring and verification system." },
  { name: "TreasuryLens", category: "Treasury", status: "Live", funding: "$400K", builders: 5, desc: "Real-time treasury analytics and reporting." },
  { name: "CitizenOS", category: "Social", status: "Concept", funding: "$200K", builders: 2, desc: "Social layer for citizen interaction and collaboration." },
];

const categories = ["All", "Identity", "DeFi", "AI", "Governance", "Infrastructure", "Treasury", "Social"];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen">
      <section className="py-32 text-center relative">
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl sm:text-7xl font-black mb-6 gradient-text">Projects</h1>
            <p className="text-xl text-gray-400">Ecosystem projects building the future of The Ark.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 pb-32">
        <div className="max-w-6xl mx-auto px-4">
          {/* Category filter */}
          <div className="flex gap-2 flex-wrap mb-8">
            {categories.map((cat) => (
              <button key={cat} className="px-4 py-2 rounded-lg text-sm glass text-gray-400 hover:text-white transition-colors">
                {cat}
              </button>
            ))}
          </div>

          {/* Projects grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl p-6 hover:border-white/20 transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold group-hover:text-cyan-400 transition-colors">{project.name}</h3>
                  <span className={`text-xs px-3 py-1 rounded-full ${
                    project.status === "Live" ? "bg-green-500/10 text-green-400" :
                    project.status === "Beta" ? "bg-cyan-500/10 text-cyan-400" :
                    project.status === "Alpha" ? "bg-amber-500/10 text-amber-400" :
                    "bg-gray-500/10 text-gray-400"
                  }`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mb-4">{project.desc}</p>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1"><DollarSign className="w-3 h-3" />{project.funding}</div>
                  <div className="flex items-center gap-1"><Users className="w-3 h-3" />{project.builders} builders</div>
                  <div className="ml-auto text-cyan-400">{project.category}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
