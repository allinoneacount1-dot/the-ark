import Footer from "@/components/Footer";

export default function SdkPage() {
  return (
    <div className="min-h-screen">
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-black mb-8 gradient-text">SDK Documentation</h1>
          <div className="space-y-6 text-gray-300">
            <p>The Ark SDK provides developer tools for building on the ecosystem.</p>
            <h2 className="text-2xl font-bold text-white mt-8">Available SDKs</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {["TypeScript", "Python", "Rust", "JavaScript"].map((lang) => (
                <div key={lang} className="glass rounded-xl p-6">
                  <h3 className="font-bold text-lg mb-2">{lang}</h3>
                  <div className="text-sm text-gray-400">v2.4.1</div>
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
