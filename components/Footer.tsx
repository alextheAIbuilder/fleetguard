import React from "react";

const footerLinks = {
  Product: ["GPS Tracking", "Maintenance", "Fuel Management", "Driver Safety", "Compliance", "Integrations"],
  Company: ["About Us", "Careers", "Press", "Contact"],
  Resources: ["Documentation", "API Reference", "Case Studies", "Blog", "Webinars"],
  Legal: ["Privacy Policy", "Terms of Service", "GDPR", "Security"],
};

export default function Footer() {
  return (
    <footer className="bg-[#080d1a] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#F97316] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M1 17H23M3 17V9L7 5H17L21 9V17M7 5V12M17 5V12M7 12H17M9 17V14H15V17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="font-bold text-lg text-white" style={{ fontFamily: "var(--font-plus-jakarta)" }}>
                Fleet<span className="text-[#F97316]">Guard</span>
              </span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-4" style={{ fontFamily: "var(--font-inter)" }}>
              The fleet management platform that maximizes ROI for modern operations.
            </p>
            <div className="flex gap-3">
              {["tw", "li", "yt"].map((s) => (
                <a key={s} href="#" className="w-8 h-8 rounded-lg bg-[#1a2540] flex items-center justify-center hover:bg-[#F97316]/20 transition-colors">
                  <span className="text-xs text-gray-500 uppercase">{s}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4
                className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4"
                style={{ fontFamily: "var(--font-plus-jakarta)" }}
              >
                {heading}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-gray-600 hover:text-[#F97316] transition-colors"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-700 text-sm" style={{ fontFamily: "var(--font-inter)" }}>
            © 2024 FleetGuard Technologies, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-gray-700">SOC 2 Type II Certified</span>
            <span className="text-xs text-gray-700">ISO 27001</span>
            <span className="flex items-center gap-1.5 text-xs text-green-600">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              All Systems Operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
