import Footer from "@/components/Footer";

export default function RoadmapPage() {
  const eras = [
    {
      era: "Era 1", title: "Foundation", status: "Active", period: "Q1-Q2 2026",
      milestones: [
        { title: "Core Architecture", desc: "Identity, treasury, and governance smart contracts deployed", done: true },
        { title: "Citizen Onboarding", desc: "Registration flow, wallet connection, DID issuance", done: true },
        { title: "Treasury Launch", desc: "Multi-sig treasury with transparent allocation", done: true },
        { title: "First Builders", desc: "Grant program and developer documentation", done: false },
      ],
    },
    {
      era: "Era 2", title: "Expansion", status: "Coming", period: "Q3-Q4 2026",
      milestones: [
        { title: "AI Agents", desc: "Research, governance, and treasury AI agents deployed", done: false },
        { title: "Governance Portal", desc: "Full DAO interface with proposal and voting system", done: false },
        { title: "Builder Ecosystem", desc: "SDK launch, hackathons, and ecosystem grants", done: false },
        { title: "Cross-Chain", desc: "Bridge infrastructure for multi-chain citizens", done: false },
      ],
    },
    {
      era: "Era 3", title: "Autonomy", status: "Roadmap", period: "Q1-Q2 2027",
      milestones: [
        { title: "Full Decentralization", desc: "Founding team steps back, full DAO control", done: false },
        { title: "AI Governance", desc: "AI-assisted proposal analysis and risk assessment", done: false },
        { title: "Treasury Yield", desc: "Automated yield strategies for treasury growth", done: false },
        { title: "Citizen Court", desc: "Decentralized dispute resolution system", done: false },
      ],
    },
    {
      era: "Era 4", title: "Civilization", status: "Vision", period: "2027+",
      milestones: [
        { title: "10,000 Citizens", desc: "Scaling the civilization to 10,000 active citizens", done: false },
        { title: "Global Governance", desc: "Multi-jurisdictional governance framework", done: false },
        { title: "Civilization Engine", desc: "Full operating system for digital civilization", done: false },
        { title: "Open Universe", desc: "Interoperability with other decentralized civilizations", done: false },
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="py-32 text-center relative">
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl sm:text-7xl font-black mb-6 gradient-text">Roadmap</h1>
          <p className="text-xl text-gray-400">The journey from foundation to civilization.</p>
        </div>
      </section>

      <section className="pb-32">
        <div className="max-w-4xl mx-auto px-4">
          <div className="space-y-12">
            {eras.map((era, i) => (
              <div key={era.era} className="glass rounded-3xl p-8 md:p-12">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <div className="text-sm text-cyan-400 mb-1">{era.era}</div>
                    <h2 className="text-3xl font-black">{era.title}</h2>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm px-4 py-1.5 rounded-full ${
                      era.status === "Active" ? "bg-green-500/10 text-green-400" :
                      era.status === "Coming" ? "bg-cyan-500/10 text-cyan-400" :
                      "bg-gray-500/10 text-gray-400"
                    }`}>
                      {era.status}
                    </div>
                    <div className="text-xs text-gray-600 mt-1">{era.period}</div>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {era.milestones.map((m) => (
                    <div key={m.title} className={`rounded-xl p-5 border ${m.done ? "border-green-500/20 bg-green-500/5" : "border-white/5"}`}>
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${m.done ? "bg-green-500 text-white" : "border border-white/20 text-gray-500"}`}>
                          {m.done ? "✓" : "○"}
                        </div>
                        <h4 className="font-semibold">{m.title}</h4>
                      </div>
                      <p className="text-sm text-gray-400 ml-9">{m.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
