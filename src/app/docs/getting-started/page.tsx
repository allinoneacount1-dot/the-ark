import Footer from "@/components/Footer";

export default function GettingStartedPage() {
  return (
    <div className="min-h-screen">
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-black mb-8 gradient-text">Getting Started</h1>
          <div className="space-y-6 text-gray-300">
            <p>Welcome to The Ark documentation. This guide will walk you through everything you need to know.</p>
            <h2 className="text-2xl font-bold text-white mt-8">What is The Ark?</h2>
            <p>The Ark is a digital civilization — an open, transparent, collectively-owned infrastructure for the next era of human coordination.</p>
            <h2 className="text-2xl font-bold text-white mt-8">First Steps</h2>
            <ol className="list-decimal ml-6 space-y-2">
              <li>Create your digital identity at /register</li>
              <li>Connect your wallet</li>
              <li>Complete citizen registration</li>
              <li>Explore the ecosystem</li>
              <li>Participate in governance</li>
            </ol>
            <h2 className="text-2xl font-bold text-white mt-8">Citizen Registration</h2>
            <p>To become a citizen, visit /register and follow the 5-step onboarding process: Create Identity → Connect Wallet → Select Role → Complete Profile → Become Citizen.</p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
