import Footer from "@/components/Footer";

export default function IntelligenceSystemPage() {
  return (
    <div className="min-h-screen">
      <section className="py-32 text-center relative">
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl sm:text-7xl font-black mb-6 gradient-text">Intelligence System</h1>
          <p className="text-xl text-gray-400">Collective AI layer with research and governance agents.</p>
        </div>
      </section>
      <section className="py-8 pb-32">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass rounded-2xl p-8 glow-blue">
              <h3 className="text-xl font-bold mb-2">Overview</h3>
              <p className="text-gray-400 text-sm">Collective AI layer with research and governance agents.</p>
            </div>
            <div className="glass rounded-2xl p-8 glow-purple">
              <h3 className="text-xl font-bold mb-2">Features</h3>
              <ul className="text-gray-400 text-sm space-y-2">
                <li>• Real-time monitoring</li>
                <li>• On-chain verification</li>
                <li>• Citizen-controlled</li>
                <li>• Transparent operations</li>
              </ul>
            </div>
            <div className="glass rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-2">Status</h3>
              <div className="text-green-400 font-bold text-lg">Active</div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
