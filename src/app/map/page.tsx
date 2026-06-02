import Footer from "@/components/Footer";

export default function MapPage() {
  return (
    <div className="min-h-screen">
      <section className="py-32 text-center relative">
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl sm:text-7xl font-black mb-6 gradient-text">Civilization Map</h1>
        </div>
      </section>
      <section className="py-8 pb-32">
        <div className="max-w-4xl mx-auto px-4">
          <div className="glass rounded-3xl p-12 text-center glow-blue">
            <div className="text-6xl mb-4">🗺️</div>
            <p className="text-gray-400">Interactive experience coming soon.</p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
