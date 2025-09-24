import Hero from "@/components/ui/Hero";
import Features from "@/components/ui/Features";
import Templates from "@/components/ui/Templates";
import Footer from "@/components/ui/Footer";

export default function DashboardPage() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <section className="py-16 px-6 bg-gray-50">
        <Features />
      </section>

      {/* Templates Section */}
      <section className="py-16 px-6 bg-white">
        <Templates /> {/*  Your 3 "Use Template" cards */}
      </section>
    </main>
  );
}

