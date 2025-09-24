"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import Footer from "@/components/ui/Footer";

export default function LayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-4 bg-white shadow">
        <div className="flex items-center">
          <Image
            src="/logo_black_large.png"
            alt="Guhuza Logo"
            width={120}
            height={40}
          />
        </div>
        {!isHome && (
          <nav className="space-x-6">
            <a href="/" className="hover:text-blue-600">Home</a>
            <a href="/upload" className="hover:text-blue-600">Upload JD</a>
            <a href="/results" className="hover:text-blue-600">Results</a>
            <a href="/about" className="hover:text-blue-600">About</a>
          </nav>
        )}
      </header>

      {/* ✅ Main */}
      <main className="flex-grow">{children}</main>

      {/* ✅ Footer */}
      {isHome ? (
        <footer className="bg-gray-900 text-white text-center py-6">
          <Image
            src="/logo_white_small.png"
            alt="Guhuza White Logo"
            width={100}
            height={30}
            className="mx-auto mb-2"
          />
          <p className="text-sm">© 2025 Guhuza JD AI Tool</p>
        </footer>
      ) : (
        <Footer />
      )}
    </div>
  );
}
