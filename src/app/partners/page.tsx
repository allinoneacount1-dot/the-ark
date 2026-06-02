import Footer from "@/components/Footer";

export default function PartnersPage() {
  const partners = {
    strategic: [
      { name: "Arbitrum", desc: "Layer 2 scaling partnership for The Ark ecosystem." },
      { name: "Chainlink", desc: "Oracle infrastructure and data feeds." },
      { name: "The Graph", desc: "Indexing and query infrastructure." },
    ],
    technology: [
      { name: "Pinata", desc: "IPFS infrastructure and NFT metadata hosting." },
      { name: "Supabase", desc: "Database and authentication infrastructure." },
      { name: "Vercel", desc: "Frontend deployment and edge network." },
    ],
    ecosystem: [
      { name: "Arbitrum Foundation", desc: "Ecosystem grants and technical support." },
    ],
  };

  return (
    <div className="min-h-screen">
      <section className="py-32 text-center relative">
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl sm:text-7xl font-black mb-6 gradient-text">Partners</h1>
          <p className="text-xl text-gray-400">Allies building the future of digital civilization.</p>
        </div>
      </section>

      {Object.entries(partners).map(([tier, items]) => (
        <section key={tier} className="py-8">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6 capitalize">{tier} Partners</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {items.map((p) => (
                <div key={p.name} className="glass rounded-2xl p-8 hover:border-white/20 transition-all">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold gradient-text">{p.name[0]}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{p.name}</h3>
                  <p className="text-gray-400 text-sm">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <div className="py-24 text-center">
        <div className="max-w-2xl mx-auto px-4 space-y-6">
          <h2 className="text-3xl font-black gradient-text">Become a Partner</h2>
          <p className="text-gray-400">Interested in building with The Ark? Reach out to our team.</p>
          <a href="mailto:allinoneacount1@gmail.com" className="ark-btn-primary inline-flex items-center gap-2">Contact Us →</a>
        </div>
      </div>

      <Footer />
    </div>
  );
}
