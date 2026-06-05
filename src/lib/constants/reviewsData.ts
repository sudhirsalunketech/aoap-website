export type Review = {
  id: string;
  name: string;
  date: string;
  headline: string;
  placeholder?: string;
  profileImage: string;
  /** Star rating shown on cabin details review cards */
  rating?: number;
};

export const DEFAULT_REVIEW_RATING = 5;

export const reviews: Review[] = [
  {
    id: "1",
    name: "Elizabeth Hardwick",
    date: "7 weeks ago",
    headline:
      "This place is amazing. There are probably 100 staff that we came in contact with and every one was friendly and helpful. We booked the luxury cabin and it was comfy and relaxing. Food is 5star quality. Most dinners had so much food I couldn't finish or didn't order dessert. The breakfast and lunch are great quality but a eat and go vibe because you aren't here to sit around. The trail rides and race track guides were well trained and so helpful. I felt very at ease riding.We did ax throwing, archery, smores, movie night, corn hole and were never bored. Over 4 hours of kart time a day was such a value.I can't wait to see what's coming up. We will for sure be coming back. We made great friends every ride and even started having dinners together from people all over the country.",
    profileImage: "/images/review-5.webp",
    rating: 5,
  },
  {
    id: "2",
    name: "Charlie Green",
    date: "9 weeks ago  ",
    headline:
      "My wife and I just spent 2 awesome days at AOA Park last week! We loved it! From working with Cameron in reservations, to Jaxson with ",
    placeholder:
      "our SxS rental our trip was seamless. The check in process was easy, our RZR rental orientation simple, and our camping experience (primitive camping) was perfect. The RZR trails and tracks were a lot of fun—felt like there were miles of wooded trails along creek beds to explore.The tracks were fun (a bit washed out in places). The BBQ dinner on Thursday night was delicious (more food than we could ever eat) and the staff at the restaurant were so nice. Even had great live music that night. We cannot wait to come back and ride the trails and tracks again! Overall a great experience—this place has a ton of potential! Highly recommend!!",
    profileImage: "/images/review-2.png",
    rating: 5,
  },
  {
    id: "3",
    name: "Andy Bradley",
    date: "10 weeks ago",
    headline:
      "This place was amazing! The trails range from easy to difficult, and the scenery was great! Staff was nice and cabins were comfy! Would recommend to stay here for tons of UTV riding and fun!",
    profileImage: "/images/review-3.png",
    rating: 5,
  },
  {
    id: "4",
    name: "Ken LeBlanc",
    date: "September 21",
    headline:
      "Was honored to be the first VIP Guest at America's Outdoor Adventure Park. Had two of the greatest days racing, rock climbing and fishing as well as RC racing and eating",
    placeholder:
      "Jaxon Tanner and Garner didn't allow me to lift a finger (2 best concierge). I had a pond cabin to myself. They left me incredible goody bags and filled my cabin with food. Everyone at this place is incredible!! I can't wait to go again. They are literally putting tens of millions into this place and it shows!!! Best weekend vacation ever.",
    profileImage: "/images/review-4.png",
    rating: 4.9,
  },
  {
    id: "5",
    name: "Romon Polonsky",
    date: "7 weeks ago",
    headline:
      "Just had a 3-days adventure. Great guided ride and personalized attention. Definitely coming back.",
    profileImage: "/images/review-1.png",
    rating: 5,
  },
  {
    id: "6",
    name: "Paul PPI",
    date: "Recent review",
    headline:
      "Everything was awesome. Your team and customer service were phenomenal, and we are encouraging our group to leave 5-star reviews.",
    placeholder:
      "Hey Cameron, it's Paul PPI. Thanks for setting us up. Your customer service was awesome, and Candace and the staff were phenomenal. Top notch place. We are going to help you get Google reviews from our group. We will definitely send repeat customers your way. It was a great meeting place for our small group. The excursions and everything were perfect. Please make sure Lorenzo and Jesse know they did a great job helping us get set up. Food was good, no complaints on our end, and the cabins were set up perfectly for us to have that double meeting and hangout space. Appreciate it, and thanks again.",
    profileImage: "/images/stays/premium-onebedroom-kingbed-v1-1.webp",
    rating: 5,
  },
];

export function getReviewDisplayText(review: Review): string {
  return [review.headline, review.placeholder].filter(Boolean).join(" ").trim();
}

export function getReviewRating(review: Review): number {
  return review.rating ?? DEFAULT_REVIEW_RATING;
}
