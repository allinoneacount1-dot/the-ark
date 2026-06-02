import Footer from "@/components/Footer";

export default function BuildersPage() {
  return (
    <div className="min-h-screen">
      <section className="py-32 text-center relative">
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl sm:text-7xl font-black mb-6 gradient-text">Builders</h1>
          <p className="text-xl text-gray-400">Developer infrastructure for The Ark ecosystem.</p>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass rounded-2xl p-8 glow-blue">
              <h3 className="text-xl font-bold mb-2">Active Grants</h3>
              <div className="text-4xl font-black gradient-text">$2.4M</div>
              <p className="text-sm text-gray-500 mt-2">Distributed to 12 projects</p>
            </div>
            <div className="glass rounded-2xl p-8 glow-purple">
              <h3 className="text-xl font-bold mb-2">API Calls/mo</h3>
              <div className="text-4xl font-black gradient-text">4.2M</div>
              <p className="text-sm text-gray-500 mt-2">+38% from last month</p>
            </div>
            <div className="glass rounded-2xl p-8" style={{ boxShadow: "0 0 20px rgba(245,158,11,0.15)" }}>
              <h3 className="text-xl font-bold mb-2">SDK Downloads</h3>
              <div className="text-4xl font-black text-amber-400">18.7K</div>
              <p className="text-sm text-gray-500 mt-2">Across 4 languages</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 pb-32">
        <div className="max-w-6xl mx-auto px-4 space-y-8">
          {/* Grants */}
          <div className="glass rounded-3xl p-8">
            <h2 className="text-2xl font-bold mb-6">Available Grants</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: "DeFi Infrastructure", amount: "$50K-$200K", desc: "Lending, DEX, and yield protocol development." },
                { title: "AI Agent Development", amount: "$25K-$100K", desc: "Research, governance, and treasury AI agents." },
                { title: "Identity & Access", amount: "$30K-$150K", desc: "DID implementation, credential systems, and reputation." },
                { title: "Developer Tools", amount: "$10K-$75K", desc: "SDK improvements, testing frameworks, and documentation." },
              ].map((g) => (
                <div key={g.title} className="glass rounded-xl p-6 hover:border-cyan-500/30 transition-all">
                  <h3 className="font-bold mb-1">{g.title}</h3>
                  <div className="text-cyan-400 text-sm mb-2">{g.amount}</div>
                  <p className="text-sm text-gray-400">{g.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* SDKs */}
          <div className="glass rounded-3xl p-8">
            <h2 className="text-2xl font-bold mb-6">SDK & Documentation</h2>
            <div className="grid md:grid-cols-4 gap-4">
              {["TypeScript", "Python", "Rust", "JavaScript"].map((lang) => (
                <div key={lang} className="glass rounded-xl p-6 text-center hover:border-white/20 transition-all cursor-pointer">
                  <div className="text-lg font-bold mb-2">{lang}</div>
                  <div className="text-xs text-gray-500">v2.4.1</div>
                  <div className="text-xs text-cyan-400 mt-2">View Docs →</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
