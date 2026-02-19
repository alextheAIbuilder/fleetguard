"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Starter",
    pricePerVehicle: 29,
    minVehicles: 5,
    maxVehicles: 49,
    description: "Perfect for small fleets getting started with fleet management.",
    features: [
      "GPS Tracking & Live Maps",
      "Basic Maintenance Alerts",
      "Driver Scorecards",
      "Fuel Consumption Reports",
      "Mobile App Access",
      "Email Support",
    ],
    notIncluded: ["AI Predictive Maintenance", "ELD Compliance", "Custom Integrations"],
    cta: "Start Free Trial",
    highlighted: false,
  },
  {
    name: "Professional",
    pricePerVehicle: 49,
    minVehicles: 50,
    maxVehicles: 249,
    description: "The complete fleet management suite for growing operations.",
    features: [
      "Everything in Starter",
      "AI Predictive Maintenance",
      "ELD & IFTA Compliance",
      "Fuel Card Integration",
      "Dashcam AI Analysis",
      "Geofencing & Alerts",
      "API Access",
      "Priority Support",
    ],
    notIncluded: ["Dedicated Account Manager", "Custom SLA"],
    cta: "Get a Demo",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    pricePerVehicle: "Custom",
    minVehicles: 250,
    maxVehicles: null,
    description: "Custom solutions for large fleets with unique requirements.",
    features: [
      "Everything in Professional",
      "Dedicated Account Manager",
      "Custom SLA & Uptime Guarantee",
      "White-label Options",
      "Custom Integrations (ERP, TMS)",
      "Advanced Analytics & BI",
      "Multi-depot Management",
      "24/7 Phone Support",
    ],
    notIncluded: [],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export default function Pricing() {
  const [fleetSize, setFleetSize] = useState(75);

  const getMonthlyTotal = (pricePerVehicle: number | string) => {
    if (typeof pricePerVehicle === "string") return "Custom";
    return `$${(pricePerVehicle * fleetSize).toLocaleString()}/mo`;
  };

  return (
    <section id="pricing" className="section-padding bg-[#0a0f1e]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#F97316] text-sm font-semibold uppercase tracking-widest mb-3 block">
            Transparent Pricing
          </span>
          <h2
            className="text-4xl md:text-5xl font-extrabold text-white mb-4"
            style={{ fontFamily: "var(--font-plus-jakarta)" }}
          >
            Pay Per Vehicle.{" "}
            <span className="gradient-text">Scale Freely.</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-8 text-lg" style={{ fontFamily: "var(--font-inter)" }}>
            No hidden fees. No lock-in. Cancel anytime.
          </p>

          {/* Fleet size adjuster */}
          <div className="inline-flex items-center gap-4 glass-card rounded-2xl px-6 py-4 border border-white/10">
            <span className="text-gray-400 text-sm" style={{ fontFamily: "var(--font-inter)" }}>
              My fleet:
            </span>
            <input
              type="range"
              min={5}
              max={500}
              step={5}
              value={fleetSize}
              onChange={(e) => setFleetSize(Number(e.target.value))}
              className="w-40 h-2 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #F97316 0%, #F97316 ${((fleetSize - 5) / 495) * 100}%, #1a2540 ${((fleetSize - 5) / 495) * 100}%, #1a2540 100%)`,
              }}
            />
            <span
              className="text-white font-bold text-lg min-w-[4rem]"
              style={{ fontFamily: "var(--font-plus-jakarta)" }}
            >
              {fleetSize} vehicles
            </span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-3xl overflow-hidden relative ${
                plan.highlighted
                  ? "border-2 border-[#F97316] shadow-2xl shadow-orange-500/20"
                  : "border border-white/10"
              } bg-[#131d33]`}
            >
              {plan.badge && (
                <div className="absolute top-0 left-0 right-0 bg-[#F97316] text-white text-xs font-bold py-1.5 text-center uppercase tracking-wider">
                  {plan.badge}
                </div>
              )}

              <div className={`p-7 ${plan.badge ? "pt-10" : ""}`}>
                <h3
                  className="text-xl font-bold text-white mb-1"
                  style={{ fontFamily: "var(--font-plus-jakarta)" }}
                >
                  {plan.name}
                </h3>
                <p className="text-gray-500 text-sm mb-6" style={{ fontFamily: "var(--font-inter)" }}>
                  {plan.description}
                </p>

                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    {typeof plan.pricePerVehicle === "number" ? (
                      <>
                        <span
                          className="text-4xl font-extrabold gradient-text"
                          style={{ fontFamily: "var(--font-plus-jakarta)" }}
                        >
                          ${plan.pricePerVehicle}
                        </span>
                        <span className="text-gray-500 text-sm">/vehicle/mo</span>
                      </>
                    ) : (
                      <span
                        className="text-4xl font-extrabold gradient-text"
                        style={{ fontFamily: "var(--font-plus-jakarta)" }}
                      >
                        Custom
                      </span>
                    )}
                  </div>
                  <div className="text-gray-500 text-xs mt-1">
                    For {plan.minVehicles}{plan.maxVehicles ? `–${plan.maxVehicles}` : "+"} vehicles •{" "}
                    <span className="text-gray-400 font-semibold">{getMonthlyTotal(plan.pricePerVehicle)} total</span>
                  </div>
                </div>

                <a
                  href="#demo"
                  className={`block text-center font-bold py-3 rounded-xl mb-6 transition-all duration-200 text-sm ${
                    plan.highlighted
                      ? "bg-[#F97316] hover:bg-[#ea6c10] text-white hover:shadow-lg hover:shadow-orange-500/30"
                      : "bg-[#1a2540] hover:bg-[#223060] text-white border border-white/10"
                  }`}
                  style={{ fontFamily: "var(--font-plus-jakarta)" }}
                >
                  {plan.cta}
                </a>

                <div className="space-y-2.5">
                  {plan.features.map((f, j) => (
                    <div key={j} className="flex items-center gap-2.5 text-sm text-gray-300">
                      <svg className="w-4 h-4 text-[#F97316] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </div>
                  ))}
                  {plan.notIncluded.map((f, j) => (
                    <div key={j} className="flex items-center gap-2.5 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-gray-700 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-gray-600 text-sm mt-8"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          All plans include a 14-day free trial. No credit card required.
        </motion.p>
      </div>
    </section>
  );
}
