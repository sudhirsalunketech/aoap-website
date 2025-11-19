"use client";

import Image from "next/image";

type Review = {
  id: string;
  name: string;
  date: string;
  headline: string;
  placeholder: string;
  profileImage: string;
};

const reviews: Review[] = [
  {
    id: "1",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh.",
    profileImage: "", // Placeholder - add actual profile image path
  },
  {
    id: "2",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh.",
    profileImage: "", // Placeholder - add actual profile image path
  },
  {
    id: "3",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh.",
    profileImage: "", // Placeholder - add actual profile image path
  },
  {
    id: "4",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh.",
    profileImage: "", // Placeholder - add actual profile image path
  },
  {
    id: "5",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh.",
    profileImage: "", // Placeholder - add actual profile image path
  },
  {
    id: "6",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh.",
    profileImage: "", // Placeholder - add actual profile image path
  },
];

export default function ReviewsSection() {
  const left = reviews.slice(0, 3);
  const right = reviews.slice(3);

  return (
    <section className="w-full py-16 px-6">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left column */}
          <div className="flex flex-col items-start gap-10">
            {left.map((r) => (
              <div key={r.id} className="w-64 relative">
                <ReviewCard review={r} />
              </div>
            ))}
          </div>

          {/* Center Column */}
          <div className="flex flex-col items-center text-center px-6">
            <h2 className="text-3xl sm:text-4xl md:text-4xl font-semibold text-gray-700 mb-4">
              Real Stories.
              <br />
              Happy Adventures!
            </h2>
            <p className="max-w-[360px] text-sm text-gray-500 mb-6">
              {"Every adventure tells a story — and our guests tell the best ones. From first-time explorers to"}
              {"returning adventurers, hear what people love most about their all-inclusive escape at America's"}
              {"Outdoor Adventure Park."}
            </p>
            <button className="flex items-center gap-3 bg-[#F7A840] text-white rounded-full px-5 py-2 shadow">
              <span className="font-medium">Load More Reviews</span>
              <span className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-white/20">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </button>
          </div>

          {/* Right column */}
          <div className="flex flex-col items-end gap-10">
            {right.map((r) => (
              <div key={r.id} className="w-64 relative">
                <ReviewCard review={r} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');
      `}</style>
    </section>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="relative">
      {/* Dark olive card */}
      <div className="bg-[#3d3e33] rounded-xl p-5 pt-28 text-white shadow-lg overflow-hidden">
        {/* subtle wave SVG pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100" style={{ transform: 'rotate(10deg)' }}>
          <defs>
            <pattern id={`w${review.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M0 10 Q5 0 10 10 T20 10" stroke="#ffffff" strokeWidth="0.6" fill="none" strokeOpacity="0.04" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill={`url(#w${review.id})`} />
        </svg>

        <div className="relative z-10">
          <p className="text-sm mb-3 opacity-90">{review.headline}</p>
          <p className="text-xs text-gray-300 mb-6">{review.placeholder}</p>
          <a href="#" className="flex items-center gap-3 text-[#F7A840] text-xs font-semibold">
            <span>READ FULL STORY</span>
            <span className="inline-flex items-center justify-center h-6 w-6 rounded-full border border-[#F7A840]">
              <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </a>
        </div>
      </div>

      {/* White floating card with image and name - positioned overlapping top */}
      <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 w-56">
        <div className="bg-white rounded-lg shadow-lg pb-4">
          <div className="w-full h-36 overflow-hidden rounded-md border border-gray-100">
            {review.profileImage ? (
              <Image src={review.profileImage} alt={review.name} width={224} height={144} className="object-cover" />
            ) : (
              <div className="w-full h-[144px] bg-gradient-to-br from-gray-400 to-gray-500 flex items-center justify-center">
                <span className="text-white text-xs opacity-70">Profile Image</span>
              </div>
            )}
          </div>
          <h4 className="text-center mt-3 text-xl" style={{ fontFamily: "'Great Vibes', cursive" }}>
            {review.name}
          </h4>
          <div className="flex justify-center">
            <span className="bg-[#F7A840] text-white text-xs rounded-full px-3 py-1 mt-2">{review.date}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
