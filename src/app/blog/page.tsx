import Footer from "@/components/Footer";

export default function BlogPage() {
  const articles = [
    { title: "The Ark Identity v2: Self-Sovereign by Design", category: "Research", date: "Jun 1, 2026", readTime: "8 min", author: "Alex Chen" },
    { title: "Governance in Practice: Lessons from PROP-010", category: "Governance", date: "May 28, 2026", readTime: "6 min", author: "Yuki Tanaka" },
    { title: "AI Agents and the Future of Collective Intelligence", category: "AI", date: "May 25, 2026", readTime: "12 min", author: "Sarah Miller" },
    { title: "Treasury Q1 2026: Allocation Report", category: "Treasury", date: "May 20, 2026", readTime: "5 min", author: "Marcus Johnson" },
    { title: "Builder Spotlight: ArkID Development Journey", category: "Ecosystem", date: "May 15, 2026", readTime: "7 min", author: "David Kim" },
    { title: "Security Audit Results: Smart Contract Review", category: "Research", date: "May 10, 2026", readTime: "10 min", author: "Elena Rodriguez" },
  ];

  const categories = ["All", "Research", "Governance", "AI", "Treasury", "Ecosystem"];

  return (
    <div className="min-h-screen">
      <section className="py-32 text-center relative">
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl sm:text-7xl font-black mb-6 gradient-text">Blog</h1>
          <p className="text-xl text-gray-400">Research, updates, and insights from The Ark.</p>
        </div>
      </section>

      <section className="py-8 pb-32">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex gap-2 flex-wrap mb-8">
            {categories.map((cat) => (
              <button key={cat} className="px-4 py-2 rounded-lg text-sm glass text-gray-400 hover:text-white transition-colors">
                {cat}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {articles.map((a, i) => (
              <article key={a.title} className="glass rounded-2xl p-8 hover:border-white/20 transition-all cursor-pointer group">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400">{a.category}</span>
                  <span className="text-xs text-gray-500">{a.date}</span>
                </div>
                <h2 className="text-xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">{a.title}</h2>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>{a.author}</span>
                  <span>·</span>
                  <span>{a.readTime} read</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
