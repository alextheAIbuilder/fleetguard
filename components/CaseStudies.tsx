"use client";
import { motion } from "framer-motion";

const cases = [
  {
    company: "NorthStar Logistics",
    industry: "Long-Haul Freight",
    logo: "NSL",
    quote:
      "FleetGuard cut our fuel costs by 31% in the first quarter. The predictive maintenance alone saved us from 12 major breakdowns that would have cost over $400K in downtime.",
    author: "Derek Huang",
    role: "VP of Fleet Operations",
    metrics: [
      { value: "31%", label: "Fuel Cost Reduction" },
      { value: "$2.1M", label: "Annual Savings" },
      { value: "89%", label: "On-Time Delivery Rate" },
    ],
    fleet: "320 vehicles",
    timeframe: "12 months",
    color: "from-blue-600/20 to-blue-900/10",
    accent: "border-blue-500/40",
  },
  {
    company: "Apex Delivery Co.",
    industry: "Last-Mile Delivery",
    logo: "ADC",
    quote:
      "Our driver safety scores improved by 42% after implementing FleetGuard. We've had zero at-fault accidents in 8 months, which directly lowered our insurance premiums by 18%.",
    author: "Priya Nair",
    role: "Director of Operations",
    metrics: [
      { value: "42%", label: "Safety Score Improvement" },
      { value: "18%", label: "Insurance Reduction" },
      { value: "0", label: "At-Fault Accidents" },
    ],
    fleet: "180 vehicles",
    timeframe: "8 months",
    color: "from-[#F97316]/20 to-orange-900/10",
    accent: "border-[#F97316]/40",
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="section-padding bg-[#0C1222]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#F97316] text-sm font-semibold uppercase tracking-widest mb-3 block">
            Customer Stories
          </span>
          <h2
            className="text-4xl md:text-5xl font-extrabold text-white mb-4"
            style={{ fontFamily: "var(--font-plus-jakarta)" }}
          >
            Real Fleets,{" "}
            <span className="gradient-text">Real Results</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto" style={{ fontFamily: "var(--font-inter)" }}>
            See how leading fleet operators transformed their operations with FleetGuard.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {cases.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`glass-card rounded-3xl border ${c.accent} overflow-hidden bg-gradient-to-br ${c.color}`}
            >
              {/* Header */}
              <div className="p-8 pb-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#1a2540] flex items-center justify-center border border-white/10">
                      <span
                        className="text-sm font-bold text-white"
                        style={{ fontFamily: "var(--font-plus-jakarta)" }}
                      >
                        {c.logo}
                      </span>
                    </div>
                    <div>
                      <h3
                        className="text-lg font-bold text-white"
                        style={{ fontFamily: "var(--font-plus-jakarta)" }}
                      >
                        {c.company}
                      </h3>
                      <span className="text-xs text-gray-500">{c.industry}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500">{c.fleet}</div>
                    <div className="text-xs text-gray-600">{c.timeframe}</div>
                  </div>
                </div>

                {/* Quote */}
                <blockquote className="relative">
                  <svg className="w-8 h-8 text-[#F97316]/30 mb-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p
                    className="text-gray-300 leading-relaxed text-sm"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {c.quote}
                  </p>
                  <footer className="mt-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F97316] to-orange-700 flex items-center justify-center text-xs font-bold text-white">
                      {c.author.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{c.author}</div>
                      <div className="text-xs text-gray-500">{c.role}</div>
                    </div>
                  </footer>
                </blockquote>
              </div>

              {/* Metrics */}
              <div className="border-t border-white/10 grid grid-cols-3 divide-x divide-white/10">
                {c.metrics.map((m, j) => (
                  <div key={j} className="px-4 py-5 text-center">
                    <div
                      className="text-2xl font-extrabold gradient-text mb-1"
                      style={{ fontFamily: "var(--font-plus-jakarta)" }}
                    >
                      {m.value}
                    </div>
                    <div className="text-xs text-gray-500 leading-tight">{m.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="#demo"
            className="inline-flex items-center gap-2 text-[#F97316] hover:text-white font-semibold transition-colors"
            style={{ fontFamily: "var(--font-plus-jakarta)" }}
          >
            Read all customer stories
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
