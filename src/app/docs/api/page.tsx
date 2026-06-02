import Footer from "@/components/Footer";

export default function ApiPage() {
  return (
    <div className="min-h-screen">
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-black mb-8 gradient-text">API Reference</h1>
          <div className="space-y-6 text-gray-300">
            <p>The Ark API provides programmatic access to all ecosystem functions.</p>
            <h2 className="text-2xl font-bold text-white mt-8">Authentication</h2>
            <p>All API requests require authentication using your citizen credentials via Bearer token.</p>
            <h2 className="text-2xl font-bold text-white mt-8">Key Endpoints</h2>
            <div className="glass rounded-xl p-6 space-y-4">
              <div><span className="text-cyan-400 font-mono">GET /api/identity/:did</span> — Get citizen profile</div>
              <div><span className="text-cyan-400 font-mono">GET /api/treasury/holdings</span> — Get treasury holdings</div>
              <div><span className="text-cyan-400 font-mono">GET /api/governance/proposals</span> — List proposals</div>
              <div><span className="text-cyan-400 font-mono">POST /api/governance/vote</span> — Cast vote</div>
              <div><span className="text-cyan-400 font-mono">GET /api/builders/grants</span> — List available grants</div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
