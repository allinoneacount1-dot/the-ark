import Footer from "@/components/Footer";

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen">
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-black mb-8 gradient-text">Architecture</h1>
          <div className="space-y-6 text-gray-300">
            <p>The Ark is built on a modular, scalable architecture designed to support millions of citizens.</p>
            <h2 className="text-2xl font-bold text-white mt-8">Infrastructure</h2>
            <ul className="list-disc ml-6 space-y-2">
              <li>Multi-chain support: Ethereum, Solana, Arbitrum</li>
              <li>IPFS via Pinata for decentralized storage</li>
              <li>Supabase for real-time data</li>
              <li>Edge functions via Vercel</li>
            </ul>
            <h2 className="text-2xl font-bold text-white mt-8">Security</h2>
            <ul className="list-disc ml-6 space-y-2">
              <li>Multi-sig treasury with time-locks</li>
              <li>On-chain governance with quorum requirements</li>
              <li>Smart contract audits by leading firms</li>
              <li>Bug bounty program</li>
            </ul>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
