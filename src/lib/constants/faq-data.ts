// Type-safe FAQ category
import React from "react";

export interface FAQItem {
  question: string;
  answer: string | React.ReactNode;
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
    title: "Booking and Reservations",
    items: [
      {
        question: "How do I book an experience with AOAP?",
        answer:
          "Booking your adventure is simple! You can reserve your stay directly through our online booking portal on our website. Select your preferred dates, choose your accommodations. If you prefer personalized assistance, our concierge team is available and ready to assist you in your booking. Once booked our concierge team will be reaching out to you to book all experiences and hand craft your itinerary for your stay with us.",
      },
      {
        question: "Can I reserve an experience without making a full payment?",
        answer:
          "In most cases, a deposit is required to secure your reservation. This allows us to hold your accommodations and selected experiences exclusively for you. Depending on the package or promotion, flexible payment options may be available. The remaining balance is typically due prior to arrival. For specific payment plan options, please contact our reservations team for details.",
      },
      {
        question: "Will I get an instant confirmation after booking?",
        answer:
          "Yes. Once your booking is successfully completed, you will receive an email confirmation immediately. Your confirmation will include reservation details, selected experiences, stay dates, payment summary, and important pre-arrival information. If you do not receive your confirmation within a few minutes, please check your spam folder or contact our team to ensure everything was processed correctly.",
      },
      {
        question: "What if my preferred dates are not available?",
        answer:
          "If your desired dates are unavailable, we recommend checking nearby dates for availability or contacting our reservations team to explore alternative options. Due to high demand for our guided excursions and all-inclusive adventure packages, some dates may book quickly. We encourage booking early to secure your preferred stay.",
      },
    ],
  },

  {
    id: "payments",
    title: "Payments & Refunds",
    items: [
      {
        question: "What payment options are available?",
        answer:
          "We offer multiple secure payment options to make booking easy and convenient. Accepted forms of payment include all major credit and debit cards, as well as resort-issued credits or gift certificates. If you are booking a group stay, private event, or custom package, our reservations team can assist with tailored payment arrangements.",
      },
      {
        question: "Is my payment secure on AOAP?",
        answer: React.createElement(
          "p",
          null,
          "Yes. Your payment security is extremely important to us. All transactions at ",
          React.createElement(
            "strong",
            null,
            "America's Outdoor Adventure Park (AOAP)"
          ),
          " are processed through encrypted, secure payment gateways that protect your personal and financial information. We do not store sensitive payment details on our servers. You can book with confidence knowing your information is handled with the highest level of security."
        ),
      },
      {
        question: "What is the cancellation & refund policy?",
        answer:
          "Our cancellation and refund policy is designed to balance flexibility with the planning required for guided outdoor experiences. Cancellations made within the approved cancellation window may qualify for a refund or resort credit. Cancellations made outside of the designated window may result in forfeiture of the deposit or a partial refund. No-shows and same-day cancellations are typically non-refundable. Because many of our guided excursions require staffing, equipment preparation, and limited capacity planning, we encourage guests to review the cancellation terms listed in their confirmation email at the time of booking. For exact details regarding your reservation, please contact our team directly.",
      },
      {
        question: "How long does it take to process refunds?",
        answer:
          "Once a refund is approved, it is typically processed within 5–10 business days. Processing times may vary depending on your financial institution. Refunds are issued back to the original form of payment whenever possible. Resort credits, if applicable, are usually issued faster than bank-processed refunds. If you have questions about the status of a refund, our guest services team is happy to assist.",
      },
    ],
  },

  {
    id: "packages",
    title: "Packages & Discounts",
    items: [
      {
        question: "Can I customize my itinerary?",
        answer:
          "Yes. One of the best parts of staying with us is the ability to personalize your adventure. While we offer curated all-inclusive packages designed for the ultimate outdoor experience, guests can customize their itinerary by selecting preferred guided excursions, activities, and enhancements based on availability. Our concierge team is available to help you build a stay that fits your pace — whether you want high-adrenaline adventure, relaxation, or a balanced mix of both.",
      },
      {
        question: "Are meals included?",
        answer: React.createElement(
          "p",
          null,
          "Yes — meals are included as part of our all-inclusive experience. Each day of your stay includes a ",
          React.createElement("strong", null, "Continental Breakfast"),
          " with pastries, fruit, cereals, yogurt, coffee, and juices; a ",
          React.createElement("strong", null, "Grab-and-Go Lunch"),
          " with high-quality prepared options designed to fuel your day of guided adventure; and a ",
          React.createElement("strong", null, "Sit-Down Dinner"),
          " at our on-site restaurant featuring thoughtfully prepared entrees in a relaxed, welcoming atmosphere. If you have dietary restrictions or special requests, please notify us in advance and we will do our best to accommodate your needs."
        ),
      },
      {
        question: "Do you offer group discounts?",
        answer:
          "Yes. We offer special pricing and customized packages for corporate retreats, family reunions, wedding parties, bachelor and bachelorette groups, and private group bookings. Group discounts vary based on party size, length of stay, and selected experiences. For custom quotes and event coordination, please contact our reservations or events team directly.",
      },
      {
        question: "Can I add extra days to my stay?",
        answer:
          "Absolutely. Guests may extend their stay based on availability. Additional nights can often be added during booking or after your reservation is confirmed by contacting our team. We recommend securing extra days in advance, especially during peak season, as availability may be limited.",
      },
    ],
  },

  {
    id: "events",
    title: "Events and Activities",
    items: [
      {
        question: "What events and activities do you offer?",
        answer:
          "America’s Outdoor Adventure Park offers a curated lineup of guided excursions and on-site experiences designed for adventure, connection, and unforgettable memories. Depending on the season and package, offerings may include guided SxS trail excursions, racing clinics, culinary experiences such as pasta making, mixology, and wine tastings, group challenges and outdoor activities, as well as seasonal events and specialty weekends. Our event calendar may vary throughout the year. Guests receive detailed scheduling information prior to arrival, and our concierge team is always available to assist with planning.",
      },
      {
        question: "I need help with an existing booking. What should I do?",
        answer:
          "We’re here to help. If you need to modify your reservation, add experiences, update guest information, or have questions about your itinerary, please contact our reservations team directly. To assist you quickly, please have your reservation confirmation number, primary guest name, and stay dates available. Our team will review your request and provide guidance based on availability and booking terms.",
      },
      {
        question: "Where can I find support?",
        answer: React.createElement(
          React.Fragment,
          null,
          React.createElement(
            "p",
            null,
            "Support is available in several ways:"
          ),
          React.createElement(
            "ul",
            {
              style: {
                listStyleType: "disc",
                paddingLeft: "1.25rem",
                marginTop: "0.5rem",
                marginBottom: "0.5rem",
              },
            },
            React.createElement(
              "li",
              null,
              React.createElement(
                "strong",
                null,
                "Reservations & Concierge Team"
              ),
              " – For booking assistance, itinerary changes, and general questions."
            ),
            React.createElement(
              "li",
              null,
              React.createElement("strong", null, "Guest Services"),
              " – For on-site support during your stay."
            ),
            React.createElement(
              "li",
              null,
              React.createElement("strong", null, "Email Support"),
              " – For non-urgent inquiries."
            ),
            React.createElement(
              "li",
              null,
              React.createElement("strong", null, "Phone Support"),
              " – For immediate assistance."
            )
          ),
          React.createElement(
            "p",
            null,
            "Contact details can be found on our ",
            React.createElement("strong", null, "Contact Us"),
            " page. We are committed to providing a seamless experience from booking to departure, and our team is always happy to assist."
          )
        ),
      },
    ],
  },

  // {
  //   id: "general",
  //   title: "General Help & Support",
  //   items: [
  //     {
  //       question: "I need help with an existing booking.",
  //       answer: "You can contact our support team anytime.",
  //     },
  //     {
  //       question: "Where can I find support?",
  //       answer: "Email or live chat support is available 24/7.",
  //     },
  //   ],
  // },
];
