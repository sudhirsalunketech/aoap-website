// Type-safe FAQ category
export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQCategory {
  id: string;
  title: string;
  items: FAQItem[];
}

// Export all categories
export const faqCategories: FAQCategory[] = [
  {
    id: "booking",
    title: "Booking & Reservations",
    items: [
      {
        question: "How do I book an experience with AOAP?",
        answer:
          "You can book directly through our website.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make",
      },
      {
        question: "Can I reserve an experience without making full payment?",
        answer: "Yes, partial payment is allowed depending on availability.",
      },
      {
        question: "Will I get an instant confirmation after booking?",
        answer: "Yes, you will receive an instant confirmation.",
      },
      {
        question: "What if my preferred dates are not available?",
        answer: "We will suggest alternative available dates.",
      },
    ],
  },

  {
    id: "payments",
    title: "Payments & Refunds",
    items: [
      {
        question: "What payment options are available?",
        answer: "We accept all major payment methods.",
      },
      {
        question: "Is my payment secure on AOAP?",
        answer: "Yes, all transactions are encrypted.",
      },
      {
        question: "What is the cancellation & refund policy?",
        answer: "Refunds are processed within 3–5 days.",
      },
      {
        question: "How long does it take to process refunds?",
        answer: "Usually 3–7 business days.",
      },
    ],
  },

  {
    id: "packages",
    title: "Packages & Discounts",
    items: [
      {
        question: "Can I customize my itinerary?",
        answer: "Yes, customization options are available.",
      },
      {
        question: "Are meals included?",
        answer: "Meals are included in selected packages only.",
      },
      {
        question: "Do you offer group discounts?",
        answer: "Yes, group discounts are available.",
      },
      {
        question: "Can I add extra days?",
        answer: "Yes, additional days can be added on request.",
      },
    ],
  },

  {
    id: "Events",
    title: "Events and Activities",
    items: [
      {
        question: "I need help with an existing booking.",
        answer: "You can contact our support team anytime.",
      },
      {
        question: "Where can I find support?",
        answer: "Email or live chat support is available 24/7.",
      },
      {
        question: "Lorem ipsum dolor sit amet?",
        answer: "Placeholder answer here.",
      },
      {
        question: "Lorem ipsum dolor sit amet?",
        answer: "Placeholder answer here.",
      },
    ],
  },

  {
    id: "general",
    title: "General Help & Support",
    items: [
      {
        question: "I need help with an existing booking.",
        answer: "You can contact our support team anytime.",
      },
      {
        question: "Where can I find support?",
        answer: "Email or live chat support is available 24/7.",
      },
      {
        question: "Lorem ipsum dolor sit amet?",
        answer: "Placeholder answer here.",
      },
      {
        question: "Lorem ipsum dolor sit amet?",
        answer: "Placeholder answer here.",
      },
    ],
  },
];
