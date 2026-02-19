"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function DemoForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    fleetSize: "",
    industry: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-[#0C1222] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#F97316]/60 transition-colors text-sm";

  return (
    <section id="demo" className="section-padding bg-[#0C1222]">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#F97316] text-sm font-semibold uppercase tracking-widest mb-3 block">
              Get Started Today
            </span>
            <h2
              className="text-4xl md:text-5xl font-extrabold text-white mb-6"
              style={{ fontFamily: "var(--font-plus-jakarta)" }}
            >
              See FleetGuard in Action —{" "}
              <span className="gradient-text">Free Demo</span>
            </h2>
            <p className="text-gray-400 mb-8 text-lg leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
              Schedule a personalized 30-minute demo with one of our fleet specialists. We&apos;ll show you exactly how FleetGuard works for your industry and fleet size.
            </p>

            <div className="space-y-5">
              {[
                { icon: "⏱", title: "30-Minute Session", desc: "Live walkthrough tailored to your needs" },
                { icon: "🚛", title: "Customized for Your Fleet", desc: "We configure examples to match your industry" },
                { icon: "📊", title: "ROI Projection Report", desc: "You'll receive a custom savings report after" },
                { icon: "🔒", title: "No Commitment", desc: "No credit card. No pushy sales pitch." },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F97316]/15 flex items-center justify-center text-lg shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm" style={{ fontFamily: "var(--font-plus-jakarta)" }}>
                      {item.title}
                    </div>
                    <div className="text-gray-500 text-sm" style={{ fontFamily: "var(--font-inter)" }}>
                      {item.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-3xl border border-white/10 p-8"
          >
            {submitted ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "var(--font-plus-jakarta)" }}>
                  You&apos;re on the list!
                </h3>
                <p className="text-gray-400 text-sm" style={{ fontFamily: "var(--font-inter)" }}>
                  Our team will reach out within 1 business day to schedule your demo.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3
                  className="text-xl font-bold text-white mb-6"
                  style={{ fontFamily: "var(--font-plus-jakarta)" }}
                >
                  Request Your Free Demo
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-500 mb-1.5 block">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="John Smith"
                      value={form.name}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1.5 block">Work Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="john@company.com"
                      value={form.email}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-500 mb-1.5 block">Company Name *</label>
                    <input
                      type="text"
                      name="company"
                      required
                      placeholder="Acme Logistics"
                      value={form.company}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1.5 block">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+1 (555) 000-0000"
                      value={form.phone}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-500 mb-1.5 block">Fleet Size *</label>
                    <select
                      name="fleetSize"
                      required
                      value={form.fleetSize}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Select fleet size</option>
                      <option value="5-24">5–24 vehicles</option>
                      <option value="25-99">25–99 vehicles</option>
                      <option value="100-499">100–499 vehicles</option>
                      <option value="500+">500+ vehicles</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1.5 block">Industry</label>
                    <select
                      name="industry"
                      value={form.industry}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Select industry</option>
                      <option value="trucking">Trucking / Freight</option>
                      <option value="delivery">Last-Mile Delivery</option>
                      <option value="construction">Construction</option>
                      <option value="utilities">Utilities</option>
                      <option value="government">Government</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-500 mb-1.5 block">What's your biggest fleet challenge?</label>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Tell us about your pain points..."
                    value={form.message}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#F97316] hover:bg-[#ea6c10] text-white font-bold py-4 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-orange-500/30 text-lg"
                  style={{ fontFamily: "var(--font-plus-jakarta)" }}
                >
                  Book My Free Demo →
                </button>

                <p className="text-xs text-gray-600 text-center" style={{ fontFamily: "var(--font-inter)" }}>
                  By submitting, you agree to our Privacy Policy. We never share your data.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
