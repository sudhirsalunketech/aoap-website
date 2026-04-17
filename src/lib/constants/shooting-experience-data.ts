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
    id: "the-setup",
    title: "The Setup",
    description:
      "Your instructor walks you through each firearm before you ever pull a trigger. Safety first, confidence always — then it's time to shoot.",
    image: "/images/offers/shooting-testimonials-1.webp",
  },
  {
    id: "the-shot",
    title: "The Shot",
    description:
      "When the target breaks or the steel rings, you'll feel it. That first clean hit is the moment most people are hooked for life.",
    image: "/images/offers/shooting-testimonials-2.webp",
  },
  {
    id: "the-coach",
    title: "The Instructor",
    description:
      "Every session is guided by at least one certified instructor who adapts to your level in real time — pushing experienced shooters harder and bringing first-timers up to speed fast.",
    image: "/images/offers/shooting-testimonials-3.webp",
  },
  {
    id: "the-competition",
    title: "The Competition",
    description:
      "Three guns, one winner. At the end of every session we tally the score and crown the GOAT — Greatest of All Time. It's all in good fun. Until it isn't.",
    image: "/images/offers/shooting-testimonials-4.webp",
  },
  {
    id: "the-result",
    title: "The Result",
    description:
      "Pistol. Shotgun. Rifle. Two hours and fifteen minutes later, you leave a better shooter than you arrived — and probably already planning your next visit.",
    image: "/images/offers/shooting-testimonials-5.webp",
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
      "We had a blast at the laser and light show and because of the young gentleman at the front gate and the abundant ray of information that I ask from him he made me want to come this summer. I look forward to it.",
    fullReview:
      "We had a blast at the laser and light show and because of the young gentleman at the front gate and the abundant ray of information that I ask from him he made me want to come this summer. I look forward to it.",
    profileImage: "/images/review-4.png",
  },
];
