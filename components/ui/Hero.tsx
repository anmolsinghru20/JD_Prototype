// components/ui/Hero.tsx
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white py-24 px-6 text-center">
      {/* Subheading */}
      <span className="inline-block mb-4 px-4 py-1 rounded-full bg-white/20 text-sm font-medium tracking-wide">
        AI-Powered Job Description Generator
      </span>

      {/* Main Heading */}
      <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight">
        Create Perfect Job Descriptions in{" "}
        <span className="bg-gradient-to-r from-yellow-400 via-pink-400 to-red-500 bg-clip-text text-transparent">
          Seconds
        </span>
      </h1>

      {/* Description */}
      <p className="mt-6 text-lg text-blue-100 max-w-2xl mx-auto">
        Generate compelling, professional job descriptions that attract top
        talent. Our AI understands your requirements and creates descriptions
        that stand out.
      </p>

      {/* Buttons */}
      <div className="mt-8 flex justify-center gap-4">
        <Link
          href="/upload"
          className="px-6 py-3 rounded-lg bg-gradient-to-r from-pink-500 to-orange-400 text-white font-semibold shadow-lg hover:scale-105 transition-transform"
        >
          Start Creating Now →
        </Link>
        <Link
          href="/examples"
          className="px-6 py-3 rounded-lg border border-white/40 bg-white/10 text-white hover:bg-white/20 transition"
        >
          View Examples
        </Link>
      </div>
    </section>
  );
}
