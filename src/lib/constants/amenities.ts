import { Media } from "@/components/amenities/mediaCarousel";

export const AMENITY_DATA = {
  resortPool: {
    slug: "resort-pool",
    title: "Resort Pool Complex",
    subtitle: "Your Post-Adventure Oasis",
    description: `Take a break from the trails, tracks, and outdoor thrills. The pool complex at AOAP is the perfect place to lounge, cool off, and show off your cannonball skills. Our pool complex features two adult pools, a dedicated kids' section, and a lazy river where you can float your way to total relaxation.

Whether you're splashing with the family or catching some sun poolside, you'll find everything you need to recharge before your next adventure.

Grab a drink from the poolside bar, take a dip, and enjoy your private cabana that includes food delivery service. Trained lifeguards are on duty during all operating hours, so parents can relax knowing everyone's safe.`,
    age: "All ages",
    hours:
      "Open seasonally from 9 AM to 5 PM daily. Pool access is included for all overnight guests. Pool access is not available to non-staying visitors.",
    features: [
      "Two adult pools plus a kid-friendly splash zone with shallow depths",
      "Poolside bar, snacks, and food delivery to cabanas",
      "Life Guards always on duty",
    ],
    media: [
      {
        src: "/images/amenities/resort-pool.png",
        type: "image" as const,
        alt: "Resort Pool Complex",
      },
      {
        src: "/images/resort-pool-images/swim-one.png",
        type: "image" as const,
        alt: "Resort pool fun",
      },
      {
        src: "/images/resort-pool-images/swim-two.png",
        type: "image" as const,
        alt: "Guests enjoying the pool",
      },
      {
        src: "/images/resort-pool-images/swim-three.png",
        type: "image" as const,
        alt: "Pool complex view",
      },
    ],
  },

  cigarVip: {
    slug: "cigar-and-vip-lounge",
    title: "Cigar & VIP Lounge",
    subtitle: "Relax In Sophisticated Comfort",
    description:
      "Unwind in an atmosphere of refined elegance. Enjoy fine cigars, top-shelf drinks, and exceptional service in a luxurious lounge setting.",
    age: "All ages allowed",
    hours:
      "Visit our Hours of Operations page for the most up-to-date information.",
    features: [
      "Comfortable seating",
      "Rich, upscale ambiance",
      "Limited day passes available",
    ],
    media: [
      {
        src: "/images/invest-with-us-images/vip-launge.png",
        type: "image" as const,
        alt: "Cigar & VIP Lounge",
      },
    ] as Media[],
  },
  lazyRiver: {
    slug: "lazy-river",
    title: "Lazy River",
    subtitle:
      "When it’s time to take a break from laps on the track, take a few laps around the lazy river.",
    description: `What’s a vacation without a little R&R? Our lazy river lets you slow down and float at your own pace. Grab a tube, settle in, and let the current do the work while you drift along.

Kids love it, adults appreciate it, and everybody gets out a little more relaxed than when they got in.`,
    age: "All ages",
    hours: "Open seasonally from May through September, 9 AM to 5 PM daily.",
    features: [
      "Easy, scenic float through the resort pool complex",
      "Great for all ages, kids and adults welcome",
      "Tubes provided, relaxation guaranteed",
    ],
    media: [],
  },
  exclusiveCabanas: {
    slug: "exclusive-cabanas",
    title: "Exclusive Cabanas",
    subtitle: "Your Private Oasis Awaits",
    description:
      "Relax in shaded comfort and style with your own private cabana—just steps away from the action. Whether you're enjoying a refreshing drink or escaping the sun, every moment feels truly exclusive.",
    age: "All ages allowed",
    hours:
      "Visit our Hours of Operations page for the most up-to-date information.",
    features: [
      "First come, first serve availability",
      "Located steps from the pool action",
      "Shaded private seating",
      "Included with your stay",
    ],
    media: [
      {
        src: "/images/activities/cabanas.png",
        type: "image" as const,
        alt: "Exclusive Cabanas",
      },
    ] as Media[],
  },

  atvTrails: {
    slug: "atv-utv-trails",
    title: "ATV & UTV Trails",
    subtitle: "Ride through miles of rugged off-road adventure.",
    description:
      "Explore our professionally designed ATV and UTV trail system built for both beginners and experienced riders. From scenic forest paths to adrenaline-pumping terrain, it’s an unforgettable ride.",
    age: "16+ (with valid license)",
    hours: "Open from 8 AM to 6 PM",
    features: ["Guided trails", "Safety gear", "Multiple track levels"],
    media: [
      {
        src: "/images/invest-with-us-images/atv-utv-trails.png",
        type: "image" as const,
        alt: "ATV Trails",
      },
    ] as Media[],
  },

  foodCourt: {
    slug: "food-truck-court",
    title: "Food Truck Court",
    subtitle: "Refuel with delicious eats from local vendors.",
    description:
      "Grab burgers, tacos, cold drinks and more from our rotating lineup of food trucks. The perfect stop between adventures.",
    age: "All ages",
    hours: "Open from 11 AM to 9 PM",
    features: ["Multiple cuisines", "Outdoor seating", "Kid friendly"],
    media: [
      {
        src: "/images/amenities/food-truck.png",
        type: "image" as const,
        alt: "Food Truck Court",
      },
    ] as Media[],
  },
  playground: {
    slug: "playground",
    title: "Playground",
    subtitle: "Endless Fun For Kids Of All Ages",
    description:
      "Located within the pool complex next to the splash pad, our playground offers safe, shaded, and exciting fun for children of all ages. Parents can relax nearby while kids explore.",
    age: "All ages allowed (recommended 2+)",
    hours:
      "Open during the summer season. Visit our Hours of Operations page for the most up-to-date information.",
    features: [
      "Located next to splash pad",
      "Ample shaded seating for parents",
      "99% fenced for enhanced safety",
    ],
    media: [
      {
        src: "/images/invest-with-us-images/children-sliding.png",
        type: "image" as const,
        alt: "Playground",
      },
    ] as Media[],
  },

  trails: {
    slug: "trails",
    title: "Trail Accessible Creeks & Springs",
    subtitle: "Nature at its purest.",
    description:
      "Explore scenic trails leading to crystal clear creeks and natural springs — perfect for relaxing or light adventure.",
    age: "All ages",
    hours: "Open all day",
    features: ["Nature trails", "Creeks", "Scenic views"],
    media: [
      {
        src: "/images/map/trails.jpeg",
        type: "image" as const,
        alt: "Trails",
      },
    ] as Media[],
  },

  raceTracks: {
    slug: "race-tracks",
    title: "All Level Race Tracks",
    subtitle: "Tracks designed for beginners to pros.",
    description:
      "Our race tracks offer multiple difficulty levels for every rider, from casual to competitive.",
    age: "16+",
    hours: "Open from 8 AM to 8 PM",
    features: ["Beginner tracks", "Pro tracks", "Safety barriers"],
    media: [
      {
        src: "/images/invest-with-us-images/all-race-tracks.png",
        type: "image" as const,
        alt: "Race Tracks",
      },
    ],
  },

  dragStrip: {
    slug: "drag-strip",
    title: "Drag Strip",
    subtitle: "Feel the rush of high-speed action.",
    description:
      "Experience straight-line racing on our professionally built drag strip.",
    age: "18+",
    hours: "Open from 10 AM to 9 PM",
    features: ["Timing system", "Safety crew", "High-speed lanes"],
    media: [
      {
        src: "/images/invest-with-us-images/drag-strip.png",
        type: "image" as const,
        alt: "Drag Strip",
      },
    ],
  },

  rcTrack: {
    slug: "rc-track",
    title: "Custom RC Track & Viewing",
    subtitle: "Big Thrills in Miniature Racing",
    description:
      "Take control and race on our custom-built RC track designed for hobbyists and pros alike. Challenging turns and exciting features make it fun for all skill levels. RC car rentals included.",
    age: "All ages allowed",
    hours:
      "Visit our Hours of Operations page for the most up-to-date information.",
    features: [
      "Custom-designed RC track",
      "RC car rentals included",
      "Viewing area for spectators",
    ],
    media: [
      {
        src: "/images/invest-with-us-images/all-race-tracks.png",
        type: "image" as const,
        alt: "Custom RC Track",
      },
    ] as Media[],
  },

  washbay: {
    slug: "washbay",
    title: "ATV / UTV Washbay",
    subtitle: "Clean up after the ride.",
    description:
      "Fully equipped wash bays to clean your ATVs and UTVs after a muddy adventure.",
    age: "All ages",
    hours: "Open from 8 AM to 7 PM",
    features: ["High pressure wash", "Drainage", "Eco friendly"],
    media: [
      {
        src: "/images/invest-with-us-images/utv-washbay.png",
        type: "image" as const,
        alt: "Washbay",
      },
    ],
  },

  bathhouse: {
    slug: "bathhouse",
    title: "Public Bathhouse",
    subtitle: "Freshen up and relax.",
    description:
      "Clean and modern bathhouse facilities for guests after a day of adventure.",
    age: "All ages",
    hours: "Open 24 hours",
    features: ["Hot showers", "Changing rooms", "Restrooms"],
    media: [
      {
        src: "/images/amenities/bathhouse.png",
        type: "image" as const,
        alt: "Bathhouse",
      },
    ],
  },

  restaurant: {
    slug: "restaurant",
    title: "Lodge Restaurant & Bar",
    subtitle: "Dine in style.",
    description: "Enjoy delicious meals, drinks, and a cozy lodge atmosphere.",
    age: "All ages",
    hours: "Open from 11 AM to 10 PM",
    features: ["Full menu", "Bar", "Indoor seating"],
    media: [
      {
        src: "/images/invest-with-us-images/lodge-restaurant.png",
        type: "image" as const,
        alt: "Restaurant",
      },
    ],
  },

  pavilion: {
    slug: "pavilion",
    title: "Pavilion Venue & Gardens",
    subtitle: "Perfect for events and gatherings.",
    description:
      "A beautiful venue surrounded by gardens — ideal for weddings, parties, and events.",
    age: "All ages",
    hours: "Open by booking",
    features: ["Event space", "Gardens", "Stage area"],
    media: [
      {
        src: "/images/invest-with-us-images/pavillion-and-garden.png",
        type: "image" as const,
        alt: "Pavilion",
      },
    ],
  },

  store: {
    slug: "store",
    title: "General Store & Coffee Shop",
    subtitle: "Grab essentials and refreshments.",
    description:
      "Pick up snacks, gear, souvenirs and enjoy freshly brewed coffee.",
    age: "All ages",
    hours: "Open from 8 AM to 8 PM",
    features: ["Snacks", "Merchandise", "Coffee"],
    media: [
      {
        src: "/images/invest-with-us-images/general-store.png",
        type: "image" as const,
        alt: "Store",
      },
    ],
  },

  poolsideCabanas: {
    slug: "pool-side-bar",
    title: "Poolside Cabanas",
    subtitle: "Private VIP Cabanas For Your Whole Crew",
    description:
      "Sometimes the best part of a big adventure day is having a spot to call your own. Our poolside cabanas give you a private, shaded retreat right next to the action so you can kick back, cool off, and regroup before heading out for round two. When the kids want to dart between the playground and the pool, our cabanas are the perfect spot for parents who want a quieter spot away from the splash zone. Each cabana is designed for comfort with comfortable seating, cooling fans, and space to spread out. Food and drinks can be delivered right to you, so there's no need to get up. It's the easy way to make a full day at AOAP feel a little more relaxed.",
    age: "All ages",
    hours: "Included with your stay (availability varies)",
    features: [
      "Private shaded space with plush seating and cooling fans",
      "Food and beverage delivery directly to your cabana",
      "Steps away from the resort pool and all the action",
    ],
    media: [
      {
        src: "/images/resort-pool-images/swim-three.png",
        type: "image" as const,
        alt: "Poolside Cabanas",
      },
    ],
  },
  laundromat: {
    slug: "laundromat",
    title: "Laundromat",
    subtitle: "Fresh and Clean, Anytime You Need",
    description:
      "Our on-site laundromat offers convenient, easy-to-use machines to keep your clothes fresh throughout your stay.",
    age: "All ages",
    hours:
      "Visit our Hours of Operations page for the most up-to-date information.",
    features: [
      "On-site washer and dryer machines",
      "Convenient and easy to use",
      "Available throughout your stay",
    ],
    media: [
      {
        src: "/images/amenities/laundromat.png",
        type: "image" as const,
        alt: "On-site Laundromat",
      },
    ],
  },
};

export const BOOK_EXPERIENCE_URL =
  "https://www.campspot.com/book/americas-outdoor-adventure-park";
export const DAY_PASS_URL = "/en/day-pass";
