import { CardData } from "@/types/activities";

interface ActivitySection {
  id: string;
  title: string;
  cards: CardData[];
}

interface MapFaqItem {
  q: string;
  a: string;
}

export const mapFaqs: MapFaqItem[] = [
  {
    q: "Where can I get a map of the resort and trail system?",
    a: "Our resort and trail maps are conveniently located on our website for easy access prior to arrival. We recommend reviewing the layout before your stay so you can familiarize yourself with the property.",
  },
  {
    q: "Are the trails marked and rated for difficulty?",
    a: "Our trail systems are clearly marked throughout the property for easy navigation. However, trails are not individually rated for difficulty, as all trail riding is conducted during guided excursions. Your experienced guide will select routes appropriate for your group's skill level and ensure a safe, enjoyable experience.",
  },
  {
    q: "How far is the pool complex from the Main Lodge?",
    a: "The pool complex is just a short, convenient walk from the Main Lodge. Most guests can reach it in just a few minutes on foot.",
  },
  {
    q: "How is the WiFi and cell service at the resort?",
    a: "WiFi is available in the Main Lodge and key common areas throughout the resort. Cell service may vary depending on your carrier and location on property, especially while out on the trails. Many guests enjoy the opportunity to unplug while still having access to connectivity when needed.",
  },
];

export const activitiesSections: ActivitySection[] = [
  {
    id: "all-inclusive-adventures",
    title: "Racing Clinic",
    cards: [
      {
        image: "/images/activities/racing-clinic.webp",
        title: "Racing Clinic",
        subtitle: "Feel the Rush, Own the Track",
        description:
          "Push your limits on our racetracks, crafted for all skill levels. Whether you're a casual rider or a speed enthusiast, there's a track ready to deliver excitement and fun for everyone. Please note that Racing Clinic excursions are limited to one per day, per booking.",
        details: {
          time: "2-3 Hours",
          sessionTimes: "AM/NOON",
          driversAge: "21+ or Permit with 21+ Guardian",
          passengerAge: "5+ (Booster seats available)",
        },
        href: "/amenities/racing-clinic",
      },
      {
        image: "/images/itineraries/itineraries-hero.webp",
        title: "Guided Trail Rides",
        subtitle: "Discover Nature's Hidden Gems",
        description:
          "Enjoy all-inclusive, guided trail rides through some of Oklahoma's most scenic creeks an adventure designed for all experience levels and perfect for anyone looking to cool off and explore.",
        details: {
          time: " 2-3 hours",
          sessionTimes: "AM/NOON",
          driversAge: "21+ or Permit with 21+ Guardian",
          passengerAge: "5+ (Booster seats available)",
        },
        href: "/amenities/guided-trail-rides",
      },
      {
        image: "/images/activities/guided-night-rides.webp",
        title: "Guided Night Rides",
        subtitle: "Ride Into the Night",
        description:
          "Venture into the unknown on our nighttime UTV trails, where darkness heightens every sound, shadow, and turn. With limited visibility and pure adrenaline, this after-dark ride delivers a thrilling experience for both first-timers and seasoned riders alike.",
        details: {
          time: "2-3 Hours",
          sessionTimes: "PM",
          driversAge: "21+ Or Permit With 21+ Guardian",
          passengerAge: "5+ (Booster Seats Available)",
        },
        href: "/amenities/guided-night-rides",
      },
      {
        image: "/images/activities/excursion-to-disney.webp",
        title: "Excursion to Disney, Oklahoma",
        subtitle: "For Trail and Off-Roading Enthusiasts",
        // descriptionLeadBold: "(Begins May 1st, 2026)",
        description:
          "Hop aboard our convenient shuttle for a scenic 20-minute ride to Disney, Oklahoma, a town world-renowned for off-roading adventures.Home to the world's largest multiple-arch dam and surrounded by nearly 3,000 acres of legendary trails, Disney offers an unforgettable off-road experience.From rugged terrain to breathtaking views, this adventure is one guests can't help but want to experience again.",
        details: {
          time: "5-6 hours",
          sessionTimes: "NOON",
          driversAge: "21+ or Permit with 21+ Guardian",
          passengerAge: "5+",
        },
        href: "/amenities/excursion-to-disney-oklahoma",
      },
      {
        image: "/images/activities/dirt-bike-clinic.webp",
        title: "Dirt Bike Clinic",
        subtitle: "Feel the Rush, Own the Track",
        description:
          "Push your limits on our racetracks, crafted for all skill levels. Whether you're a casual rider or a speed enthusiast, there's a track ready to deliver excitement and fun for everyone.",
        comingSoonImage: "/images/activities/coming-soon.webp",
      },
    ],
  },
  {
    id: "premium",
    title: "All-Inclusive Activities",
    cards: [
      // {
      //   image: "/images/activities/mountain-biking.png",
      //   title: "Mountain Biking",
      //   subtitle: "Trail Adventure",
      //   description:
      //     "Tackle scenic trails with varying difficulty levels for an adrenaline-filled ride.",
      //   hideSubtitleAndCTA: true,
      // },
      {
        image: "/images/activities/archery-course.webp",
        title: "Archery Course",
        subtitle: "Aim for Excellence",
        description: "Practice your aim on our safe, supervised archery range.",
        hideSubtitleAndCTA: true,
      },
      // {
      //   image: "/images/activities/disc-golf.webp",
      //   title: "Disc Golf",
      //   subtitle: "Outdoor Fun",
      //   description:
      //     "Enjoy a fun and relaxing round of disc golf set in a beautiful outdoor setting.",
      //   hideSubtitleAndCTA: true,
      // },
      // {
      //   image: "/images/activities/gardening.png",
      //   title: "Gardening 101",
      //   subtitle: "Learn and Grow",
      //   description:
      //     "Learn the basics of planting, harvesting, and caring for your own garden.",
      //   hideSubtitleAndCTA: true,
      // },
      // {
      //   image: "/images/activities/homesteading.png",
      //   title: "Homesteading",
      //   subtitle: "Sustainable Living",
      //   description:
      //     "Experience hands-on lessons in sustainable living and self-sufficiency.",
      //   hideSubtitleAndCTA: true,
      // },
      // {
      //   image: "/images/activities/bushcraft.webp",
      //   title: "Bushcraft / Survival Skills",
      //   subtitle: "Wilderness Mastery",
      //   description:
      //     "Master essential wilderness skills, from fire-making to shelter building.",
      //   hideSubtitleAndCTA: true,
      // },
      // {
      //   image: "/images/activities/hiking.webp",
      //   title: "Hiking",
      //   subtitle: "Explore Nature",
      //   description:
      //     "Explore scenic trails at your own pace and enjoy the natural beauty of the park.",
      //   hideSubtitleAndCTA: true,
      // },
      // {
      //   image: "/images/activities/geocaching.webp",
      //   title: "Geocaching",
      //   subtitle: "Treasure Hunt",
      //   description:
      //     "Embark on a modern-day treasure hunt across the park and discover hidden gems along the trails.",
      //   hideSubtitleAndCTA: true,
      // },
      {
        image: "/images/activities/pond-fishing.webp",
        title: "Pond Fishing",
        subtitle: "Relaxing Waters",
        description:
          "Relax and unwind while casting a line in our stocked pond.",
        hideSubtitleAndCTA: true,
      },
    ],
  },
  {
    id: "all-inclusive-amenities",
    title: "All-Inclusive Amenities",
    cards: [
      {
        image: "/images/amenities/resort-pool.webp",
        title: "Resort Pool (Seasonal)",
        subtitle: "Make a Splash in Our Resort Pool!",
        description:
          "Take a refreshing dip or wade your way through our lazy river. Our resort pool complex is the perfect place to relax, recharge, and soak up the fun all day long.",
        href: "/amenities/resort-pool",
      },
      {
        image: "/images/activities/cabanas.webp",
        title: "Cabanas",
        subtitle: "Your Private Oasis Awaits",
        description:
          "Lounge in luxury on our cabanas, offering shaded comfort for the whole family. Perfect for unwinding poolside with privacy and style.",
        href: "/amenities/exclusive-cabanas",
      },
      {
        image: "/images/activities/playground.webp",
        title: "Playground",
        subtitle: "Endless Fun for Kids of All Ages",
        description:
          "Let the little ones run wild at the playground right in the center of the lazy river for ultimate fun!",
        href: "/amenities/playground",
      },
      {
        image: "/images/activities/custom-rc-track.webp",
        title: "Custom RC Track",
        subtitle: "Big Fun in Miniature Size",
        description:
          "Take control on our CUSTOM RC TRACK, designed for all RC enthusiasts. Whether you're a hobbyist or a pro, experience fast-paced fun with twists, turns, and exciting challenges.",
        href: "/amenities/rc-track",
      },
      {
        image: "/images/activities/laundromat.webp",
        title: "Laundromat",
        subtitle: "Fresh and Clean, Anytime You Need",
        description:
          "Our on-site Laundromat offers convenient, easy-to-use machines to keep your clothes fresh throughout your stay.",
        // hideSubtitleAndCTA: true,
        href: "/amenities/laundromat",
      },
      {
        image: "/images/activities/speakeasy.webp",
        title: "Speakeasy\n(Opening in August)",
        subtitle: "Luxury, Comfort, and Relaxation",
        description:
          "Unwind in style at the Speakeasy/VIP LOUNGE. Enjoy premium cigars and top-shelf drinks in an elegant, private setting.",
        href: "/amenities/",
        hideSubtitleAndCTA: true,
      },
      {
        image: "/images/activities/bonfire-and-smore.webp",
        title: "Bonfire and S’mores",
        subtitle: "Evening Gatherings",
        description:
          "Gather around a cozy fire, roast marshmallows, and enjoy classic s'mores under the stars.",
        hideSubtitleAndCTA: true,
      },
      {
        image: "/images/activities/animal-encounter.webp",
        title: "Animal Encounter",
        subtitle: "Meet Our Animals",
        description:
          "Meet the newest members of the AOAP Fam, and get those much needed highland cow snuggles!",
        hideSubtitleAndCTA: true,
      },
      {
        image: "/images/activities/go-karts.webp",
        title: "Go Karts",
        subtitle: "Race to Victory",
        description:
          "Feel the thrill of speed on our fun and family-friendly go-kart track.",
        hideSubtitleAndCTA: true,
      },
      {
        image: "/images/activities/jumbo-lawn-games.webp",
        title: "Jumbo Lawn Games",
        subtitle: "Oversized Fun for All",
        description:
          "Challenge friends and family with oversized games perfect for all ages.",
        hideSubtitleAndCTA: true,
      },
      {
        image: "/images/activities/outdoor-movie-nights.webp",
        title: "Outdoor Movie Nights",
        subtitle: "Cinema Under the Stars",
        description:
          "Enjoy movies under the night sky in a comfortable, outdoor setting.",
        hideSubtitleAndCTA: true,
      },
      {
        image: "/images/activities/board-games-room.webp",
        title: "Board Game Room",
        subtitle: "Strategy and Socializing",
        description:
          "Cozy up indoors with a wide selection of classic and modern board games.",
        hideSubtitleAndCTA: true,
      },
    ],
  },
  {
    id: "family",
    title: "ADD ONS ($)",
    cards: [],
  },
  {
    id: "example-itineraries",
    title: "Example Itineraries",
    cards: [],
  },
];
