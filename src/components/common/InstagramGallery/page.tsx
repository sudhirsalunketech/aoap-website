"use client";

import React from "react";
import StyledDiv from "./Styled-div";

export default function InstagramGallery() {
  const stars = [
    { top: "-8px", left: "10%", delay: "0s", color: "text-orange-500" },
    { top: "-12px", left: "25%", delay: "0.2s", color: "text-blue-500" },
    { top: "-6px", left: "40%", delay: "0.4s", color: "text-pink-500" },
    { top: "-10px", left: "55%", delay: "0.6s", color: "text-orange-500" },
    { top: "-8px", left: "70%", delay: "0.8s", color: "text-blue-500" },
    { top: "-12px", left: "85%", delay: "1s", color: "text-pink-500" },
    { top: "100%", left: "15%", delay: "0.3s", color: "text-orange-500" },
    { top: "100%", left: "35%", delay: "0.5s", color: "text-blue-500" },
    { top: "100%", left: "60%", delay: "0.7s", color: "text-pink-500" },
    { top: "100%", left: "80%", delay: "0.9s", color: "text-orange-500" },
  ];

  return (
    <section className="w-full py-12 bg-white z-50">
      <div className="mx-auto max-w-[95%] px-4 z-50">

        {/* Header */}
        <div className="relative text-center mb-6">
          <h3 className="text-3xl font-medium text-gray-700 relative inline-block">
            Join our Community!
            {stars.map((star, i) => (
              <span
                key={i}
                className={`star animate-bounce ${star.color}`}
                style={{
                  top: star.top,
                  left: star.left,
                  animationDelay: star.delay,
                }}
              >
                ✨
              </span>
            ))}
          </h3>
        </div>

        {/* Social icons */}
        <div className="flex items-center justify-center gap-6 mb-8">
          <a
            href="#"
            className="social-link-hover center-inline"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-pink-500 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="3" strokeWidth="2" />
                <rect x="3" y="3" width="18" height="18" rx="5" strokeWidth="2" />
              </svg>
            </div>
            <span className="text-gray-700 font-medium">@aoapoffroad</span>
          </a>

          <a
            href="#"
            className="social-link-hover center-inline"
          >
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">f</span>
            </div>
            <span className="text-gray-700 font-medium">America's Outdoor Adventure Park</span>
          </a>
        </div>

        {/* Slider uses local base media */}
        <StyledDiv />
      </div>
    </section>
  );
}
