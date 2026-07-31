"use client";

import React from "react";

const WelcomeSection = () => {
  return (
    <section className="relative w-full py-16 sm:py-24 bg-slate-900 overflow-hidden">
      {/* Background Colors & Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-slate-50 to-blue-100/70" />

      {/* Background Blur Orbs */}
      <div className="absolute -top-24 -right-24 w-[28rem] h-[28rem] bg-[#2e5dd0]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-[24rem] h-[24rem] bg-blue-400/20 rounded-full blur-3xl pointer-events-none" />

      {/* Background Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#2e5dd0 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="max-w-4xl mx-auto px-5 sm:px-6 relative z-10">
        
        {/* Main Glass Card */}
        <div className="relative bg-white/70 backdrop-blur-2xl rounded-3xl border border-white/80 shadow-2xl shadow-blue-900/10 p-8 sm:p-12 md:p-16 transition-all duration-300 hover:shadow-blue-900/15">

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 leading-[1.2] tracking-tight text-left">
            Welcome to{" "}
            <span className="bg-gradient-to-r from-[#2e5dd0] via-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Quick Print Assists
            </span>
          </h2>

          {/* Divider */}
          <div className="w-20 h-1.5 bg-gradient-to-r from-[#2e5dd0] to-blue-400 rounded-full mt-5 mb-8" />

          {/* Exact Text Content */}
          <div className="space-y-6 text-slate-600 text-base sm:text-lg leading-relaxed text-left font-normal">
            
            <p>
              Quick Print Assists is your trusted destination for printers,
              ink, toner, and everyday printing essentials. Our goal is to
              simplify your decisions by providing clear information and
              dependable recommendations.
            </p>

            <p>
              Whether you&apos;re printing at home, working remotely, or managing
              office tasks, we help you find solutions that are reliable,
              efficient, and easy to understand.
            </p>

            <p>
              From browsing to checkout, we focus on creating a smooth,
              transparent experience so you can shop with confidence
              and clarity.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

export default WelcomeSection;