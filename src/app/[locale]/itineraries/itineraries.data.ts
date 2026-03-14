export type CategoryType = "thrill-seekers" | "family" | "couples";
export type DurationType = "3-day" | "5-day" | "7-day";

export interface ItineraryDescription {
  text: string;
}

export interface ItineraryDay {
  num: string;
  header: string;
  times: string[];
  descriptions: ItineraryDescription[];
  images: string[];
  checkoutNote?: string;
}

export interface Itinerary {
  title: string;
  days: ItineraryDay[];
}

export type ItinerariesData = Record<
  "thrill-seekers" | "family" | "couples",
  Record<"3-day" | "5-day" | "7-day", Itinerary>
>;

export const ITINERARY_DATA: Record<
  CategoryType,
  Record<DurationType, Itinerary>
> = {
  "thrill-seekers": {
    "3-day": {
      title: "3-DAY THRILL SEEKERS RETREAT",
      days: [
        {
          num: "1",
          header: "ARRIVAL DAY",
          times: [
            "3:00 \u2013 5:00 PM",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Arrival & Check-In | Settle In and Explore" },
            { text: "Dinner at Lodge" },
            { text: "Bonfire & S\u2019mores" },
          ],
          images: [
            "/images/amenities-images/cabin-1.webp",
            "/images/adventure-food-images/sit-down-dinner-1.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/amenities-images/cabin-2.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-1.webp",
          ],
        },
        {
          num: "2",
          header: "DAY TWO",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Guided Night Ride" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-1.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-1.webp",
            "/images/activities/pond-fishing.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-2.webp",
            "/images/activities/dirt-bike-clinic.webp",
          ],
        },
        {
          num: "3",
          header: "CHECKOUT DAY",
          checkoutNote:
            "Checkout is at 11:00 AM. Guests are welcome to remain on property and enjoy activities for the rest of the day.",
          times: [
            "8:00 \u2013 11:00 AM",
            "11:00 AM",
            "Time Varies",
            "Rest of Day",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Cabin Checkout",
            },
            {
              text: "Optional: Tier One Activity",
            },
            { text: "Optional: All-Inclusive Activities" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-2.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-2.webp",
            "/images/activities/archery-course.webp",
            "/images/activities/go-karts.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/activities/geocaching.webp",
          ],
        },
      ],
    },
    "5-day": {
      title: "5-DAY THRILL SEEKERS RETREAT",
      days: [
        {
          num: "1",
          header: "ARRIVAL DAY",
          times: [
            "3:00 \u2013 5:00 PM",
            "4:00 \u2013 6:00 PM",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Arrival & Check-In | Settle In and Explore" },
            { text: "All Inclusive Activities" },
            { text: "Dinner at Lodge" },
            { text: "Bonfire & S\u2019mores" },
          ],
          images: [
            "/images/amenities-images/cabin-1.webp",
            "/images/activities/archery-course.webp",
            "/images/adventure-food-images/sit-down-dinner-1.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/amenities-images/cabin-2.webp",
            "/images/activities/disc-golf.webp",
          ],
        },
        {
          num: "2",
          header: "DAY TWO",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Guided Night Ride or Bonfire & S\u2019mores" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-1.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-1.webp",
            "/images/activities/dirt-bike-clinic.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-1.webp",
            "/images/activities/bonfire-and-smore.webp",
          ],
        },
        {
          num: "3",
          header: "DAY THREE",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Guided Night Ride" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-2.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-3.webp",
            "/images/activities/pond-fishing.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-2.webp",
            "/images/activities/archery-course.webp",
          ],
        },
        {
          num: "4",
          header: "DAY FOUR",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Outdoor Movie" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-1.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-4.webp",
            "/images/activities/dirt-bike-clinic.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-3.webp",
            "/images/activities/geocaching.webp",
          ],
        },
        {
          num: "5",
          header: "CHECKOUT DAY",
          checkoutNote:
            "Checkout is at 11:00 AM. Guests are welcome to remain on property and enjoy activities for the rest of the day.",
          times: ["8:00 \u2013 11:00 AM", "Time Varies", "Rest of Day"],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Optional: Tier One Activity",
            },
            { text: "Optional: All-Inclusive Activities" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-2.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-5.webp",
            "/images/activities/archery-course.webp",
            "/images/activities/go-karts.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/activities/bushcraft.webp",
          ],
        },
      ],
    },
    "7-day": {
      title: "7-DAY THRILL SEEKERS RETREAT",
      days: [
        {
          num: "1",
          header: "ARRIVAL DAY",
          times: [
            "3:00 \u2013 4:00 PM",
            "4:00 \u2013 6:00 PM",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Arrival & Check-In | Settle In and Explore" },
            { text: "Mixology Class or Overflow" },
            { text: "Dinner in Lodge" },
            { text: "Guided Night Ride" },
          ],
          images: [
            "/images/amenities-images/cabin-1.webp",
            "/images/activities/speakeasy.webp",
            "/images/adventure-food-images/sit-down-dinner-1.webp",
            "/images/all-inclusive-experience/guided-night-rides-1.webp",
            "/images/amenities-images/cabin-2.webp",
            "/images/activities/food-and-dining.webp",
          ],
        },
        {
          num: "2",
          header: "DAY TWO",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Outdoor Movie" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-1.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-1.webp",
            "/images/activities/pond-fishing.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-2.webp",
            "/images/activities/dirt-bike-clinic.webp",
          ],
        },
        {
          num: "3",
          header: "DAY THREE",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Guided Night Ride or Bonfire & S\u2019mores" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-2.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-2.webp",
            "/images/activities/archery-course.webp",
            "/images/activities/food-and-dining.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/all-inclusive-experience/guided-night-rides-3.webp",
          ],
        },
        {
          num: "4",
          header: "DAY FOUR",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Explore Our Open Amenities & Evening Experiences" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-1.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-3.webp",
            "/images/activities/dirt-bike-clinic.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-1.webp",
            "/images/activities/geocaching.webp",
          ],
        },
        {
          num: "5",
          header: "DAY FIVE",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Outdoor Movie" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-2.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-4.webp",
            "/images/activities/pond-fishing.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-2.webp",
            "/images/activities/archery-course.webp",
          ],
        },
        {
          num: "6",
          header: "DAY SIX",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Explore Our Open Amenities & Evening Experiences" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-1.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-5.webp",
            "/images/activities/outdoor-movie-nights.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-3.webp",
            "/images/activities/bushcraft.webp",
          ],
        },
        {
          num: "7",
          header: "CHECKOUT DAY",
          checkoutNote:
            "Checkout is at 11:00 AM. Guests are welcome to remain on property and enjoy activities for the rest of the day.",
          times: ["8:00 \u2013 11:00 AM", "Time Varies", "Rest of Day"],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Optional: Tier One Activity",
            },
            { text: "Optional: All-Inclusive Activities" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-2.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-8.webp",
            "/images/activities/archery-course.webp",
            "/images/activities/go-karts.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/activities/hiking.webp",
          ],
        },
      ],
    },
  },
  family: {
    "3-day": {
      title: "3-DAY FAMILY ITINERARY",
      days: [
        {
          num: "1",
          header: "ARRIVAL DAY",
          times: [
            "3:00 \u2013 4:00 PM",
            "4:00 \u2013 5:00 PM",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Arrival & Check-In | Settle In and Explore" },
            { text: "All-Inclusive Activities" },
            { text: "Dinner at Lodge" },
            { text: "Bonfire & S\u2019mores" },
          ],
          images: [
            "/images/amenities-images/cabin-1.webp",
            "/images/activities/pond-fishing.webp",
            "/images/adventure-food-images/sit-down-dinner-1.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/amenities-images/cabin-2.webp",
            "/images/activities/playground.webp",
          ],
        },
        {
          num: "2",
          header: "DAY TWO",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Guided Night Ride or Outdoor Movie" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-1.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-1.webp",
            "/images/activities/outdoor-movie-nights.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-1.webp",
            "/images/activities/dirt-bike-clinic.webp",
          ],
        },
        {
          num: "3",
          header: "CHECKOUT DAY",
          checkoutNote:
            "Checkout is at 11:00 AM. Guests are welcome to remain on property and enjoy activities for the rest of the day.",
          times: [
            "8:00 \u2013 11:00 AM",
            "11:00 AM",
            "Time Varies",
            "Rest of Day",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Cabin Checkout",
            },
            {
              text: "Optional: Tier One Activity",
            },
            { text: "Optional: All-Inclusive Activities" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-2.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-2.webp",
            "/images/activities/custom-rc-track.webp",
            "/images/activities/go-karts.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/activities/animal-encounter.webp",
          ],
        },
      ],
    },
    "5-day": {
      title: "5-DAY FAMILY ITINERARY",
      days: [
        {
          num: "1",
          header: "ARRIVAL DAY",
          times: [
            "3:00 \u2013 5:00 PM",
            "4:00 \u2013 6:00 PM",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Arrival & Check-In | Settle In and Explore" },
            { text: "All Inclusive Activities" },
            { text: "Dinner at Lodge" },
            { text: "Bonfire & S\u2019mores" },
          ],
          images: [
            "/images/amenities-images/cabin-1.webp",
            "/images/activities/pond-fishing.webp",
            "/images/adventure-food-images/sit-down-dinner-3.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/amenities-images/cabin-2.webp",
            "/images/activities/playground.webp",
          ],
        },
        {
          num: "2",
          header: "DAY TWO",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Guided Night Ride or Outdoor Movie" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-1.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-3.webp",
            "/images/activities/outdoor-movie-nights.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-1.webp",
            "/images/activities/dirt-bike-clinic.webp",
          ],
        },
        {
          num: "3",
          header: "DAY THREE",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Guided Night Ride" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-2.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-4.webp",
            "/images/activities/pond-fishing.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-2.webp",
            "/images/activities/archery-course.webp",
          ],
        },
        {
          num: "4",
          header: "DAY FOUR",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Bonfire & S\u2019mores" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-1.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-5.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/activities/food-and-dining.webp",
            "/images/activities/outdoor-movie-nights.webp",
            "/images/activities/animal-encounter.webp",
          ],
        },
        {
          num: "5",
          header: "CHECKOUT DAY",
          checkoutNote:
            "Checkout is at 11:00 AM. Guests are welcome to remain on property and enjoy activities for the rest of the day.",
          times: ["8:00 \u2013 11:00 AM", "Time Varies", "Rest of Day"],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Optional: Tier One Activity",
            },
            { text: "Optional: All-Inclusive Activities" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-2.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-2.webp",
            "/images/activities/custom-rc-track.webp",
            "/images/activities/go-karts.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/activities/playground.webp",
          ],
        },
      ],
    },
    "7-day": {
      title: "7-DAY FAMILY ITINERARY",
      days: [
        {
          num: "1",
          header: "ARRIVAL DAY",
          times: [
            "3:00 \u2013 4:00 PM",
            "4:00 \u2013 6:00 PM",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Arrival & Check-In | Settle In and Explore" },
            { text: "All Inclusive Activities" },
            { text: "Dinner in Lodge" },
            { text: "Welcome Bonfire & S\u2019mores" },
          ],
          images: [
            "/images/amenities-images/cabin-1.webp",
            "/images/activities/pond-fishing.webp",
            "/images/adventure-food-images/sit-down-dinner-1.webp",
            "/images/all-inclusive-experience/guided-night-rides-1.webp",
            "/images/amenities-images/cabin-2.webp",
            "/images/activities/playground.webp",
          ],
        },
        {
          num: "2",
          header: "DAY TWO",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Outdoor Movie" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-1.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-1.webp",
            "/images/activities/outdoor-movie-nights.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-2.webp",
            "/images/activities/dirt-bike-clinic.webp",
          ],
        },
        {
          num: "3",
          header: "DAY THREE",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Guided Night Ride" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-2.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-2.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-3.webp",
            "/images/activities/archery-course.webp",
          ],
        },
        {
          num: "4",
          header: "DAY FOUR",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Explore Our Open Amenities & Evening Experiences" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-1.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-3.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/activities/food-and-dining.webp",
            "/images/activities/outdoor-movie-nights.webp",
            "/images/activities/animal-encounter.webp",
          ],
        },
        {
          num: "5",
          header: "DAY FIVE",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Guided Night Ride" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-2.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-4.webp",
            "/images/activities/pond-fishing.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-1.webp",
            "/images/activities/geocaching.webp",
          ],
        },
        {
          num: "6",
          header: "DAY SIX",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },

            { text: "Dinner in Lodge" },
            { text: "Guided Night Ride or Outdoor Movie" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-1.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-5.webp",
            "/images/activities/outdoor-movie-nights.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-2.webp",
            "/images/activities/playground.webp",
          ],
        },
        {
          num: "7",
          header: "CHECKOUT DAY",
          checkoutNote:
            "Checkout is at 11:00 AM. Guests are welcome to remain on property and enjoy activities for the rest of the day.",
          times: ["8:00 \u2013 11:00 AM", "Time Varies", "Rest of Day"],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },

            {
              text: "Optional: Tier One Activity",
            },
            { text: "Optional: All-Inclusive Activities" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-2.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-9.webp",
            "/images/activities/custom-rc-track.webp",
            "/images/activities/go-karts.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/activities/animal-encounter.webp",
          ],
        },
      ],
    },
  },
  couples: {
    "3-day": {
      title: "3-DAY COUPLES ITINERARY",
      days: [
        {
          num: "1",
          header: "ARRIVAL DAY",
          times: [
            "3:00 \u2013 4:00 PM",
            "4:00 \u2013 6:00 PM",
            "6:00 \u2013 9:00 PM",
            "8:00 PM \u2013 12:00 AM",
          ],
          descriptions: [
            { text: "Arrival & Check-In | Settle In and Explore" },
            { text: "Wine Tasting" },
            { text: "Dinner at Lodge" },
            { text: "Bonfire & S\u2019mores" },
          ],
          images: [
            "/images/amenities-images/cabin-1.webp",
            "/images/activities/speakeasy.webp",
            "/images/adventure-food-images/sit-down-dinner-1.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/amenities-images/cabin-2.webp",
            "/images/activities/disc-golf.webp",
          ],
        },
        {
          num: "2",
          header: "DAY TWO",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Guided Night Ride or Outdoor Movie" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-1.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-1.webp",
            "/images/activities/outdoor-movie-nights.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-1.webp",
            "/images/activities/dirt-bike-clinic.webp",
          ],
        },
        {
          num: "3",
          header: "CHECKOUT DAY",
          checkoutNote:
            "Checkout is at 11:00 AM. Guests are welcome to remain on property and enjoy activities for the rest of the day.",
          times: [
            "8:00 \u2013 11:00 AM",
            "11:00 AM",
            "Time Varies",
            "Rest of Day",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Cabin Checkout",
            },
            {
              text: "Optional: Tier One Activity",
            },
            { text: "Optional: All-Inclusive Activities" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-2.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-2.webp",
            "/images/activities/archery-course.webp",
            "/images/activities/geocaching.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/activities/hiking.webp",
          ],
        },
      ],
    },
    "5-day": {
      title: "5-DAY COUPLES ITINERARY",
      days: [
        {
          num: "1",
          header: "ARRIVAL DAY",
          times: [
            "3:00 \u2013 5:00 PM",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Arrival & Check-In | Settle In and Explore" },
            { text: "Dinner at Lodge" },
            { text: "Mixology Class" },
            { text: "Bonfire & S\u2019mores" },
          ],
          images: [
            "/images/amenities-images/cabin-1.webp",
            "/images/adventure-food-images/sit-down-dinner-1.webp",
            "/images/activities/speakeasy.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/amenities-images/cabin-2.webp",
            "/images/activities/disc-golf.webp",
          ],
        },
        {
          num: "2",
          header: "DAY TWO",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Guided Night Ride" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-1.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-1.webp",
            "/images/activities/pond-fishing.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-1.webp",
            "/images/activities/dirt-bike-clinic.webp",
          ],
        },
        {
          num: "3",
          header: "DAY THREE",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: " Outdoor Movie" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-2.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-3.webp",
            "/images/activities/pond-fishing.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-2.webp",
            "/images/activities/archery-course.webp",
          ],
        },
        {
          num: "4",
          header: "DAY FOUR",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Bonfire & S\u2019mores" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-1.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-4.webp",
            "/images/activities/dirt-bike-clinic.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-3.webp",
            "/images/activities/geocaching.webp",
          ],
        },
        {
          num: "5",
          header: "CHECKOUT DAY",
          checkoutNote:
            "Checkout is at 11:00 AM. Guests are welcome to remain on property and enjoy activities for the rest of the day.",
          times: ["8:00 \u2013 11:00 AM", "Time Varies", "5:00 \u2013 9:00 PM"],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Optional: Tier One Activity",
            },
            { text: "Optional: All-Inclusive Activities" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-2.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-5.webp",
            "/images/activities/archery-course.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/activities/hiking.webp",
            "/images/activities/disc-golf.webp",
          ],
        },
      ],
    },
    "7-day": {
      title: "7-DAY COUPLES ITINERARY",
      days: [
        {
          num: "1",
          header: "ARRIVAL DAY",
          times: [
            "3:00 \u2013 4:00 PM",
            "4:00 \u2013 6:00 PM",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Arrival & Check-In | Settle In and Explore" },
            { text: "Mixology Class or Overflow" },
            { text: "Dinner in Lodge" },
            { text: "Bonfire & S\u2019mores" },
          ],
          images: [
            "/images/amenities-images/cabin-1.webp",
            "/images/adventure-food-images/sit-down-dinner-1.webp",
            "/images/activities/speakeasy.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/amenities-images/cabin-2.webp",
            "/images/activities/disc-golf.webp",
          ],
        },
        {
          num: "2",
          header: "DAY TWO",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Guided Night Ride" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-1.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-1.webp",
            "/images/activities/pond-fishing.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-1.webp",
            "/images/activities/dirt-bike-clinic.webp",
          ],
        },
        {
          num: "3",
          header: "DAY THREE",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Explore Our Open Amenities & Evening Experiences" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-2.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-2.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-2.webp",
            "/images/activities/archery-course.webp",
          ],
        },
        {
          num: "4",
          header: "DAY FOUR",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Outdoor Movie" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-1.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-3.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-3.webp",
            "/images/activities/geocaching.webp",
          ],
        },
        {
          num: "5",
          header: "DAY FIVE",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Guided Night Ride" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-2.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-4.webp",
            "/images/activities/pond-fishing.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-1.webp",
            "/images/activities/dirt-bike-clinic.webp",
          ],
        },
        {
          num: "6",
          header: "DAY SIX",
          times: [
            "8:00 \u2013 11:00 AM",
            "Time Varies",
            "5:00 \u2013 9:00 PM",
            "8:00 \u2013 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Tier One Activity",
            },
            { text: "Dinner in Lodge" },
            { text: "Explore Our Open Amenities & Evening Experiences" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-1.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-5.webp",
            "/images/activities/outdoor-movie-nights.webp",
            "/images/activities/food-and-dining.webp",
            "/images/all-inclusive-experience/guided-night-rides-2.webp",
            "/images/activities/disc-golf.webp",
          ],
        },
        {
          num: "7",
          header: "CHECKOUT DAY",
          checkoutNote:
            "Checkout is at 11:00 AM. Guests are welcome to remain on property and enjoy activities for the rest of the day.",
          times: ["8:00 \u2013 11:00 AM", "Time Varies", "Rest of Day"],
          descriptions: [
            { text: "Breakfast & Grab Lunch" },
            {
              text: "Optional: Tier One Activity",
            },
            { text: "Optional: All-Inclusive Activities" },
          ],
          images: [
            "/images/adventure-food-images/continental-breakfast-2.webp",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-8.webp",
            "/images/activities/archery-course.webp",
            "/images/activities/bonfire-and-smore.webp",
            "/images/activities/hiking.webp",
            "/images/activities/speakeasy.webp",
          ],
        },
      ],
    },
  },
};
