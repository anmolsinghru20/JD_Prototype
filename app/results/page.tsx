"use client";

export default function StaticResults() {
  return (
    <section className="min-h-screen bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-500 flex items-center justify-center px-6 py-16">
      <div className="bg-white rounded-xl shadow-2xl p-10 max-w-4xl w-full">
        <h1 className="text-3xl font-extrabold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-yellow-400">
          AI Job Description Feedback
        </h1>

        <p className="text-center text-lg font-semibold text-gray-800 mb-6">
          🏁 Overall Score: <span className="text-blue-600">8/10</span>
        </p>

        <div className="space-y-6">
          {/* Strengths */}
          <div className="p-6 rounded-lg shadow bg-gradient-to-r from-green-50 to-green-100 border-l-4 border-green-500">
            <h2 className="text-xl font-bold text-green-700 mb-2">✅ Strengths</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>Clear role summary and responsibilities</li>
              <li>Includes required technical skills (e.g., SQL, Power BI)</li>
              <li>Structured layout with logical flow</li>
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="p-6 rounded-lg shadow bg-gradient-to-r from-red-50 to-red-100 border-l-4 border-red-500">
            <h2 className="text-xl font-bold text-red-700 mb-2">⚠️ Weaknesses</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>Missing clarity on hybrid vs onsite</li>
              <li>Lacks mention of company values or culture</li>
              <li>Could include a salary range</li>
            </ul>
          </div>

          {/* Suggestions */}
          <div className="p-6 rounded-lg shadow bg-gradient-to-r from-indigo-50 to-indigo-100 border-l-4 border-indigo-500">
            <h2 className="text-xl font-bold text-indigo-700 mb-2">💡 Suggestions</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>Add company values section</li>
              <li>Clarify working hours and expectations</li>
              <li>Consider mentioning growth opportunities</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
