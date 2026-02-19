"use client";
import { motion } from "framer-motion";

const services = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
      </svg>
    ),
    title: "GPS Tracking",
    description:
      "Real-time location tracking with sub-meter accuracy. Monitor every vehicle 24/7 with live maps, geofencing alerts, and route replay.",
    features: ["Live location updates", "Geofence alerts", "Route optimization", "Historical replay"],
    color: "from-blue-500/20 to-blue-600/10",
    border: "border-blue-500/30",
    iconColor: "text-blue-400",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    title: "Maintenance Scheduling",
    description:
      "Predictive maintenance powered by AI. Never miss a service interval with automated reminders and vendor management.",
    features: ["Predictive alerts", "Service history", "Vendor network", "Cost tracking"],
    color: "from-green-500/20 to-green-600/10",
    border: "border-green-500/30",
    iconColor: "text-green-400",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: "Fuel Management",
    description:
      "Cut fuel costs by up to 20% with consumption analytics, fuel card integration, and theft detection algorithms.",
    features: ["Consumption analytics", "Theft detection", "Fuel card sync", "Efficiency reports"],
    color: "from-[#F97316]/20 to-[#F97316]/10",
    border: "border-[#F97316]/30",
    iconColor: "text-[#F97316]",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Driver Safety",
    description:
      "AI-powered dashcam analysis, harsh braking/acceleration detection, and driver scorecards to reduce accidents.",
    features: ["AI dashcam analysis", "Driver scorecards", "Safety coaching", "Incident reports"],
    color: "from-purple-500/20 to-purple-600/10",
    border: "border-purple-500/30",
    iconColor: "text-purple-400",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
      </svg>
    ),
    title: "Compliance",
    description:
      "Automated ELD logging, IFTA reporting, and DOT compliance dashboards keep you audit-ready at all times.",
    features: ["ELD logging", "IFTA reports", "DOT audit prep", "Document vault"],
    color: "from-yellow-500/20 to-yellow-600/10",
    border: "border-yellow-500/30",
    iconColor: "text-yellow-400",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Services() {
  return (
    <section id="services" className="section-padding bg-[#0C1222]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#F97316] text-sm font-semibold uppercase tracking-widest mb-3 block">
            Full-Stack Fleet Solutions
          </span>
          <h2
            className="text-4xl md:text-5xl font-extrabold text-white mb-4"
            style={{ fontFamily: "var(--font-plus-jakarta)" }}
          >
            Everything You Need to Run{" "}
            <span className="gradient-text">a Smarter Fleet</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg" style={{ fontFamily: "var(--font-inter)" }}>
            One platform. Five powerful modules. Total fleet intelligence from day one.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className={`glass-card rounded-2xl p-7 border ${service.border} bg-gradient-to-br ${service.color} cursor-default`}
            >
              <div className={`${service.iconColor} mb-5`}>{service.icon}</div>
              <h3
                className="text-xl font-bold text-white mb-3"
                style={{ fontFamily: "var(--font-plus-jakarta)" }}
              >
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-5" style={{ fontFamily: "var(--font-inter)" }}>
                {service.description}
              </p>
              <ul className="space-y-1.5">
                {service.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-gray-300">
                    <span className={`w-1.5 h-1.5 rounded-full ${service.iconColor.replace("text-", "bg-")}`} />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* CTA Card */}
          <motion.div
            variants={cardVariants}
            className="glass-card rounded-2xl p-7 border border-[#F97316]/30 bg-gradient-to-br from-[#F97316]/20 to-[#F97316]/5 flex flex-col justify-center items-center text-center md:col-span-2 lg:col-span-1"
          >
            <div className="w-16 h-16 rounded-full bg-[#F97316]/20 flex items-center justify-center mb-5">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "var(--font-plus-jakarta)" }}>
              See It All in Action
            </h3>
            <p className="text-gray-400 text-sm mb-6">
              Get a personalized demo with your fleet size and industry.
            </p>
            <a
              href="#demo"
              className="bg-[#F97316] hover:bg-[#ea6c10] text-white font-bold px-6 py-3 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/30 text-sm"
              style={{ fontFamily: "var(--font-plus-jakarta)" }}
            >
              Book Free Demo →
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
