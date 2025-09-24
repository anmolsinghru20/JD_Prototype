// components/ui/Features.tsx
import { Briefcase, Clock, Users, ShieldCheck, Globe, Layers } from "lucide-react";

const features = [
  {
    title: "AI-Powered Generation",
    description:
      "Advanced AI algorithms create compelling job descriptions tailored to your specific needs.",
    icon: Briefcase,
    color: "from-pink-500 to-red-400",
  },
  {
    title: "Save 90% Time",
    description:
      "Generate professional job descriptions in seconds instead of spending hours writing from scratch.",
    icon: Clock,
    color: "from-yellow-400 to-orange-400",
  },
  {
    title: "Attract Top Talent",
    description:
      "Optimized descriptions that highlight key benefits and requirements to attract the best candidates.",
    icon: Users,
    color: "from-blue-500 to-cyan-400",
  },
  {
    title: "Industry-Specific",
    description:
      "Templates adapted for different industries, from tech to healthcare to finance.",
    icon: Layers,
    color: "from-purple-500 to-pink-400",
  },
  {
    title: "Multi-Language Support",
    description:
      "Generate job descriptions in multiple languages to reach a global talent pool.",
    icon: Globe,
    color: "from-green-500 to-emerald-400",
  },
  {
    title: "Compliance Ready",
    description:
      "Built-in compliance checks to ensure your job descriptions meet legal and diversity standards.",
    icon: ShieldCheck,
    color: "from-indigo-500 to-purple-400",
  },
];

export default function Features() {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
          Powerful Features
        </h2>
        <p className="mt-3 text-gray-600">
          Everything you need to create perfect job descriptions
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="p-6 rounded-xl shadow-lg bg-white hover:scale-105 transition-transform"
          >
            {/* Icon */}
            <div
              className={`w-14 h-14 flex items-center justify-center rounded-lg bg-gradient-to-r ${feature.color} text-white mb-4`}
            >
              <feature.icon className="w-7 h-7" />
            </div>

            {/* Title & Desc */}
            <h3 className="text-lg font-semibold text-gray-900">
              {feature.title}
            </h3>
            <p className="mt-2 text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
