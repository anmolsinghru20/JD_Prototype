import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-20 text-gray-900">
      {/* Hero Section Only */}
      <main className="flex flex-col items-center justify-center flex-grow text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold text-blue-600 mb-4">
          AI-Powered Job Description Analysis & Builder
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-8">
          Optimize, improve, and generate professional job descriptions with AI.
          Upload your JD and get instant feedback with smart suggestions.
        </p>

        {/* Mascot */}
        <div className="mb-8">
          <Image
            src="/resume_mascot.png"
            alt="Mascot"
            width={200}
            height={200}
          />
        </div>

        {/* CTA */}
        <Link
          href="/dashboard"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg text-lg font-medium shadow hover:bg-blue-700 transition"
        >
          Get Started
        </Link>
      </main>
    </div>
  );
}
