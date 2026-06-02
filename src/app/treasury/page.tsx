import Footer from "@/components/Footer";

export default function TreasuryPage() {
  const holdings = [
    { asset: "USDC", amount: 2400000, pct: 48 },
    { asset: "ETH", amount: 850, pct: 22 },
    { asset: "SOL", amount: 12500, pct: 15 },
    { asset: "BTC", amount: 18.5, pct: 10 },
    { asset: "Others", amount: 250000, pct: 5 },
  ];

  const transactions = [
    { type: "Grant", to: "ArkID Team", amount: "$50,000", date: "2026-06-01", status: "Completed" },
    { type: "Grant", to: "BuildKit DAO", amount: "$75,000", date: "2026-05-28", status: "Completed" },
    { type: "Yield", to: "Treasury", amount: "$12,400", date: "2026-05-25", status: "Completed" },
    { type: "Grant", to: "MindCollective", amount: "$100,000", date: "2026-05-20", status: "Completed" },
    { type: "Alliance", to: "Arbitrum Foundation", amount: "$200,000", date: "2026-05-15", status: "Completed" },
  ];

  return (
    <div className="min-h-screen">
      <section className="py-32 text-center relative">
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl sm:text-7xl font-black mb-6 gradient-text">Treasury</h1>
          <p className="text-xl text-gray-400">Transparent collective treasury. Every allocation visible.</p>
        </div>
      </section>

      {/* Total Value */}
      <section className="py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="glass rounded-3xl p-8 md:p-12 glow-blue text-center">
            <div className="text-sm text-gray-500 mb-2">Total Treasury Value</div>
            <div className="text-5xl font-black gradient-text mb-2">$5,247,891</div>
            <div className="text-sm text-green-400">+12.4% this month</div>
          </div>
        </div>
      </section>

      {/* Holdings */}
      <section className="py-8">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Holdings</h2>
          <div className="space-y-4">
            {holdings.map((h) => (
              <div key={h.asset} className="glass rounded-xl p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-sm font-bold">
                      {h.asset.slice(0, 2)}
                    </div>
                    <div>
                      <div className="font-bold">{h.asset}</div>
                      <div className="text-sm text-gray-500">{h.amount.toLocaleString()}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">{h.pct}%</div>
                  </div>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full" style={{ width: `${h.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transactions */}
      <section className="py-8 pb-32">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6">Recent Transactions</h2>
          <div className="glass rounded-2xl overflow-hidden">
            <div className="grid grid-cols-5 gap-4 p-4 text-xs text-gray-500 uppercase tracking-wider border-b border-white/5">
              <div>Type</div><div>Recipient</div><div>Amount</div><div>Date</div><div>Status</div>
            </div>
            {transactions.map((tx, i) => (
              <div key={i} className="grid grid-cols-5 gap-4 p-4 text-sm border-b border-white/5 last:border-0">
                <div><span className={`px-2 py-1 rounded text-xs ${
                  tx.type === "Grant" ? "bg-purple-500/10 text-purple-400" :
                  tx.type === "Yield" ? "bg-green-500/10 text-green-400" :
                  "bg-cyan-500/10 text-cyan-400"
                }`}>{tx.type}</span></div>
                <div className="text-gray-300">{tx.to}</div>
                <div className="font-mono">{tx.amount}</div>
                <div className="text-gray-500">{tx.date}</div>
                <div className="text-green-400">{tx.status}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
