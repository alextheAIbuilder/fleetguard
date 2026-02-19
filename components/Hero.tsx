"use client";
import { motion } from "framer-motion";

const stats = [
  { value: "10K+", label: "Vehicles Managed" },
  { value: "98%", label: "Uptime Guarantee" },
  { value: "$2.4M", label: "Client Savings" },
  { value: "500+", label: "Companies Trust Us" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        {/* Gradient overlay on a real hero image via SVG trucks scene */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom right, #0C1222 0%, #0f1a2e 40%, #1a1f35 100%)",
          }}
        />
        {/* Abstract road lines */}
        <svg
          className="absolute bottom-0 left-0 right-0 w-full"
          viewBox="0 0 1440 400"
          fill="none"
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            d="M0 300 Q360 200 720 280 Q1080 360 1440 240 L1440 400 L0 400 Z"
            fill="#131d33"
            opacity="0.6"
          />
          <path
            d="M0 350 Q360 300 720 320 Q1080 340 1440 300 L1440 400 L0 400 Z"
            fill="#0C1222"
            opacity="0.9"
          />
          {/* Road markings */}
          <line x1="200" y1="370" x2="320" y2="365" stroke="#F97316" strokeWidth="2" strokeDasharray="20 15" opacity="0.4" />
          <line x1="400" y1="367" x2="520" y2="362" stroke="#F97316" strokeWidth="2" strokeDasharray="20 15" opacity="0.4" />
          <line x1="600" y1="364" x2="720" y2="359" stroke="#F97316" strokeWidth="2" strokeDasharray="20 15" opacity="0.4" />
          <line x1="800" y1="361" x2="920" y2="356" stroke="#F97316" strokeWidth="2" strokeDasharray="20 15" opacity="0.4" />
          <line x1="1000" y1="358" x2="1120" y2="353" stroke="#F97316" strokeWidth="2" strokeDasharray="20 15" opacity="0.4" />
          <line x1="1200" y1="355" x2="1320" y2="350" stroke="#F97316" strokeWidth="2" strokeDasharray="20 15" opacity="0.4" />
        </svg>

        {/* Orange glow */}
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[#F97316] rounded-full blur-3xl opacity-10" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-5" />

        {/* Truck SVG illustrations */}
        <svg className="absolute bottom-24 right-0 opacity-20" width="700" height="200" viewBox="0 0 700 200" fill="none">
          {/* Truck 1 */}
          <g transform="translate(50, 60)">
            <rect x="0" y="40" width="180" height="80" rx="4" fill="#F97316" />
            <rect x="130" y="20" width="60" height="100" rx="4" fill="#1a2540" stroke="#F97316" strokeWidth="2" />
            <circle cx="30" cy="125" r="18" fill="#0C1222" stroke="#F97316" strokeWidth="3" />
            <circle cx="150" cy="125" r="18" fill="#0C1222" stroke="#F97316" strokeWidth="3" />
            <circle cx="30" cy="125" r="8" fill="#F97316" opacity="0.5" />
            <circle cx="150" cy="125" r="8" fill="#F97316" opacity="0.5" />
            <rect x="135" y="30" width="50" height="35" rx="2" fill="#0C1222" opacity="0.7" />
          </g>
          {/* Truck 2 */}
          <g transform="translate(320, 40)">
            <rect x="0" y="50" width="200" height="90" rx="4" fill="#1a2540" stroke="#F97316" strokeWidth="1.5" />
            <rect x="145" y="20" width="70" height="120" rx="4" fill="#1a2540" stroke="#F97316" strokeWidth="1.5" />
            <circle cx="40" cy="145" r="20" fill="#0C1222" stroke="#F97316" strokeWidth="3" />
            <circle cx="170" cy="145" r="20" fill="#0C1222" stroke="#F97316" strokeWidth="3" />
            <rect x="150" y="30" width="60" height="40" rx="2" fill="#0C1222" opacity="0.7" />
          </g>
        </svg>

        {/* Grid pattern */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(249,115,22,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.04) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-[#F97316]/10 border border-[#F97316]/30 text-[#F97316] rounded-full px-4 py-1.5 text-sm font-semibold mb-6"
          >
            <span className="w-2 h-2 bg-[#F97316] rounded-full animate-pulse" />
            Enterprise Fleet Management Platform
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 text-white"
            style={{ fontFamily: "var(--font-plus-jakarta)" }}
          >
            Manage Your Fleet.{" "}
            <span className="gradient-text">Maximize Your ROI.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            FleetGuard gives operations teams real-time visibility, predictive
            maintenance, and compliance automation — reducing costs by up to 35%
            while keeping drivers safe and regulators happy.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <a
              href="#demo"
              className="group inline-flex items-center justify-center gap-2 bg-[#F97316] hover:bg-[#ea6c10] text-white font-bold px-8 py-4 rounded-xl text-lg transition-all duration-200 hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-0.5"
              style={{ fontFamily: "var(--font-plus-jakarta)" }}
            >
              Request a Demo
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#roi"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all duration-200"
              style={{ fontFamily: "var(--font-plus-jakarta)" }}
            >
              Calculate Your Savings
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat, i) => (
              <div key={i} className="glass-card rounded-xl px-4 py-4">
                <div
                  className="text-2xl md:text-3xl font-extrabold gradient-text mb-1"
                  style={{ fontFamily: "var(--font-plus-jakarta)" }}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-gray-400" style={{ fontFamily: "var(--font-inter)" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
