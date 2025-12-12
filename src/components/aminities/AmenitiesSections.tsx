import React from "react";
import ActivityCard from "./ActivityCard";

interface AmenitiesSectionsProps {
  refsMap: Record<string, React.RefObject<HTMLDivElement | null>>;
}

interface CardData {
  image: string;
  title: string;
  subtitle: string;
  description: string;
  cta?: string;
}

interface AmenitySection {
  id: string;
  title: string;
  cards: CardData[];
}

const AmenitiesSections: React.FC<AmenitiesSectionsProps> = ({ refsMap }) => {
  const IMAGE = "/images/map/panoroma-img.jpg"; // ⭐ All cards will use this image

  const amenitiesSections: AmenitySection[] = [
    {
      id: "water",
      title: "Water and Relaxation",
      cards: [
        {
          image: IMAGE,
          title: "Resort Pool",
          subtitle: "Make a Splash!",
          description:
            "Dive into refreshing waters and unwind in a relaxing pool environment. Enjoy the calming ambiance created by gentle waves. Perfect for families and solo travelers alike. A truly peaceful aquatic escape.",
        },
        {
          image: IMAGE,
          title: "Lazy River",
          subtitle: "Float Your Worries Away",
          description:
            "Drift effortlessly along a winding river designed for ultimate relaxation. Experience slow-moving currents that calm the mind. A great way to unwind after a day of adventure. Relax, float, and enjoy serenity.",
        },
        {
          image: IMAGE,
          title: "Waterfall Zone",
          subtitle: "Nature-Inspired Calm",
          description:
            "Stand under cascading waterfalls for a refreshing experience. The sound of water enhances your sense of peace. Ideal for relaxing moments throughout your visit. A natural oasis in the park.",
        },
        {
          image: IMAGE,
          title: "Jacuzzi Spa",
          subtitle: "Warm Bubbles of Bliss",
          description:
            "Enjoy warm jets that soothe your muscles and calm your spirit. Ideal for recovery after high-energy activities. Relax with friends or enjoy a solo moment. A luxurious treat for every visitor.",
        },
        {
          image: IMAGE,
          title: "Kids Splash Pool",
          subtitle: "Fun for Little Adventurers",
          description:
            "A safe and playful space designed for children to enjoy water fun. Splash zones, tiny slides, and shallow areas included. Watch your kids have the time of their lives. Perfect for families with young ones.",
        },
      ],
    },

    {
      id: "adventure",
      title: "Adventure & Activities",
      cards: [
        {
          image: IMAGE,
          title: "Zipline Adventure",
          subtitle: "Fly High",
          description:
            "Soar through the sky on one of the park’s thrilling ziplines. Feel the adrenaline rushing as you glide above scenic landscapes. Perfect for adventure lovers seeking new heights. Experience excitement safely.",
        },
        {
          image: IMAGE,
          title: "ATV Ride",
          subtitle: "Ride Like a Pro",
          description:
            "Hop on an ATV and ride through rugged terrains with confidence. A thrilling off-road journey awaits every explorer. Perfect for groups and solo riders too. Unleash your adventurous side today.",
        },
        {
          image: IMAGE,
          title: "Rock Climbing",
          subtitle: "Reach New Heights",
          description:
            "Challenge yourself on our exciting rock climbing structures. Whether beginner or expert, there’s something for you. Build strength and confidence as you climb. A safe and fun experience for all.",
        },
        {
          image: IMAGE,
          title: "Archery Range",
          subtitle: "Aim with Precision",
          description:
            "Learn the art of archery in a safe and guided environment. Practice your aim and hit the bullseye. Great for teens and adults alike. Improve focus while having fun.",
        },
        {
          image: IMAGE,
          title: "Rope Course",
          subtitle: "Balance & Agility",
          description:
            "Navigate through challenging rope obstacles high above the ground. Test balance, strength, and courage. Ideal for team-building and personal challenges. A thrilling adventure awaits.",
        },
      ],
    },

    {
      id: "food",
      title: "Food and Drinks",
      cards: [
        {
          image: IMAGE,
          title: "Adventure Café",
          subtitle: "Fresh & Delicious",
          description:
            "Enjoy delicious meals prepared with fresh ingredients daily. A perfect spot to recharge between activities. Comfortable seating and quick service available. Something tasty for everyone.",
        },
        {
          image: IMAGE,
          title: "Juice Bar",
          subtitle: "Cool & Refreshing",
          description:
            "Beat the heat with our colorful selection of fresh juices. Hydrate with fruity blends packed with vitamins. A refreshing break for all ages. Perfect for sunny days at the park.",
        },
        {
          image: IMAGE,
          title: "Outdoor Grill",
          subtitle: "Flavors That Excite",
          description:
            "Enjoy grilled dishes prepared live before you. Smoky flavors and juicy bites for every taste. A must-try culinary experience at the park. Ideal for families and food lovers.",
        },
        {
          image: IMAGE,
          title: "Snack Corner",
          subtitle: "Quick Bites Anytime",
          description:
            "Grab light snacks and easy bites throughout the day. Perfect for on-the-go explorers. Affordable and quick to pick up. Stay energized without stopping the fun.",
        },
        {
          image: IMAGE,
          title: "Dessert Station",
          subtitle: "Sweet Treat Heaven",
          description:
            "Indulge in a collection of desserts for all sweet lovers. Cakes, ice creams, and pastries included. A sugary reward after your adventures. Make every moment sweeter.",
        },
      ],
    },

    {
      id: "facilities",
      title: "Facilities and Perks",
      cards: [
        {
          image: IMAGE,
          title: "Locker Zone",
          subtitle: "Safe & Secure",
          description:
            "Store your valuables safely in secure lockers. Easy access throughout your visit. Designed to give you peace of mind. A trusted facility for all guests.",
        },
        {
          image: IMAGE,
          title: "Changing Rooms",
          subtitle: "Clean & Spacious",
          description:
            "Enjoy well-maintained changing rooms for your convenience. Equipped with all essential amenities. Perfect for families and groups. Freshen up anytime during your trip.",
        },
        {
          image: IMAGE,
          title: "Parking Facility",
          subtitle: "Hassle-Free",
          description:
            "Enjoy ample parking space near the entrance. Designed for easy entry and exit. Safe and secure parking all day long. A smooth start to your adventure.",
        },
        {
          image: IMAGE,
          title: "First Aid Center",
          subtitle: "Always Ready",
          description:
            "A well-equipped first aid center staffed with trained professionals. Safety and health always come first. Immediate care available if needed. Your well-being matters to us.",
        },
        {
          image: IMAGE,
          title: "Rest Area",
          subtitle: "Comfort Spots",
          description:
            "Take a break in cozy rest areas placed throughout the park. Shaded seating and cool breeze available. A relaxing pause between adventures. Perfect for all age groups.",
        },
      ],
    },
  ];

  return (
    <div className="flex flex-col gap-16">
      {amenitiesSections.map((section) => (
        <div
          key={section.id}
          id={section.id}
          ref={refsMap[section.id]}
          className="flex flex-col gap-3 md:gap-4"
        >
          <h3 className="text-2xl font-bold">{section.title}</h3>

          <div className="grid lg:grid-cols-2 gap-x-10 gap-y-6">
            {section.cards.map((card, index) => (
              <ActivityCard
                key={index}
                image={card.image}
                title={card.title}
                subtitle={card.subtitle}
                description={card.description}
                cta={card.cta}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default AmenitiesSections;
