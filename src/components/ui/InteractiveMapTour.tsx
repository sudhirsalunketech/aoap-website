"use client";

import Image from "next/image";

// Use the provided aerial image from the Images folder
const backgroundImage = "/images/eedadc0ff427e2fc3ba84a1bd51eeb38dd3cee26.jpg";

const spots = [
  { id: "entrance", name: "ENTRANCE", left: "8%", top: "80%" },
  { id: "rv", name: "RV SITES", left: "18%", top: "60%" },
  { id: "pavilion", name: "PAVILION", left: "28%", top: "48%" },
  { id: "cabins", name: "CABINS", left: "38%", top: "36%" },
  { id: "pool", name: "POOL", left: "48%", top: "34%" },
  { id: "trails", name: "TRAILS", left: "56%", top: "28%" },
  { id: "track", name: "TRACK", left: "68%", top: "44%" },
  { id: "dry", name: "DRY CAMPING", left: "86%", top: "52%" },
  { id: "common", name: "COMMON AREA", left: "44%", top: "72%" },
];

export default function InteractiveMapTour() {
  return (
    <section className="w-full relative py-12">
      <div className="max-w-[1200px] mx-auto px-4">
        {/* Title */}
        <h3 className="text-center text-2xl md:text-3xl font-medium text-gray-700 mb-6">
          Take the 3D Walkthrough Tour
        </h3>

        {/* Map container */}
        <div className="relative w-full h-[620px] rounded-sm overflow-hidden shadow-sm">
          {/* Aerial image */}
          <Image
            src={backgroundImage}
            alt="Aerial map"
            fill
            className="object-cover"
            sizes="(max-width: 1200px) 100vw, 1200px"
            unoptimized
          />

          {/* soft fog at top */}
          <div
            className="absolute top-0 left-0 right-0 h-28 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.95), rgba(255,255,255,0.0))",
            }}
          />

          {/* Pins */}
          {spots.map((s) => (
            <div
              key={s.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
              style={{ left: s.left, top: s.top }}
            >
              {/* Pin circle with small image inside */}
              <div className="w-14 h-14 rounded-full border-4 border-black bg-black overflow-hidden flex items-center justify-center shadow-lg">
                {/* use thumbnail slice of same image for realism - reusing same image scaled down */}
                <Image
                  src={backgroundImage}
                  alt={s.name}
                  width={56}
                  height={56}
                  className="object-cover"
                  unoptimized
                />
              </div>

              {/* label pill */}
              <div className="mt-2 px-3 py-1 rounded-full bg-black text-white text-xs font-semibold tracking-wide shadow-md">
                {s.name}
              </div>
            </div>
          ))}

          {/* Floating small purple example label (as in screenshot) - positioned near trails */}
          <div
            style={{ left: "54%", top: "22%" }}
            className="absolute transform -translate-x-1/2 -translate-y-1/2"
          >
            <div className="inline-flex flex-col items-center gap-1">
              <div className="px-3 py-1 rounded-md bg-violet-500 text-white text-xs font-medium">
                Rectangle 11805
              </div>
              <div className="px-3 py-1 rounded-full bg-black text-white text-xs font-semibold">
                TRAILS
              </div>
            </div>
          </div>

          {/* Bottom center 'All Spots' control */}
          <div className="absolute left-1/2 transform -translate-x-1/2 bottom-4">
            <button className="flex items-center gap-3 bg-white rounded-xl px-4 py-2 shadow-md">
              <svg
                className="h-4 w-4 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8h18M3 12h18M3 16h18"
                />
              </svg>
              <span className="text-sm text-gray-700 font-medium">
                All Spots
              </span>
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        /* make sure pins stay crisp on retina */
        @media (max-width: 768px) {
          .w-14 {
            width: 48px;
          }
        }
      `}</style>
    </section>
  );
}

