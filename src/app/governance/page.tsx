import Footer from "@/components/Footer";

export default function GovernancePage() {
  const proposals = [
    { id: "PROP-012", title: "Treasury Allocation: Builder Grants Q3", author: "Marcus J.", status: "Active", votes: { for: 1247, against: 89, abstain: 34 }, quorum: "18.2%", endsIn: "3d 14h" },
    { id: "PROP-011", title: "Identity System v2 Upgrade", author: "Sarah M.", status: "Active", votes: { for: 2103, against: 45, abstain: 12 }, quorum: "31.5%", endsIn: "1d 8h" },
    { id: "PROP-010", title: "AI Agent: Treasury Advisor Deployment", author: "Alex C.", status: "Passed", votes: { for: 3421, against: 234, abstain: 56 }, quorum: "52.1%", endsIn: "Ended" },
    { id: "PROP-009", title: "Cross-Chain Bridge: LayerZero Integration", author: "David K.", status: "Passed", votes: { for: 2890, against: 445, abstain: 78 }, quorum: "50.7%", endsIn: "Ended" },
    { id: "PROP-008", title: "Citizen Reputation v2 Scoring", author: "Yuki T.", status: "Failed", votes: { for: 1234, against: 2100, abstain: 89 }, quorum: "51.2%", endsIn: "Ended" },
    { id: "PROP-007", title: "Ecosystem Fund: $5M Allocation", author: "Alex C.", status: "Passed", votes: { for: 4100, against: 320, abstain: 45 }, quorum: "65.8%", endsIn: "Ended" },
  ];

  return (
    <div className="min-h-screen">
      <section className="py-32 text-center relative">
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl sm:text-7xl font-black mb-6 gradient-text">Governance</h1>
          <p className="text-xl text-gray-400">The collective decision-making engine of The Ark.</p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: "Active Proposals", value: "2" },
              { label: "Total Proposals", value: "47" },
              { label: "Participation Rate", value: "68.3%" },
              { label: "Citizens Voted", value: "1,892" },
            ].map((s) => (
              <div key={s.label} className="glass rounded-xl p-6 text-center">
                <div className="text-2xl font-bold gradient-text">{s.value}</div>
                <div className="text-xs text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proposals */}
      <section className="py-8 pb-32">
        <div className="max-w-6xl mx-auto px-4 space-y-4">
          {proposals.map((p) => (
            <div key={p.id} className="glass rounded-2xl p-6 md:p-8 hover:border-white/20 transition-all">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-mono text-gray-500">{p.id}</span>
                    <span className={`text-xs px-3 py-1 rounded-full ${
                      p.status === "Active" ? "bg-green-500/10 text-green-400" :
                      p.status === "Passed" ? "bg-cyan-500/10 text-cyan-400" :
                      "bg-red-500/10 text-red-400"
                    }`}>{p.status}</span>
                    {p.status === "Active" && <span className="text-xs text-amber-400">Ends in {p.endsIn}</span>}
                  </div>
                  <h3 className="text-xl font-bold">{p.title}</h3>
                  <p className="text-sm text-gray-500">by {p.author}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-400 mb-1">Quorum: {p.quorum}</div>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-green-400">✓ {p.votes.for.toLocaleString()}</span>
                    <span className="text-red-400">✗ {p.votes.against.toLocaleString()}</span>
                    <span className="text-gray-500">— {p.votes.abstain}</span>
                  </div>
                </div>
              </div>
              {p.status === "Active" && (
                <div className="flex gap-3 mt-4">
                  <button className="ark-btn-primary text-sm px-6 py-2">Vote For</button>
                  <button className="ark-btn text-sm px-6 py-2">Vote Against</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
