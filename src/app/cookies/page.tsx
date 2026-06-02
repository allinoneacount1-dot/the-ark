import Footer from "@/components/Footer";

export default function CookiesPage() {
  return (
    <div className="min-h-screen">
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-black mb-8 gradient-text">Cookie Policy</h1>
          <div className="prose prose-invert max-w-none text-gray-300">
            <p>Last updated: June 1, 2026</p>
            <p>This page contains the official cookie policy of The Ark digital civilization.</p>
            <p>For inquiries, contact us at allinoneacount1@gmail.com</p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
