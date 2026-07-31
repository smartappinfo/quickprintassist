"use client";

import React from "react";
import Link from "next/link";

const heroImage = "/assets/homeHero.webp";

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-blue-50 via-slate-50 to-blue-100/70 py-16 sm:py-24">
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-blue-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 translate-y-1/3 w-[35rem] h-[35rem] bg-indigo-300/20 rounded-full blur-3xl pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 lg:gap-16">
          
          {/* LEFT CONTENT */}
          <div className="flex-1 text-center md:text-left">
            
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 border border-blue-200/60 text-blue-700 text-xs sm:text-sm font-semibold mb-6 shadow-sm backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
              Trusted Printing Solutions
            </div>

            {/* HEADING UPDATED HERE */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.15] tracking-tight">
              Your Trusted
              <span className="block bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Quick Print Assists
              </span>
            </h1>

            <p className="mt-6 text-slate-600 text-base sm:text-lg lg:text-xl max-w-xl mx-auto md:mx-0 leading-relaxed font-normal">
              Discover reliable printers, ink, toner, and expert printing
              solutions for home and office. We simplify printing with trusted
              recommendations and secure shopping.
            </p>

            {/* CTAs */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-stretch sm:items-center">
              <Link href="/product-category/all-in-one-printers" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base px-7 py-3.5 rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200">
                  Explore Products
                  <svg className="w-5 h-5 ml-2 -mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </Link>

              <Link href="/about" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto inline-flex items-center justify-center bg-white/80 hover:bg-white text-slate-700 hover:text-blue-700 font-semibold text-base px-7 py-3.5 rounded-xl shadow-md border border-slate-200/80 hover:border-blue-300 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 backdrop-blur-sm">
                  Know More About Us
                </button>
              </Link>
            </div>

            {/* Social Proof / Stats Strip */}
            <div className="mt-12 pt-8 border-t border-slate-200/60 grid grid-cols-3 gap-4 max-w-md mx-auto md:mx-0">
              <div>
                <div className="text-xl sm:text-2xl font-bold text-slate-800">100%</div>
                <div className="text-xs sm:text-sm text-slate-500">Verified Quality</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-slate-800">24/7</div>
                <div className="text-xs sm:text-sm text-slate-500">Expert Support</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-slate-800">Fast</div>
                <div className="text-xs sm:text-sm text-slate-500">Fast Delivery</div>
              </div>
            </div>

          </div>

          {/* RIGHT IMAGE WITH GLASS CARD DISPLAY */}
          <div className="flex-1 flex justify-center md:justify-end w-full">
            <div className="relative w-full max-w-md lg:max-w-lg">
              
              {/* Glass Backing Frame */}
              <div className="relative rounded-3xl bg-white/40 p-4 sm:p-6 backdrop-blur-xl border border-white/60 shadow-2xl shadow-blue-900/10 group transition duration-500 hover:shadow-blue-900/15">
                <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-white/80 to-blue-50/50 p-4 sm:p-6 flex items-center justify-center">
                  <img
                    src={heroImage}
                    alt="Printers Quick Print Assists"
                    className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-105"
                    fetchPriority="high"
                    width={588}
                    height={425}
                  />
                </div>

                {/* Floating Badge */}
                <div className="absolute -top-4 -right-2 sm:-right-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold shadow-lg shadow-blue-600/30 flex items-center gap-1.5 border border-white/20">
                  <svg className="w-4 h-4 text-yellow-300 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  #1 Printing Guide
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;