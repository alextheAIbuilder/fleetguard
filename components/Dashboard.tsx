"use client";
import { motion } from "framer-motion";

const vehicleData = [
  { id: "TRK-001", driver: "James Wilson", status: "On Route", fuel: 78, speed: 65, location: "I-94, Chicago" },
  { id: "TRK-002", driver: "Maria Chen", status: "Idle", fuel: 45, speed: 0, location: "Depot B, Detroit" },
  { id: "TRK-003", driver: "Robert Davis", status: "On Route", fuel: 91, speed: 58, location: "US-30, Ohio" },
  { id: "TRK-004", driver: "Sarah Johnson", status: "Maintenance", fuel: 20, speed: 0, location: "Service Bay 3" },
];

const metrics = [
  { label: "Active Vehicles", value: "847", delta: "+12 today", up: true },
  { label: "Avg Fuel Efficiency", value: "8.2 MPG", delta: "+0.4 vs last month", up: true },
  { label: "Alerts Today", value: "3", delta: "-7 vs yesterday", up: false },
  { label: "Distance Covered", value: "12,480 mi", delta: "+580 vs yesterday", up: true },
];

export default function Dashboard() {
  return (
    <section id="dashboard" className="section-padding bg-[#0a0f1e]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#F97316] text-sm font-semibold uppercase tracking-widest mb-3 block">
            Command Center
          </span>
          <h2
            className="text-4xl md:text-5xl font-extrabold text-white mb-4"
            style={{ fontFamily: "var(--font-plus-jakarta)" }}
          >
            Your Fleet, at a{" "}
            <span className="gradient-text">Glance</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-lg" style={{ fontFamily: "var(--font-inter)" }}>
            A real-time dashboard built for fleet managers who need answers in seconds, not minutes.
          </p>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-card rounded-2xl border border-white/10 overflow-hidden"
        >
          {/* Browser chrome */}
          <div className="bg-[#1a2540] px-6 py-3 flex items-center gap-3 border-b border-white/10">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
            </div>
            <div className="flex-1 bg-[#0C1222] rounded-md h-6 max-w-sm flex items-center px-3">
              <span className="text-xs text-gray-500">app.fleetguard.io/dashboard</span>
            </div>
          </div>

          <div className="bg-[#131d33] p-6">
            {/* Metric Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {metrics.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-[#1a2540] rounded-xl p-4 border border-white/5"
                >
                  <div className="text-xs text-gray-500 mb-2" style={{ fontFamily: "var(--font-inter)" }}>
                    {m.label}
                  </div>
                  <div
                    className="text-2xl font-bold text-white mb-1"
                    style={{ fontFamily: "var(--font-plus-jakarta)" }}
                  >
                    {m.value}
                  </div>
                  <div
                    className={`text-xs flex items-center gap-1 ${m.up ? "text-green-400" : "text-red-400"}`}
                  >
                    {m.up ? "↑" : "↓"} {m.delta}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Map + Vehicle List */}
            <div className="grid lg:grid-cols-3 gap-4">
              {/* Fake Map */}
              <div className="lg:col-span-2 bg-[#0C1222] rounded-xl overflow-hidden relative" style={{ height: 260 }}>
                {/* Grid pattern to simulate map */}
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(249,115,22,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.06) 1px, transparent 1px)",
                    backgroundSize: "30px 30px",
                  }}
                />
                {/* Road lines */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 260">
                  <path d="M0 130 Q150 80 300 130 Q450 180 600 130" stroke="#1a2540" strokeWidth="20" fill="none" />
                  <path d="M0 130 Q150 80 300 130 Q450 180 600 130" stroke="#F97316" strokeWidth="1.5" strokeDasharray="12 8" fill="none" opacity="0.4" />
                  <path d="M150 0 Q180 100 200 130 Q220 160 240 260" stroke="#1a2540" strokeWidth="14" fill="none" />
                  <path d="M400 0 Q420 100 450 130 Q480 160 500 260" stroke="#1a2540" strokeWidth="14" fill="none" />
                  {/* Vehicle dots */}
                  <g>
                    <circle cx="180" cy="100" r="8" fill="#F97316" />
                    <circle cx="180" cy="100" r="14" fill="#F97316" opacity="0.2" />
                    <text x="195" y="96" fill="white" fontSize="8" fontFamily="Inter">TRK-001</text>
                  </g>
                  <g>
                    <circle cx="350" cy="155" r="8" fill="#F97316" />
                    <circle cx="350" cy="155" r="14" fill="#F97316" opacity="0.2" />
                    <text x="365" y="151" fill="white" fontSize="8" fontFamily="Inter">TRK-003</text>
                  </g>
                  <g>
                    <circle cx="200" cy="200" r="6" fill="#6B7280" />
                    <text x="210" y="196" fill="#9CA3AF" fontSize="8" fontFamily="Inter">TRK-002</text>
                  </g>
                  <g>
                    <circle cx="450" cy="80" r="6" fill="#EF4444" />
                    <text x="460" y="76" fill="#FCA5A5" fontSize="8" fontFamily="Inter">TRK-004</text>
                  </g>
                </svg>
                <div className="absolute top-3 left-3 bg-[#1a2540] rounded-lg px-3 py-1.5 text-xs text-gray-300 border border-white/10">
                  🔴 Live Map — 847 vehicles
                </div>
                <div className="absolute bottom-3 right-3 flex gap-2">
                  <span className="bg-[#F97316]/20 text-[#F97316] text-xs px-2 py-1 rounded">On Route</span>
                  <span className="bg-gray-500/20 text-gray-400 text-xs px-2 py-1 rounded">Idle</span>
                  <span className="bg-red-500/20 text-red-400 text-xs px-2 py-1 rounded">Alert</span>
                </div>
              </div>

              {/* Vehicle List */}
              <div className="bg-[#0C1222] rounded-xl p-4 border border-white/5">
                <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-3">
                  Active Vehicles
                </div>
                <div className="space-y-3 overflow-hidden">
                  {vehicleData.map((v, i) => (
                    <div key={i} className="flex items-start gap-3 pb-3 border-b border-white/5 last:border-0 last:pb-0">
                      <div
                        className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                          v.status === "On Route"
                            ? "bg-[#F97316]"
                            : v.status === "Idle"
                            ? "bg-gray-500"
                            : "bg-red-500"
                        }`}
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-white">{v.id}</div>
                        <div className="text-xs text-gray-500 truncate">{v.driver}</div>
                        <div className="text-xs text-gray-600 truncate">{v.location}</div>
                      </div>
                      <div className="ml-auto text-right shrink-0">
                        <div className="text-xs text-gray-400">{v.fuel}% fuel</div>
                        {v.speed > 0 && (
                          <div className="text-xs text-green-400">{v.speed} mph</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
