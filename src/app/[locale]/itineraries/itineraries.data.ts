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
            "/images/amenities-images/cabin-1.jpg",
            "/images/adventure-food-images/sit-down-dinner-1.jpg",
            "/images/activities/bonfire-and-smore.png",
            "/images/amenities-images/cabin-2.jpg",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-1.png",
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
            "/images/adventure-food-images/continental-breakfast-1.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-1.jpg",
            "/images/activities/pond-fishing.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-2.png",
            "/images/activities/dirt-bike-clinic.png",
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
            "/images/adventure-food-images/continental-breakfast-2.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-2.jpg",
            "/images/activities/archery-course.png",
            "/images/activities/go-karts.png",
            "/images/activities/bonfire-and-smore.png",
            "/images/activities/geocaching.png",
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
            "/images/amenities-images/cabin-1.jpg",
            "/images/activities/archery-course.png",
            "/images/adventure-food-images/sit-down-dinner-1.jpg",
            "/images/activities/bonfire-and-smore.png",
            "/images/amenities-images/cabin-2.jpg",
            "/images/activities/disc-golf.png",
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
            "/images/adventure-food-images/continental-breakfast-1.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-1.jpg",
            "/images/activities/dirt-bike-clinic.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-1.png",
            "/images/activities/bonfire-and-smore.png",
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
            "/images/adventure-food-images/continental-breakfast-2.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-3.jpg",
            "/images/activities/pond-fishing.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-2.png",
            "/images/activities/archery-course.png",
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
            "/images/adventure-food-images/continental-breakfast-1.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-4.jpg",
            "/images/activities/dirt-bike-clinic.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-3.png",
            "/images/activities/geocaching.png",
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
            "/images/adventure-food-images/continental-breakfast-2.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-5.jpg",
            "/images/activities/archery-course.png",
            "/images/activities/go-karts.png",
            "/images/activities/bonfire-and-smore.png",
            "/images/activities/bushcraft.png",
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
            "/images/amenities-images/cabin-1.jpg",
            "/images/activities/speakeasy.png",
            "/images/adventure-food-images/sit-down-dinner-1.jpg",
            "/images/all-inclusive-experience/guided-night-rides-1.png",
            "/images/amenities-images/cabin-2.jpg",
            "/images/activities/food-and-dining.png",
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
            "/images/adventure-food-images/continental-breakfast-1.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-1.jpg",
            "/images/activities/pond-fishing.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-2.png",
            "/images/activities/dirt-bike-clinic.png",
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
            "/images/adventure-food-images/continental-breakfast-2.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-2.jpg",
            "/images/activities/archery-course.png",
            "/images/activities/food-and-dining.png",
            "/images/activities/bonfire-and-smore.png",
            "/images/all-inclusive-experience/guided-night-rides-3.png",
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
            "/images/adventure-food-images/continental-breakfast-1.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-3.jpg",
            "/images/activities/dirt-bike-clinic.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-1.png",
            "/images/activities/geocaching.png",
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
            "/images/adventure-food-images/continental-breakfast-2.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-4.jpg",
            "/images/activities/pond-fishing.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-2.png",
            "/images/activities/archery-course.png",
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
            "/images/adventure-food-images/continental-breakfast-1.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-5.jpg",
            "/images/activities/outdoor-movie-nights.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-3.png",
            "/images/activities/bushcraft.png",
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
            "/images/adventure-food-images/continental-breakfast-2.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-8.png",
            "/images/activities/archery-course.png",
            "/images/activities/go-karts.png",
            "/images/activities/bonfire-and-smore.png",
            "/images/activities/hiking.png",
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
            "/images/amenities-images/cabin-1.jpg",
            "/images/activities/pond-fishing.png",
            "/images/adventure-food-images/sit-down-dinner-1.jpg",
            "/images/activities/bonfire-and-smore.png",
            "/images/amenities-images/cabin-2.jpg",
            "/images/activities/playground.png",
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
            "/images/adventure-food-images/continental-breakfast-1.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-1.jpg",
            "/images/activities/outdoor-movie-nights.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-1.png",
            "/images/activities/dirt-bike-clinic.png",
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
            "/images/adventure-food-images/continental-breakfast-2.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-2.jpg",
            "/images/activities/custom-rc-track.png",
            "/images/activities/go-karts.png",
            "/images/activities/bonfire-and-smore.png",
            "/images/activities/animal-encounter.png",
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
            "/images/amenities-images/cabin-1.jpg",
            "/images/activities/pond-fishing.png",
            "/images/adventure-food-images/sit-down-dinner-3.jpg",
            "/images/activities/bonfire-and-smore.png",
            "/images/amenities-images/cabin-2.jpg",
            "/images/activities/playground.png",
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
            "/images/adventure-food-images/continental-breakfast-1.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-3.jpg",
            "/images/activities/outdoor-movie-nights.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-1.png",
            "/images/activities/dirt-bike-clinic.png",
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
            "/images/adventure-food-images/continental-breakfast-2.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-4.jpg",
            "/images/activities/pond-fishing.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-2.png",
            "/images/activities/archery-course.png",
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
            "/images/adventure-food-images/continental-breakfast-1.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-5.jpg",
            "/images/activities/bonfire-and-smore.png",
            "/images/activities/food-and-dining.png",
            "/images/activities/outdoor-movie-nights.png",
            "/images/activities/animal-encounter.png",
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
            "/images/adventure-food-images/continental-breakfast-2.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-2.jpg",
            "/images/activities/custom-rc-track.png",
            "/images/activities/go-karts.png",
            "/images/activities/bonfire-and-smore.png",
            "/images/activities/playground.png",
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
            "/images/amenities-images/cabin-1.jpg",
            "/images/activities/pond-fishing.png",
            "/images/adventure-food-images/sit-down-dinner-1.jpg",
            "/images/all-inclusive-experience/guided-night-rides-1.png",
            "/images/amenities-images/cabin-2.jpg",
            "/images/activities/playground.png",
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
            "/images/adventure-food-images/continental-breakfast-1.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-1.jpg",
            "/images/activities/outdoor-movie-nights.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-2.png",
            "/images/activities/dirt-bike-clinic.png",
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
            "/images/adventure-food-images/continental-breakfast-2.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-2.jpg",
            "/images/activities/bonfire-and-smore.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-3.png",
            "/images/activities/archery-course.png",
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
            "/images/adventure-food-images/continental-breakfast-1.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-3.jpg",
            "/images/activities/bonfire-and-smore.png",
            "/images/activities/food-and-dining.png",
            "/images/activities/outdoor-movie-nights.png",
            "/images/activities/animal-encounter.png",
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
            "/images/adventure-food-images/continental-breakfast-2.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-4.jpg",
            "/images/activities/pond-fishing.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-1.png",
            "/images/activities/geocaching.png",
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
            "/images/adventure-food-images/continental-breakfast-1.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-5.jpg",
            "/images/activities/outdoor-movie-nights.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-2.png",
            "/images/activities/playground.png",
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
            "/images/adventure-food-images/continental-breakfast-2.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-9.png",
            "/images/activities/custom-rc-track.png",
            "/images/activities/go-karts.png",
            "/images/activities/bonfire-and-smore.png",
            "/images/activities/animal-encounter.png",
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
            "/images/amenities-images/cabin-1.jpg",
            "/images/activities/speakeasy.png",
            "/images/adventure-food-images/sit-down-dinner-1.jpg",
            "/images/activities/bonfire-and-smore.png",
            "/images/amenities-images/cabin-2.jpg",
            "/images/activities/disc-golf.png",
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
            "/images/adventure-food-images/continental-breakfast-1.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-1.jpg",
            "/images/activities/outdoor-movie-nights.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-1.png",
            "/images/activities/dirt-bike-clinic.png",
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
            "/images/adventure-food-images/continental-breakfast-2.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-2.jpg",
            "/images/activities/archery-course.png",
            "/images/activities/geocaching.png",
            "/images/activities/bonfire-and-smore.png",
            "/images/activities/hiking.png",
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
            "/images/amenities-images/cabin-1.jpg",
            "/images/adventure-food-images/sit-down-dinner-1.jpg",
            "/images/activities/speakeasy.png",
            "/images/activities/bonfire-and-smore.png",
            "/images/amenities-images/cabin-2.jpg",
            "/images/activities/disc-golf.png",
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
            "/images/adventure-food-images/continental-breakfast-1.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-1.jpg",
            "/images/activities/pond-fishing.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-1.png",
            "/images/activities/dirt-bike-clinic.png",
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
            "/images/adventure-food-images/continental-breakfast-2.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-3.jpg",
            "/images/activities/pond-fishing.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-2.png",
            "/images/activities/archery-course.png",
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
            "/images/adventure-food-images/continental-breakfast-1.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-4.jpg",
            "/images/activities/dirt-bike-clinic.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-3.png",
            "/images/activities/geocaching.png",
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
            "/images/adventure-food-images/continental-breakfast-2.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-5.jpg",
            "/images/activities/archery-course.png",
            "/images/activities/bonfire-and-smore.png",
            "/images/activities/hiking.png",
            "/images/activities/disc-golf.png",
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
            "/images/amenities-images/cabin-1.jpg",
            "/images/adventure-food-images/sit-down-dinner-1.jpg",
            "/images/activities/speakeasy.png",
            "/images/activities/bonfire-and-smore.png",
            "/images/amenities-images/cabin-2.jpg",
            "/images/activities/disc-golf.png",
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
            "/images/adventure-food-images/continental-breakfast-1.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-1.jpg",
            "/images/activities/pond-fishing.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-1.png",
            "/images/activities/dirt-bike-clinic.png",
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
            "/images/adventure-food-images/continental-breakfast-2.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-2.jpg",
            "/images/activities/bonfire-and-smore.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-2.png",
            "/images/activities/archery-course.png",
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
            "/images/adventure-food-images/continental-breakfast-1.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-3.jpg",
            "/images/activities/bonfire-and-smore.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-3.png",
            "/images/activities/geocaching.png",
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
            "/images/adventure-food-images/continental-breakfast-2.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-4.jpg",
            "/images/activities/pond-fishing.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-1.png",
            "/images/activities/dirt-bike-clinic.png",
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
            "/images/adventure-food-images/continental-breakfast-1.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-5.jpg",
            "/images/activities/outdoor-movie-nights.png",
            "/images/activities/food-and-dining.png",
            "/images/all-inclusive-experience/guided-night-rides-2.png",
            "/images/activities/disc-golf.png",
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
            "/images/adventure-food-images/continental-breakfast-2.jpg",
            "/images/all-inclusive-experience/racing-clinic/racing-clinic-8.png",
            "/images/activities/archery-course.png",
            "/images/activities/bonfire-and-smore.png",
            "/images/activities/hiking.png",
            "/images/activities/speakeasy.png",
          ],
        },
      ],
    },
  },
};
