"use client";

import Image from "next/image";

export default function ExpertAdviceSection() {
  return (
    <section className="relative py-24 overflow-hidden bg-[#f9f4ee]">
      {/* Background gradient and fade effect */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#f6eee6] via-[#f9f4ee] to-[#fff] opacity-90 pointer-events-none"
        style={{
          backgroundImage: "url(/mnt/data/Screenshot 2025-11-11 at 6.54.35 PM.png)",
        }}
      />

      <div className="relative max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center justify-between px-6 gap-8">
        {/* Left Panel - Form Section */}
        <div className="bg-[#b19175] text-white rounded-xl p-10 w-full lg:w-1/2 relative overflow-hidden shadow-lg">
          {/* Polka dot pattern overlay */}
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.3) 1px, transparent 1px)",
              backgroundSize: "10px 10px",
            }}
          />

          <div className="relative z-10">
            <h2 className="text-3xl font-semibold mb-2 flex items-center gap-3">
              <span role="img" aria-label="headphones">
                🎧
              </span>{" "}
              Not sure where to start?
            </h2>
            <p className="text-base mb-6 opacity-90">
              We have Expert Advice to Get you started
            </p>

            <form className="space-y-4">
              <div className="flex items-center gap-3 text-[#333] bg-white rounded-md p-2">
                <span className="text-sm flex-shrink-0">We are a group of</span>
                <select className="flex-1 rounded-md border-none outline-none bg-transparent text-sm">
                  <option value="">Select</option>
                  <option value="2">2</option>
                  <option value="4">4</option>
                  <option value="6">6</option>
                </select>
                <span className="text-sm">people. This trip is more of a</span>
                <select className="flex-1 rounded-md border-none outline-none bg-transparent text-sm">
                  <option value="">Select</option>
                  <option value="Adventure">Adventure</option>
                  <option value="Family">Family</option>
                  <option value="Relaxation">Relaxation</option>
                </select>
              </div>

              <div className="flex items-center gap-3 text-[#333] bg-white rounded-md p-2">
                <span className="text-sm flex-shrink-0">
                  When it comes to Side-by-Sides (SxS), we&apos;re
                </span>
                <select className="flex-1 rounded-md border-none outline-none bg-transparent text-sm">
                  <option value="">Select</option>
                  <option value="Newbies">Newbies</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Pros">Pros</option>
                </select>
              </div>

              <div className="flex items-center gap-3 text-[#333] bg-white rounded-md p-2">
                <span className="text-sm flex-shrink-0">What matters most to us is</span>
                <select className="flex-1 rounded-md border-none outline-none bg-transparent text-sm">
                  <option value="">Select</option>
                  <option value="Safety">Safety</option>
                  <option value="Thrill">Thrill</option>
                  <option value="Comfort">Comfort</option>
                </select>
              </div>

              <div className="flex items-center gap-3 mt-8">
                <button
                  type="button"
                  className="flex items-center gap-3 bg-white text-[#333] font-medium rounded-full px-5 py-2 shadow-md hover:bg-[#f4ede4] transition"
                >
                  <span>Book your Call</span>
                  <span role="img" aria-label="emoji">
                    📞
                  </span>
                </button>
                <p className="text-sm italic">We will call you!</p>
              </div>
            </form>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="w-full lg:w-1/2">
          <div className="rounded-2xl overflow-hidden shadow-md">
            <Image
              src="/mnt/data/Screenshot 2025-11-11 at 5.42.01 PM.png"
              alt="AOAP Reception"
              width={600}
              height={500}
              className="object-cover w-full h-auto"
            />
          </div>
        </div>
      </div>

      {/* Help Center Section */}
      <div className="relative mt-24 max-w-[1100px] mx-auto text-center px-4">
        <h3 className="text-2xl font-semibold text-gray-700 mb-8">Help Center</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <HelpCard title="Sponsor an event at AOAP" linkText="Get in Touch" />
          <HelpCard
            title="Download and fill the online Waiver form"
            linkText="Sign Now"
          />
          <HelpCard
            title="Online Payments and Discounts"
            linkText="Make a Payment"
          />
          <HelpCard
            title="Work with us – Careers at AOAP"
            linkText="Join us"
          />
        </div>
        <button className="flex items-center gap-3 bg-[#F7A840] text-white rounded-full px-6 py-2 text-sm mx-auto shadow-md">
          <span>View All FAQs</span>
          <span role="img" aria-label="emoji">
            🚗
          </span>
        </button>
      </div>
    </section>
  );
}

function HelpCard({
  title,
  linkText,
}: {
  title: string;
  linkText: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 text-center border border-gray-100 hover:shadow-md transition">
      <div className="flex justify-center mb-3">
        <div className="bg-gray-200 rounded-lg p-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6 text-gray-700"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M8 7V3M16 7V3M3 11h18M5 21h14a2 2 0 002-2V7H3v12a2 2 0 002 2z"
            />
          </svg>
        </div>
      </div>
      <h4 className="text-sm font-medium text-gray-800 mb-2">{title}</h4>
      <a
        href="#"
        className="text-[#2a7c6f] font-semibold text-sm hover:underline"
      >
        {linkText}
      </a>
    </div>
  );
}

