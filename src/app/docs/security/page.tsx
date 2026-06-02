import Footer from "@/components/Footer";

export default function SecurityPage() {
  return (
    <div className="min-h-screen">
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-black mb-8 gradient-text">Security</h1>
          <div className="space-y-6 text-gray-300">
            <p>Security is a foundational principle of The Ark.</p>
            <h2 className="text-2xl font-bold text-white mt-8">Smart Contract Audits</h2>
            <p>All smart contracts are audited by leading security firms before deployment.</p>
            <h2 className="text-2xl font-bold text-white mt-8">Treasury Protection</h2>
            <ul className="list-disc ml-6 space-y-2">
              <li>Multi-signature requirements for all allocations</li>
              <li>Time-locks on large transactions</li>
              <li>Spending limits per proposal</li>
              <li>Emergency pause mechanism</li>
            </ul>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
