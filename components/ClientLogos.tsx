"use client";
import { motion } from "framer-motion";

const clients = [
  { name: "NorthStar Logistics", abbr: "NSL" },
  { name: "TransAmerica Freight", abbr: "TAF" },
  { name: "Apex Delivery Co.", abbr: "ADC" },
  { name: "BlueLine Trucking", abbr: "BLT" },
  { name: "Horizon Transport", abbr: "HTX" },
  { name: "Summit Carriers", abbr: "SMC" },
  { name: "Velocity Shipping", abbr: "VSH" },
  { name: "CrownFleet Inc.", abbr: "CFI" },
];

export default function ClientLogos() {
  return (
    <section className="py-16 bg-[#0a0f1e] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-gray-500 uppercase tracking-widest mb-10"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Trusted by 500+ companies across North America
        </motion.p>

        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0a0f1e] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0a0f1e] to-transparent z-10" />

          <motion.div
            className="flex gap-8"
            animate={{ x: [0, -1200] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{ width: "max-content" }}
          >
            {[...clients, ...clients].map((client, i) => (
              <div
                key={i}
                className="flex items-center gap-3 bg-[#1a2540] border border-white/8 rounded-xl px-6 py-4 shrink-0"
              >
                <div className="w-10 h-10 rounded-lg bg-[#F97316]/20 flex items-center justify-center">
                  <span
                    className="text-xs font-bold text-[#F97316]"
                    style={{ fontFamily: "var(--font-plus-jakarta)" }}
                  >
                    {client.abbr}
                  </span>
                </div>
                <span
                  className="text-sm font-semibold text-gray-400 whitespace-nowrap"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {client.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
