import Link from "next/link";

export default function Templates() {
  return (
    <section className="max-w-6xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-8">Browse by Category</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {/* Software Engineer */}
        <div className="p-6 bg-white shadow rounded-lg">
          <h3 className="font-semibold">Software Engineer</h3>
          <p className="text-gray-600 mb-4">
            Full-stack development, cloud platforms, agile methodologies.
          </p>
          <Link
            href="/generate?role=software-engineer"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Use Template
          </Link>
        </div>

        {/* Marketing Manager */}
        <div className="p-6 bg-white shadow rounded-lg">
          <h3 className="font-semibold">Marketing Manager</h3>
          <p className="text-gray-600 mb-4">
            Digital marketing, campaign management, analytics.
          </p>
          <Link
            href="/generate?role=marketing-manager"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Use Template
          </Link>
        </div>

        {/* Product Manager */}
        <div className="p-6 bg-white shadow rounded-lg">
          <h3 className="font-semibold">Product Manager</h3>
          <p className="text-gray-600 mb-4">
            Product strategy, roadmap planning, stakeholder management.
          </p>
          <Link
            href="/generate?role=product-manager"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Use Template
          </Link>
        </div>
      </div>
    </section>
  );
}
