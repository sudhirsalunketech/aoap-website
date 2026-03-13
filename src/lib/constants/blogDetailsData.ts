export type FAQ = {
  q: string;
  a: string;
};

export interface RelatedBlog {
  id: number;
  image: string;
  category: string;
  title: string;
  description: string;
  link: string;
}

export const relatedBlogs: RelatedBlog[] = [
  {
    id: 1,
    image: "/images/blog-details-images/family-trip.png",
    category: "Family Trips",
    title: "How to Choose a Kid-Friendly Adventure Resort",
    description:
      "Learn how to find the perfect adventure destination that balances safety, excitement and comfort for the whole family.",
    link: "/blog-details",
  },
  {
    id: 2,
    image: "/images/blog-details-images/swimming-pool.webp",
    category: "Family Trips",
    title: "Best Resorts With Pools for Kids",
    description:
      "Discover family-friendly resorts that feature pools, lazy rivers and water fun for every age.",
    link: "/blog-details",
  },
  {
    id: 3,
    image: "/images/blog-details-images/park-view.png",
    category: "Family Trips",
    title: "Top Outdoor Adventures for Families",
    description:
      "From trail rides to outdoor parks, explore the best experiences that bring families together.",
    link: "/blog-details",
  },
];

export const FAQS: FAQ[] = [
  {
    q: "What makes an adventure outdoor resort healthier than a regular resort?",
    a: "Built-in nature exposure, consistent movement, and genuine social connection — all without losing the comfort and convenience that make vacations actually relaxing.",
  },
  {
    q: "Are these trips family-friendly and beginner-friendly?",
    a: "Absolutely. All-abilities guidance means instructors adapt to your skill level, graded terrain ensures you start at appropriate difficulty and progress naturally.",
  },
  {
    q: "What activities actually stimulate kids' bodies and minds?",
    a: "Side-by-side rides, ropes courses, RC track racing, scenic loops, and pool play provide movement + coordination + social interaction.",
  },
  {
    q: "Why choose this over a passive vacation?",
    a: "Active, shared experiences consistently beat screens and sedentary time for mood improvement, focus enhancement, and family connection.",
  },
];
