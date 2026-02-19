"use client";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";

const SAVINGS_PER_VEHICLE = {
  fuel: 1200,
  maintenance: 850,
  compliance: 400,
  productivity: 650,
};

export default function ROICalculator() {
  const [fleetSize, setFleetSize] = useState(50);
  const [avgMilesPerYear, setAvgMilesPerYear] = useState(60000);

  const savings = useMemo(() => {
    const base = Object.values(SAVINGS_PER_VEHICLE).reduce((a, b) => a + b, 0);
    const fuelMultiplier = avgMilesPerYear / 60000;
    const totalSavings =
      fleetSize *
      (SAVINGS_PER_VEHICLE.fuel * fuelMultiplier +
        SAVINGS_PER_VEHICLE.maintenance +
        SAVINGS_PER_VEHICLE.compliance +
        SAVINGS_PER_VEHICLE.productivity);
    return {
      fuel: Math.round(fleetSize * SAVINGS_PER_VEHICLE.fuel * fuelMultiplier),
      maintenance: Math.round(fleetSize * SAVINGS_PER_VEHICLE.maintenance),
      compliance: Math.round(fleetSize * SAVINGS_PER_VEHICLE.compliance),
      productivity: Math.round(fleetSize * SAVINGS_PER_VEHICLE.productivity),
      total: Math.round(totalSavings),
      monthly: Math.round(totalSavings / 12),
    };
  }, [fleetSize, avgMilesPerYear]);

  const fmt = (n: number) =>
    n >= 1000000
      ? `$${(n / 1000000).toFixed(1)}M`
      : n >= 1000
      ? `$${(n / 1000).toFixed(0)}K`
      : `$${n}`;

  const breakdownItems = [
    { label: "Fuel Savings", value: savings.fuel, color: "bg-[#F97316]", pct: (savings.fuel / savings.total) * 100 },
    { label: "Maintenance Reduction", value: savings.maintenance, color: "bg-blue-500", pct: (savings.maintenance / savings.total) * 100 },
    { label: "Compliance Automation", value: savings.compliance, color: "bg-green-500", pct: (savings.compliance / savings.total) * 100 },
    { label: "Productivity Gains", value: savings.productivity, color: "bg-purple-500", pct: (savings.productivity / savings.total) * 100 },
  ];

  return (
    <section id="roi" className="section-padding bg-[#0C1222]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#F97316] text-sm font-semibold uppercase tracking-widest mb-3 block">
            ROI Calculator
          </span>
          <h2
            className="text-4xl md:text-5xl font-extrabold text-white mb-4"
            style={{ fontFamily: "var(--font-plus-jakarta)" }}
          >
            See Your{" "}
            <span className="gradient-text">Potential Savings</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-lg" style={{ fontFamily: "var(--font-inter)" }}>
            Based on real data from 500+ FleetGuard customers. Adjust your fleet size and see the numbers.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl border border-white/10 overflow-hidden"
        >
          <div className="grid lg:grid-cols-2">
            {/* Controls */}
            <div className="p-8 md:p-10 border-b lg:border-b-0 lg:border-r border-white/10">
              <h3
                className="text-2xl font-bold text-white mb-8"
                style={{ fontFamily: "var(--font-plus-jakarta)" }}
              >
                Configure Your Fleet
              </h3>

              {/* Fleet Size */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-3">
                  <label
                    className="text-sm font-semibold text-gray-300"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    Fleet Size
                  </label>
                  <span
                    className="text-2xl font-bold gradient-text"
                    style={{ fontFamily: "var(--font-plus-jakarta)" }}
                  >
                    {fleetSize} vehicles
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={1000}
                  step={5}
                  value={fleetSize}
                  onChange={(e) => setFleetSize(Number(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #F97316 0%, #F97316 ${(fleetSize / 1000) * 100}%, #1a2540 ${(fleetSize / 1000) * 100}%, #1a2540 100%)`,
                  }}
                />
                <div className="flex justify-between text-xs text-gray-600 mt-1">
                  <span>5</span><span>250</span><span>500</span><span>1,000</span>
                </div>
              </div>

              {/* Miles per year */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-3">
                  <label
                    className="text-sm font-semibold text-gray-300"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    Avg Miles / Vehicle / Year
                  </label>
                  <span
                    className="text-2xl font-bold gradient-text"
                    style={{ fontFamily: "var(--font-plus-jakarta)" }}
                  >
                    {(avgMilesPerYear / 1000).toFixed(0)}K
                  </span>
                </div>
                <input
                  type="range"
                  min={20000}
                  max={150000}
                  step={5000}
                  value={avgMilesPerYear}
                  onChange={(e) => setAvgMilesPerYear(Number(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #F97316 0%, #F97316 ${((avgMilesPerYear - 20000) / 130000) * 100}%, #1a2540 ${((avgMilesPerYear - 20000) / 130000) * 100}%, #1a2540 100%)`,
                  }}
                />
                <div className="flex justify-between text-xs text-gray-600 mt-1">
                  <span>20K</span><span>60K</span><span>100K</span><span>150K</span>
                </div>
              </div>

              {/* Savings Breakdown */}
              <div className="space-y-3">
                {breakdownItems.map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-400">{item.label}</span>
                      <span className="text-white font-semibold">{fmt(item.value)}</span>
                    </div>
                    <div className="w-full bg-[#0C1222] rounded-full h-1.5">
                      <motion.div
                        className={`h-1.5 rounded-full ${item.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${item.pct}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Results */}
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <div className="text-center mb-10">
                <div className="text-gray-400 text-sm mb-2" style={{ fontFamily: "var(--font-inter)" }}>
                  Estimated Annual Savings
                </div>
                <motion.div
                  key={savings.total}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="text-6xl md:text-7xl font-extrabold gradient-text mb-3"
                  style={{ fontFamily: "var(--font-plus-jakarta)" }}
                >
                  {fmt(savings.total)}
                </motion.div>
                <div className="text-gray-400 text-sm">
                  = <span className="text-white font-semibold">{fmt(savings.monthly)}/mo</span> back in your pocket
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-[#1a2540] rounded-xl p-4 text-center border border-white/5">
                  <div className="text-3xl font-bold text-green-400 mb-1" style={{ fontFamily: "var(--font-plus-jakarta)" }}>
                    {Math.round((savings.total / (fleetSize * 3100)) * 100)}%
                  </div>
                  <div className="text-xs text-gray-500">ROI in Year 1</div>
                </div>
                <div className="bg-[#1a2540] rounded-xl p-4 text-center border border-white/5">
                  <div className="text-3xl font-bold text-blue-400 mb-1" style={{ fontFamily: "var(--font-plus-jakarta)" }}>
                    &lt;6mo
                  </div>
                  <div className="text-xs text-gray-500">Payback Period</div>
                </div>
              </div>

              <div className="bg-[#F97316]/10 border border-[#F97316]/30 rounded-xl p-5 mb-6">
                <p className="text-sm text-gray-300 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                  💡 <strong className="text-white">Pro tip:</strong> Companies with {fleetSize}+ vehicles save an average of{" "}
                  <strong className="text-[#F97316]">35% on fuel</strong> and reduce maintenance costs by{" "}
                  <strong className="text-[#F97316]">27%</strong> in the first year.
                </p>
              </div>

              <a
                href="#demo"
                className="w-full text-center bg-[#F97316] hover:bg-[#ea6c10] text-white font-bold px-6 py-4 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-orange-500/30 text-lg"
                style={{ fontFamily: "var(--font-plus-jakarta)" }}
              >
                Claim Your Savings →
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
