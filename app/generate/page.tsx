"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

export default function GenerateJD() {
  const params = useSearchParams();
  const roleFromUrl = params.get("role") || "software-engineer";

  const [role, setRole] = useState(roleFromUrl);
  const [customInput, setCustomInput] = useState("");
  const [generatedJD, setGeneratedJD] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setRole(roleFromUrl);
  }, [roleFromUrl]);

  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    setGeneratedJD("");

    try {
      const res = await fetch("/api/generateJD", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, customInput }),
      });

      const data = await res.json();

      if (res.ok) {
        setGeneratedJD(data.jd);
      } else {
        setError(data.error || "Something went wrong");
      }
    } catch (err) {
      console.error("Frontend error:", err);
      setError("Failed to connect to AI service");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-lg p-8">
        <h1 className="text-3xl font-bold mb-6 text-center text-blue-600">
          Generate a Job Description
        </h1>

        {/* Select Role */}
        <label className="block mb-4 font-medium">Choose a role:</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full border px-4 py-2 rounded mb-6"
        >
          <option value="software-engineer">Software Engineer</option>
          <option value="marketing-manager">Marketing Manager</option>
          <option value="product-manager">Product Manager</option>
        </select>

        {/* Custom Input */}
        <textarea
          className="w-full border p-4 rounded-lg mb-6"
          rows={5}
          placeholder="Add extra requirements (skills, experience, salary, etc.)..."
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
        />

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
          disabled={loading}
        >
          {loading ? "Generating..." : "Generate Job Description"}
        </button>

        {/* Error */}
        {error && (
          <p className="mt-4 text-red-600 text-center">{error}</p>
        )}

        {/* Generated JD */}
        {generatedJD && (
          <div className="mt-8 p-6 bg-gray-100 rounded-lg whitespace-pre-line">
            <h2 className="text-xl font-bold mb-4">Generated JD</h2>
            <p>{generatedJD}</p>
          </div>
        )}
      </div>
    </section>
  );
}
