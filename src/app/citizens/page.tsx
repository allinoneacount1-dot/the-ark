"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, Star, Award, TrendingUp, Shield } from "lucide-react";
import Footer from "@/components/Footer";

const citizens = [
  { name: "Alex Chen", role: "Architect", reputation: 9850, rank: "Genesis", achievements: 24, joined: "2025-01" },
  { name: "Sarah Miller", role: "Researcher", reputation: 8720, rank: "Pioneer", achievements: 18, joined: "2025-02" },
  { name: "Marcus Johnson", role: "Builder", reputation: 7650, rank: "Pioneer", achievements: 15, joined: "2025-03" },
  { name: "Yuki Tanaka", role: "Governor", reputation: 7200, rank: "Founder", achievements: 12, joined: "2025-01" },
  { name: "David Kim", role: "Developer", reputation: 6800, rank: "Citizen", achievements: 10, joined: "2025-04" },
  { name: "Elena Rodriguez", role: "Designer", reputation: 6500, rank: "Citizen", achievements: 9, joined: "2025-05" },
  { name: "James Wright", role: "Analyst", reputation: 5900, rank: "Citizen", achievements: 8, joined: "2025-06" },
  { name: "Priya Patel", role: "Strategist", reputation: 5500, rank: "Citizen", achievements: 7, joined: "2025-06" },
  { name: "Omar Hassan", role: "Governance", reputation: 5200, rank: "Citizen", achievements: 6, joined: "2025-07" },
  { name: "Lisa Zhang", role: "Researcher", reputation: 4800, rank: "Citizen", achievements: 5, joined: "2025-08" },
  { name: "Tom Baker", role: "Builder", reputation: 4500, rank: "Citizen", achievements: 5, joined: "2025-08" },
  { name: "Nina Volkov", role: "Developer", reputation: 4200, rank: "Citizen", achievements: 4, joined: "2025-09" },
];

const ranks = ["All", "Genesis", "Pioneer", "Founder", "Citizen"];

export default function CitizensPage() {
  const [search, setSearch] = useState("");
  const [activeRank, setActiveRank] = useState("All");

  const filtered = citizens.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.role.toLowerCase().includes(search.toLowerCase());
    const matchRank = activeRank === "All" || c.rank === activeRank;
    return matchSearch && matchRank;
  });

  return (
    <div className="min-h-screen">
      <section className="py-32 text-center relative">
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl sm:text-7xl font-black mb-6 gradient-text">Citizens</h1>
            <p className="text-xl text-gray-400">The people who build and govern The Ark.</p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: "Total Citizens", value: "2,847" },
              { label: "Active Builders", value: "412" },
              { label: "Governance Participants", value: "1,203" },
              { label: "Avg Reputation", value: "6,240" },
            ].map((stat) => (
              <div key={stat.label} className="glass rounded-xl p-6 text-center">
                <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search citizens..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 glass rounded-xl bg-transparent text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {ranks.map((rank) => (
                <button
                  key={rank}
                  onClick={() => setActiveRank(rank)}
                  className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                    activeRank === rank ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30" : "glass text-gray-400 hover:text-white"
                  }`}
                >
                  {rank}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Citizen Grid */}
      <section className="py-8 pb-32">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((citizen, i) => (
              <motion.div
                key={citizen.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl p-6 hover:border-white/20 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-xl font-bold">
                    {citizen.name[0]}
                  </div>
                  <div>
                    <h3 className="font-bold group-hover:text-cyan-400 transition-colors">{citizen.name}</h3>
                    <p className="text-sm text-gray-500">{citizen.role}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-amber-400 mb-1">
                      <Star className="w-4 h-4" />
                      <span className="font-bold">{citizen.reputation.toLocaleString()}</span>
                    </div>
                    <div className="text-xs text-gray-600">Reputation</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-green-400 mb-1">
                      <Award className="w-4 h-4" />
                      <span className="font-bold">{citizen.achievements}</span>
                    </div>
                    <div className="text-xs text-gray-600">Achievements</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-sm font-bold mb-1 ${
                      citizen.rank === "Genesis" ? "text-amber-400" :
                      citizen.rank === "Pioneer" ? "text-cyan-400" :
                      citizen.rank === "Founder" ? "text-purple-400" : "text-gray-400"
                    }`}>
                      {citizen.rank}
                    </div>
                    <div className="text-xs text-gray-600">Rank</div>
                  </div>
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
