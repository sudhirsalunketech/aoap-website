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
    image: "/images/offers/activity/testimonials-activity-4.png",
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
    id: "beth-jones",
    name: "Beth Jones",
    rating: 5.0,
    headline:
      "Was a great experience! 1st time fishing for spoonbills, and Tommy didnt disappoint! Highly recommend booking an adventure with No Wake services!",
    fullReview:
      "Was a great experience! 1st time fishing for spoonbills, and Tommy didnt disappoint! Highly recommend booking an adventure with No Wake services!",
    profileImage: "/images/review-1.png",
  },
  {
    id: "melissa-montes",
    name: "Melissa Montes",
    rating: 5.0,
    headline:
      "AOAP Adventure Park should be on every family's bucket list. It's literally one of the best all inclusive family vacations spots I've found in the U.S.",
    fullReview:
      "AOAP Adventure Park should be on every family's bucket list. It's literally one of the best all inclusive family vacations spots I've found in the U.S. Affordable, clean, super friendly, and packed with adventure. My kids are already begging to go back! They loved the lazy river and unlimited ice cream. Shoutout to Kelly and Joe...",
    profileImage: "/images/review-2.png",
  },
  {
    id: "harold-rivera",
    name: "Harold Rivera",
    rating: 5.0,
    headline:
      "Tommy's tours always amazing. He is professional and patient. Always takes time out to give our son fishing tips and advice.",
    fullReview:
      "Tommy's tours always amazing. He is professional and patient. Always takes time out to give our son fishing tips and advice. Tommy has the best equipment to ensure you get the most out of your fishing trip. The only thing his boat can't do is put the fish in the boat for you!",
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
