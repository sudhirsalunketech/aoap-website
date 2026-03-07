export interface ActivityCardType {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface ReviewCardType {
  id: string;
  name: string;
  rating: number;
  headline: string;
  fullReview: string;
  profileImage: string;
}

export const ACTIVITY_CARDS_DATA: ActivityCardType[] = [
  {
    id: "the-hunt",
    title: "The Hunt",
    description:
      "You'll be glued to the screen, watching a 60-pound giant move toward your line. It's visual, it's high-tech, and it's a total rush. You don't guess where the fish are—you hunt them with lasers.",
    image: "/images/offers/activity/testimonials-activity-1.png",
  },
  {
    id: "the-strike",
    title: "The Strike",
    description:
      "When that fish finally hits your line, your heart will jump. You'll hear the reel scream as a prehistoric monster tries to run.",
    image: "/images/offers/activity/testimonials-activity-2.png",
  },
  {
    id: "the-battle",
    title: "The Battle",
    description:
      "Lean back and reeling in a spoonbill is a full-body workout. There is nothing like the feeling of finally pulling a giant out of the water and realizing you won the fight.",
    image: "/images/offers/activity/testimonials-activity-3.png",
  },
  {
    id: "action-for-everyone",
    title: "Action for Everyone",
    description:
      'Because we find the fish instantly with screens and sonar, we delete the "boring" parts of fishing. You go straight to the adrenaline.',
    image: "/images/offers/fishing-experience-1.jpg",
  },
  {
    id: "the-result",
    title: "The Result",
    description:
      "Even if you have never held a fishing rod in your life, our tech makes you a master hunter in minutes.",
    image: "/images/offers/activity/testimonials-activity-5.png",
  },
];

export const REVIEW_CARDS_DATA: ReviewCardType[] = [
  {
    id: "Jason M.",
    name: "Jason M.",
    rating: 5.0,
    headline:
      "I was worried my kids would get bored fishing, but the 'Live-Scope' screen changed everything. They were glued to the TV watching the fish move. When my 12-year-old hooked an 80-pounder, the whole boat went crazy. Best family memory ever!",
    fullReview:
      "I was worried my kids would get bored fishing, but the 'Live-Scope' screen changed everything. They were glued to the TV watching the fish move. When my 12-year-old hooked an 80-pounder, the whole boat went crazy. Best family memory ever!",
    profileImage: "/images/offers/fishing-experience-2.jpg",
  },
  {
    id: "Sarah L.",
    name: "Sarah L.",
    rating: 5.0,
    headline:
      "I've never fished a day in my life, but the guides made it so easy. It really does feel like a video game. I landed a giant Spoonbill in the first hour. The resort picked us up, fed us, and took us back to our cabin. 10/10 experience.",
    fullReview:
      "I've never fished a day in my life, but the guides made it so easy. It really does feel like a video game. I landed a giant Spoonbill in the first hour. The resort picked us up, fed us, and took us back to our cabin. 10/10 experience.",
    profileImage: "/images/offers/fishing-experience-3.jpg",
  },
  {
    id: "The Miller Family",
    name: "The Miller Family",
    rating: 5.0,
    headline:
      "AOAP is the real deal. We've stayed at other 'all-inclusive' spots, but they always charge extra for the cool stuff. Getting a $1,000 charter for free was insane. Between the racing clinic and the fishing, we didn't want to leave!",
    fullReview:
      "AOAP is the real deal. We've stayed at other 'all-inclusive' spots, but they always charge extra for the cool stuff. Getting a $1,000 charter for free was insane. Between the racing clinic and the fishing, we didn't want to leave!",
    profileImage: "/images/review-3.png",
  },
  {
    id: "eric-nelson",
    name: "Eric Nelson",
    rating: 5.0,
    headline:
      "We had a blast at the lazer and light show and because of the young gentleman at the front gate and the abundant ray of information that I ask from him he made me want to come this summer. I look forward to it.",
    fullReview:
      "We had a blast at the lazer and light show and because of the young gentleman at the front gate and the abundant ray of information that I ask from him he made me want to come this summer. I look forward to it.",
    profileImage: "/images/review-4.png",
  },
];
