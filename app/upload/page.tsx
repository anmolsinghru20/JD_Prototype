// app/upload/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function UploadJD() {
  const [jd, setJd] = useState("");
  const router = useRouter();

  const handleSubmit = () => {
    if (jd.trim()) {
      // In real AI, we'd send `jd` to backend — for now mock redirect
      router.push("/results");
    }
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white px-6">
      <div className="bg-white shadow-xl rounded-xl p-10 max-w-2xl w-full text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-yellow-400 to-red-500 mb-6">
          Upload or Paste Your Job Description
        </h1>
        <p className="text-gray-600 mb-6">
          Paste your job description below and let our AI{" "}
          <span className="text-indigo-600 font-semibold"></span>{" "}
          provide feedback and improvements.
        </p>

        <textarea
          value={jd}
          onChange={(e) => setJd(e.target.value)}
          placeholder="Paste job description here..."
          className="w-full h-40 p-4 rounded-lg border-2 border-indigo-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 outline-none resize-none text-gray-800"
        />

        <button
          onClick={handleSubmit}
          className="mt-6 px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-500 text-white rounded-lg font-semibold shadow-lg hover:scale-105 transition-transform"
        >
          See Results →
        </button>
      </div>
    </section>
  );
}
