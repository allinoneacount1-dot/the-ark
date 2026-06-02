import Footer from "@/components/Footer";

export default function CareersPage() {
  return (
    <div className="min-h-screen">
      <section className="py-32 text-center relative">
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl sm:text-7xl font-black mb-6 gradient-text">Careers</h1>
          <p className="text-xl text-gray-400">Join the builders shaping a new civilization.</p>
        </div>
      </section>

      <section className="py-8 pb-32">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          {[
            { title: "Senior Smart Contract Engineer", dept: "Engineering", type: "Full-time", location: "Remote" },
            { title: "Frontend Developer", dept: "Engineering", type: "Full-time", location: "Remote" },
            { title: "AI/ML Engineer", dept: "Intelligence", type: "Full-time", location: "Remote" },
            { title: "Community Manager", dept: "Operations", type: "Full-time", location: "Remote" },
            { title: "Governance Researcher", dept: "Research", type: "Contract", location: "Remote" },
            { title: "Technical Writer", dept: "Documentation", type: "Part-time", location: "Remote" },
          ].map((job) => (
            <div key={job.title} className="glass rounded-2xl p-8 hover:border-white/20 transition-all cursor-pointer">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold">{job.title}</h3>
                  <div className="flex items-center gap-3 mt-2 text-sm text-gray-500">
                    <span>{job.dept}</span><span>·</span><span>{job.type}</span><span>·</span><span>{job.location}</span>
                  </div>
                </div>
                <button className="ark-btn text-sm px-6 py-2">Apply →</button>
              </div>
            </div>
          ))}

          <div className="glass rounded-3xl p-8 mt-12">
            <h2 className="text-2xl font-bold mb-4">Bounties</h2>
            <div className="space-y-4">
              {[
                { title: "Design System Components", reward: "$2,500", skills: "React, Tailwind" },
                { title: "API Documentation Update", reward: "$1,000", skills: "Technical Writing" },
                { title: "Bug: Dashboard Rendering", reward: "$500", skills: "TypeScript, Next.js" },
              ].map((b) => (
                <div key={b.title} className="flex items-center justify-between p-4 glass rounded-xl">
                  <div>
                    <div className="font-bold">{b.title}</div>
                    <div className="text-sm text-gray-500">{b.skills}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-cyan-400 font-bold">{b.reward}</div>
                  </div>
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
