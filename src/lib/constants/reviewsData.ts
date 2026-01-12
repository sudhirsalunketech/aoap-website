export type Review = {
  id: string;
  name: string;
  date: string;
  headline: string;
  placeholder?: string;
  profileImage: string;
};

export const reviews: Review[] = [
  {
    id: "1",
    name: "Romon Polonsky",
    date: "7 weeks ago",
    headline:
      "Just had a 3-days adventure. Great guided ride and personalized attention. Definitely coming back.",
    profileImage: "/images/review-1.png",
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
  },
  {
    id: "3",
    name: "Andy Bradley",
    date: "10 weeks ago",
    headline:
      "This place was amazing! The trails range from easy to difficult, and the scenery was great! Staff was nice and cabins were comfy! Would recommend to stay here for tons of UTV riding and fun!",
    profileImage: "/images/review-3.png",
  },
  {
    id: "4",
    name: "Ken LeBlanc",
    date: "September 21",
    headline:
      "Was honored to be the first VIP Guest at America&apos;s Outdoor Adventure Park. Had two of the greatest days racing, rock climbing and fishing as well as RC racing and eating",
    placeholder:
      "Jaxon Tanner and Garner didn&apost allow me to lift a finger (2 best concierge). I had a pond cabin to myself. They left me incredible goody bags and filled my cabin with food. Everyone at this place is incredible!! I can&apost wait to go again. They are literally putting tens of millions into this place and it shows!!! Best weekend vacation ever.",
    profileImage: "/images/review-4.png",
  },
];
