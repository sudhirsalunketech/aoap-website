export type CategoryType = "thrill-seekers" | "family" | "couples";
export type DurationType = "3-day" | "5-day" | "7-day";

export interface ItineraryDescription {
  text: string;
  list?: string[];
}

export interface ItineraryDay {
  num: string; // e.g. "Day 1"
  header: string; // e.g. "Arrival & Kickoff"
  times: string[]; // e.g. ["8:00-10:00 AM", "11:00 AM - 2:00 PM"]
  descriptions: ItineraryDescription[];
}

export interface Itinerary {
  title: string; // e.g. "3-Day Thrill Seekers Retreat"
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
          header: "ARRIVAL",
          times: [
            "8:00–10:00 AM",
            "11:00 AM – 2:00 PM",
            "2:00 – 4:00 PM",
            "6:00 – 9:00 PM",
            "7:00 – 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast & grab-and-go lunch" },
            {
              text: "Choose 2, unless Racing Clinic, Shooting Range, or Dirtbike clinic (fill the entire block):",
              list: [
                "Racing Clinic",
                "Shooting range",
                "Dirt bike Clinic",
                "Archery",
                "Axe Throwing",
                "Geocaching",
                "Nature hike",
                "Bushcraft",
                "Mountain biking",
              ],
            },
            { text: "Enjoy Park Amenities" },
            { text: "Dinner" },
            {
              text: "Night Adventure Options:",
              list: [
                "Bow Fishing Night Adventure",
                "Gigging",
                "Guided night ride",
                "Bonfire",
              ],
            },
          ],
        },
        {
          num: "2",
          header: "OFF-SITE ADVENTURES",
          times: [
            "8:00–10:00 AM",
            "All Day",
            "6:00 – 9:00 PM",
            "7:00 – 10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast- grab and go lunch" },
            {
              text: "Choose One:",
              list: [
                "Lake Excursion (paddle boarding, kayaking, or parasailing — guests rotate between them)",
                "Fishing charter",
                "Waterskiing and wakeboarding",
                "Yacht Excursion",
                "Equestrian Activities",
                "Disney Excursion",
              ],
            },
            { text: "Dinner" },
            {
              text: "Night Options (Choose one):",
              list: ["Gigging", "Bow fishing", "Guided night ride", "Bonfire"],
            },
          ],
        },
        {
          num: "3",
          header: "DEPARTURE",
          times: ["8:00–10:00 AM", "10:00 AM-11:00 AM", "11:00 AM – 2:00 PM"],
          descriptions: [
            { text: "Breakfast- grab and go lunch" },
            { text: "Cabin Checkout" },
            {
              text: "Choose 2, unless Racing Clinic, Shooting Range, or Dirtbike Clinic (fill entire block):",
              list: [
                "Racing Clinic",
                "Shooting Range",
                "Dirt bike Clinic",
                "Archery",
                "Axe Throwing",
                "Geocaching",
                "Nature hike",
                "Bushcraft",
                "Mountain biking",
              ],
            },
            { text: "Departure" },
          ],
        },
      ],
    },
    "5-day": {
      title: "5-DAY THRILL SEEKERS RETREAT",
      days: [
        {
          num: "1",
          header: "ARRIVAL",
          times: [
            "8:00am-10:00am",
            "11:00AM-2:00PM",
            "2:00pm-4:00pm",
            "6:00pm-9:00pm",
            "7:00pm-10:00pm",
          ],
          descriptions: [
            { text: "Breakfast in the lodge (Grab lunch on your way out)" },
            {
              text: "Choose two, unless Racing Clinic, Shooting Range, or Dirt Bike Clinic:",
              list: [
                "Racing Clinic",
                "Shooting range",
                "Dirt Bike Clinic",
                "Archery",
                "Axe Throwing",
                "Geocaching",
                "Nature Hike",
                "Bush Craft",
                "Mountain Biking",
              ],
            },
            { text: "Enjoy park amenities" },
            { text: "Dinner" },
            {
              text: "Choose one:",
              list: ["Guided night ride", "Gigging", "Bow fishing", "Bonfire"],
            },
          ],
        },
        {
          num: "2",
          header: "WATER & EXCURSIONS",
          times: [
            "8:00am-10:00am",
            "All Day",
            "2:00pm-4:00pm",
            "6:00pm-9:00pm",
            "7:00pm-10:00pm",
            "7:00AM–10:00PM",
          ],
          descriptions: [
            { text: "Breakfast in the lodge (Grab lunch on your way out)" },
            {
              text: "Choose one:",
              list: [
                "Fishing Charter",
                "Lake Excursion (Paddleboarding, Kayaking, parasailing)",
                "Waterskiing and Wakeboarding",
                "Yacht excursion",
                "Equestrian activities",
                "Disney Excursion",
              ],
            },
            { text: "Enjoy park amenities" },
            { text: "Dinner" },
            {
              text: "Choose one:",
              list: ["Guided night ride", "Gigging", "Bow fishing", "Bonfire"],
            },
            { text: "Guided Night Ride" },
          ],
        },
        {
          num: "3",
          header: "SKILLS CHALLENGE",
          times: [
            "8:00am-10:00am",
            "11:00AM–2:00PM",
            "3:00pm-5:00pm",
            "6:00pm-9:00pm",
            "7:00pm-10:00pm",
          ],
          descriptions: [
            { text: "Breakfast in the lodge (Grab lunch on your way out)" },
            {
              text: "Choose two, unless Racing Clinic, Shooting Range, or Dirtbike Clinic (fill entire block):",
              list: [
                "Racing Clinic",
                "Shooting Range",
                "Dirtbike Clinic",
                "Archery",
                "Axe Throwing",
                "Geocaching",
                "Nature hike",
                "Bush craft",
                "Mountain Biking",
              ],
            },
            { text: "Enjoy park amenities" },
            { text: "Dinner" },
            {
              text: "Choose one:",
              list: ["Guided night ride", "Gigging", "Bow fishing", "Bonfire"],
            },
          ],
        },
        {
          num: "4",
          header: "OFF-SITE ADVENTURE",
          times: [
            "8:00am-10:00am",
            "All Day",
            "6:00pm-9:00pm",
            "7:00pm-10:00pm",
          ],
          descriptions: [
            {
              text: "Breakfast in the main lodge (Grab lunch on your way out)",
            },
            {
              text: "Choose one:",
              list: [
                "Fishing Charter",
                "Lake excursion (paddleboarding, Kayaking, parasailing)",
                "Yacht Excursion",
                "Equestrian Activities",
                "Disney Excursion",
              ],
            },
            { text: "Dinner" },
            {
              text: "Choose one:",
              list: ["Guided night ride", "Gigging", "Bow fishing", "Bonfire"],
            },
          ],
        },
        {
          num: "5",
          header: "DEPARTURE",
          times: ["8:00am-10:00am", "11:00am-2:00pm"],
          descriptions: [
            { text: "Breakfast (Grab lunch on way out)" },
            {
              text: "Choose two, unless Racing Clinic, Shooting Range, or Dirtbike Clinic:",
              list: [
                "Racing Clinic",
                "Shooting Range",
                "Dirtbike Clinic",
                "Archery",
                "Axe Throwing",
                "Geocaching",
                "Nature Hike",
                "Bush Craft",
                "Mountain Biking",
              ],
            },
            { text: "Departure" },
          ],
        },
      ],
    },
    "7-day": {
      title: "7-DAY THRILL SEEKERS RETREAT",
      days: [
        {
          num: "1",
          header: "ARRIVAL",
          times: [
            "8:00am-10:00am",
            "11:00am-2:00pm",
            "2:00Pm-5:00AM",
            "6:00pm-9:00pm",
            "7:AM–10:00PM",
          ],
          descriptions: [
            { text: "Breakfast (grab your lunch on the way out)" },
            {
              text: "Choose 2, unless Racing Clinic, Shooting Range, or Dirtbike Clinic:",
              list: [
                "Racing Clinic",
                "Shooting Range",
                "Dirtbike Clinic",
                "Archery",
                "Axe Throwing",
                "Geocaching",
                "Nature Hike",
                "Bush Craft",
                "Mountain Biking",
              ],
            },
            { text: "Enjoy park amenities" },
            { text: "Dinner in the lodge" },
            {
              text: "Night block:",
              list: ["Bonfire", "Guided night ride", "Gigging", "Bow fishing"],
            },
          ],
        },
        {
          num: "2",
          header: "OFF-SITE ADVENTURES",
          times: ["8:00am-10:00am", "All Day", "6:00pm-9:00pm", "7–10"],
          descriptions: [
            { text: "Breakfast (grab your lunch on the way out)" },
            {
              text: "Choose one:",
              list: [
                "Fishing Charter",
                "Lake excursion(paddleboarding, kayaking, parasailing)",
                "Waterskiing and wake boarding",
                "Yacht excursions",
                "Equestrian activities",
                "Disney excursion",
              ],
            },
            { text: "Dinner in the lodge" },
            {
              text: "Night block:",
              list: ["Guided Night Ride", "Bonfire", "Gigging", "Bow fishing"],
            },
          ],
        },
        {
          num: "3",
          header: "SKILLS CHALLENGE",
          times: [
            "8:00am-10:00am",
            "11:00am-2:00pm",
            "2:00AM-5:00PM",
            "6:00pm-9:00pm",
            "7:00AM–10:00PM",
          ],
          descriptions: [
            { text: "Breakfast (grab lunch on your way out)" },
            {
              text: "Choose 2, unless racing clinic, shooting range, Dirtbike Clinic:",
              list: [
                "Racing Clinic",
                "Shooting range",
                "Dirt bike clinic",
                "Archery",
                "axe throwing",
                "Geocaching",
                "Nature hike",
                "Bush craft",
                "Mountain biking",
              ],
            },
            { text: "Enjoy park amenities" },
            { text: "Dinner in the lodge" },
            {
              text: "Night block:",
              list: ["Bow Fishing", "Guided night ride", "Gigging", "Bonfire"],
            },
          ],
        },
        {
          num: "4",
          header: "ON THE TRAILS",
          times: [
            "8:00am-10:00am",
            "All Day",
            "6:00pm-9:00pm",
            "7:00pm-10:00pm",
          ],
          descriptions: [
            { text: "Breakfast (grab your lunch on the way out)" },
            {
              text: "Choose one:",
              list: [
                "Fishing charter",
                "Lake excursion ( paddleboarding, kayaking, parasailing)",
                "Waterskiing and wakeboarding",
                "Equestrian activities",
                "Disney excursion",
                "Yacht excursion",
              ],
            },
            { text: "Dinner" },
            {
              text: "Night block:",
              list: ["Gigging", "Bow fishing", "Bonfire", "Guided night ride"],
            },
          ],
        },
        {
          num: "5",
          header: "ADVANCED CLINICS",
          times: [
            "8:00am-10:00am",
            "11:00am-2:00pm",
            "2:00AM-5:00PM",
            "6:00pm-9:00pm",
            "7:00pm-10:00pm",
          ],
          descriptions: [
            { text: "Breakfast (grab your lunch on the way out)" },
            {
              text: "Choose two, unless racing clinic, shooting range, or Dirtbike clinic:",
              list: [
                "Racing clinic",
                "Shooting range",
                "Dirt bike clinic",
                "Archery",
                "Axe throwing",
                "Geocaching",
                "Nature hike",
                "Bush craft",
                "Mountain biking",
              ],
            },
            { text: "Enjoy park amenities" },
            { text: "Dinner in the lodge" },
            {
              text: "Night block:",
              list: ["Gigging", "Bow fishing", "Guided night ride", "Bonfire"],
            },
          ],
        },
        {
          num: "6",
          header: "GRAND EXCURSIONS",
          times: [
            "8:00am-10:00am",
            "All Day",
            "6:00pm-9:00pm",
            "7:00pm-10:00pm",
          ],
          descriptions: [
            { text: "Breakfast (grab lunch on your way out)" },
            {
              text: "Choose one:",
              list: [
                "Fishing charter",
                "Lake excursion (paddleboarding, Kayaking, parasailing)",
                "Waterskiing and wakeboarding",
                "Yacht excursion",
                "Equestrian activities",
                "Disney excursion",
              ],
            },
            { text: "Dinner in the lodge" },
            {
              text: "Night block:",
              list: ["Gigging", "Bow fishing", "Bonfire", "Guided night ride"],
            },
          ],
        },
        {
          num: "7",
          header: "DEPARTURE",
          times: ["8:00am-10:00am", "11:00am-2:00pm"],
          descriptions: [
            { text: "Breakfast (grab lunch on your way out)" },
            {
              text: "Choose two:",
              list: [
                "Archery",
                "Axe throwing",
                "Nature hike",
                "Bushcraft",
                "Geocaching",
                "Mountain biking",
              ],
            },
            { text: "Departure" },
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
            "3:00 PM",
            "3:30",
            "4:00 PM",
            "6:00AM–9:00PM PM",
            "7:00AM–10:00 PM",
          ],
          descriptions: [
            { text: "Cabin Assigned: Trackside A2" },
            { text: "Arrival & Cabin Check-In" },
            { text: "Settle into Cabin" },
            { text: "Pond fishing" },
            { text: "Dinner" },
            { text: "Outdoor Movie" },
          ],
        },
        {
          num: "2",
          header: "TWO-CHOICE ACTIVITY DAY",
          times: [
            "8:00AM–10AM",
            "10:30 AM",
            "11:00AM–2:00PM PM",
            "3:00AM–5:00PM PM",
            "6:00AM–9:00PM PM",
            "7:00AM–1:00PM0 PM",
          ],
          descriptions: [
            { text: "Breakfast + Grab Lunch (Pre packaged lunch)" },
            { text: "Kids Club Dropoff (Kids Club has Structure Itinerary)" },
            { text: "Racing Clinic" },
            {
              text: "Afternoon Block:",
              list: ["Pasta Making", "Board Games upstairs lodge"],
            },
            { text: "Dinner" },
            { text: "Bonfire & S’mores" },
          ],
        },
        {
          num: "3",
          header: "DEPARTURE",
          times: ["8AM–11 AM", "11-2pm"],
          descriptions: [
            { text: "Breakfast" },
            { text: "Morning Activities:", list: ["RC Cars", "Go Karts"] },
            { text: "Check-Out" },
          ],
        },
      ],
    },
    "5-day": {
      title: "5-DAY FAMILY ITINERARY",
      days: [
        {
          num: "1",
          header: "ARRIVAL + RELAX",
          times: ["3 PM", "3:30", "4 PM", "6PM –9 PM", "7PM –10 PM"],
          descriptions: [
            { text: "Cabin Assigned: Family Cabin" },
            { text: "Check-In" },
            { text: "Settle into Cabin" },
            { text: "Pond fishing" },
            { text: "Dinner" },
            { text: "Fire Pit and Smore’s" },
          ],
        },
        {
          num: "2",
          header: "HIGH ADVENTURE DAY",
          times: [
            "8–11 AM",
            "10:30 AM",
            "11–2 PM",
            "3–5 PM",
            "6–9 PM",
            "7–10 PM",
          ],
          descriptions: [
            { text: "Breakfast" },
            { text: "Kids Club" },
            {
              text: "Midday Block – Choose TWO or One if Racing Clinic:",
              list: ["Racing Clinic (ONE activity only if chosen)"],
            },
            {
              text: "Afternoon Block – Choose TWO:",
              list: ["Archery", "Wood Burning Class"],
            },
            { text: "Dinner" },
            { text: "Outdoor Movie" },
          ],
        },
        {
          num: "3",
          header: "OFF-SITE EXCURSION",
          times: ["Early AM", "6–9 PM", "7–10 PM"],
          descriptions: [
            {
              text: "Excursion Day – Choose ONE:",
              list: [
                "Yacht Excursion",
                "Fishing Charter",
                "Equestrian activities",
              ],
            },
            { text: "Dinner" },
            { text: "Outdoor Movie" },
          ],
        },
        {
          num: "4",
          header: "SKILLS + RELAXATION DAY",
          times: ["11–2 PM", "3–5 PM", "7–10 PM"],
          descriptions: [
            {
              text: "Midday Block – Choose TWO:",
              list: ["Survival Course", "Gardening 101"],
            },
            {
              text: "Afternoon Block – Choose TWO:",
              list: ["Wine Tasting (Adults)", "Archery (Kids)"],
            },
            { text: "Bonfire & S’mores" },
          ],
        },
        {
          num: "5",
          header: "DEPARTURE DAY",
          times: ["8–11 AM", "11 am- 2pm"],
          descriptions: [
            { text: "Breakfast" },
            { text: "Activities:", list: ["RC Cars", "Go Karts"] },
            { text: "Check-Out" },
          ],
        },
      ],
    },
    "7-day": {
      title: "7-DAY FAMILY ITINERARY",
      days: [
        {
          num: "1",
          header: "ARRIVAL",
          times: ["3 PM", "4 PM", "6–9 PM", "7–10 PM"],
          descriptions: [
            { text: "Cabin Assigned: Trackside" },
            { text: "Check-In" },
            { text: "Go Karts" },
            { text: "Dinner" },
            { text: "Fire Pit" },
          ],
        },
        {
          num: "2",
          header: "NATURE & SKILLS DAY",
          times: ["11–2 PM", "3–5 PM", "7–10 PM"],
          descriptions: [
            {
              text: "Midday Block – Choose TWO:",
              list: ["Gardening 101", "Geocaching"],
            },
            {
              text: "Afternoon Block – Choose TWO:",
              list: ["Mountain Biking", "Petting zoo"],
            },
            { text: "Outdoor Movie" },
          ],
        },
        {
          num: "3",
          header: "FULL-DAY EXCURSION",
          times: ["Early AM", "7-10pm"],
          descriptions: [
            {
              text: "Disney Full-Day Trip (Depart early AM, return early evening)",
            },
            { text: "Fire Pit and Smore’s" },
          ],
        },
        {
          num: "4",
          header: "ADVENTURE DAY",
          times: ["11–2 PM", "3–5 PM", "7–10 PM"],
          descriptions: [
            { text: "Racing Clinic" },
            {
              text: "Afternoon Block – Choose TWO:",
              list: ["Pasta Making", "Sip & Paint"],
            },
            { text: "Guided Night Ride" },
          ],
        },
        {
          num: "5",
          header: "CREATIVE DAY",
          times: ["11–2 PM", "3–5 PM", "7–10 PM"],
          descriptions: [
            {
              text: "Midday Block – Choose TWO:",
              list: ["Wood Burning Class", "Archery"],
            },
            {
              text: "Afternoon Block – Choose TWO:",
              list: ["Mixology Class (Adults)", "RC Cars (Kids)"],
            },
            { text: "Fire Pit and Smore’s" },
          ],
        },
        {
          num: "6",
          header: "Full Day Excursions/ Racing Clinics",
          times: [
            "8:00–11:00 AM",
            "11:00 AM–4:15 PM",
            "12:00 PM- 5:15 PM",
            "10:00 AM–4:00 PM",
            "11am-2pm",
            "3:00–5:00 PM",
            "5:00–9:00 PM",
            "8:00-10:00",
            "8:00 PM–12:00 AM",
            "8:00 PM-10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast + Grab-and-Go Lunch" },
            {
              text: "RACING CLINIC / Dirt Bike Clinic (Capacity: 10) First Wave",
            },
            { text: "Racing / Dirt Bike Clinic Second Wave (Capacity: 10)" },
            {
              text: "Excursion Options:",
              list: [
                "Yacht Excursion",
                "Equestrian Activities",
                "Fishing Charter",
                "Disney Excursion",
                "Swimming, cruising, sightseeing",
              ],
            },
            {
              text: "Alternative daytime adventures:",
              list: ["Ax Throwing", "Hiking", "Petting zoo", "Bush Craft"],
            },
            { text: "Mixology Class" },
            {
              text: "Small Activity Alternatives:",
              list: [
                "Paint and Sip",
                "Family Photo Session",
                "Mountain Biking",
                "Archery",
              ],
            },
            { text: "Dinner" },
            { text: "Bonefire and Smore’s" },
            {
              text: "Featured Night Activity: Bowfishing Charter (Capacity: 4)",
            },
            { text: "Guided Night Ride" },
          ],
        },
        {
          num: "7",
          header: "DEPARTURE DAY",
          times: ["8:00–11:00 AM", "11:00 AM–4:15 PM"],
          descriptions: [
            { text: "Breakfast + Grab-and-Go Lunch" },
            {
              text: "RACING CLINIC / Dirt Bike Clinic (Capacity: 10) First Wave",
            },
            { text: "Departure" },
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
          header: "Arrival Day",
          times: [
            "11:00 AM–2:00 PM",
            "2:00–3:00 PM",
            "3:00–5:00 PM",
            "6:00–9:00 PM",
            "7:00–10:00 PM",
          ],
          descriptions: [
            {
              text: "Choose 2:",
              list: [
                "Couples Massage",
                "Disc golf",
                "Geocaching",
                "Homesteading class",
                "Hat customization",
              ],
            },
            { text: "Relaxation Time / Cabin Amenities" },
            { text: "Wine Tasting Class (if full alternatives— pasta making)" },
            { text: "Dinner at Main Lodge" },
            { text: "guided night ride + s’mores" },
          ],
        },
        {
          num: "2",
          header: "Activity Day",
          times: [
            "6:00–7:30 AM",
            "8:00–10:00 AM",
            "11:00am-4:15pm",
            "12:00pm-5:15pm",
            "3:00-5:00 PM",
            "6:00–9:00 PM",
            "7:00–10:00 PM",
          ],
          descriptions: [
            { text: "Couples Yoga" },
            { text: "Breakfast" },
            { text: "racing clinic/Dirtbike clinic 1st wave" },
            { text: "racing clinic/ Dirtbike clinic 2nd wave" },
            {
              text: "Full Day Activity (Choose One):",
              list: [
                "Yacht Excursion",
                "Equestrian Activities",
                "Fishing Charter",
                "Disney Excursion",
                "Racing Clinic/ Dirtbike clinic",
                "Axe Throwing",
                "Hiking",
                "Petting zoo",
                "Bush craft",
              ],
            },
            {
              text: "mixology (if full: paint and sip, Family photo session, Mountain biking, Archery)",
            },
            { text: "Dinner" },
            { text: "Fire Pit & Gourmet S’mores Experience" },
          ],
        },
        {
          num: "3",
          header: "Departure Day",
          times: ["6:00–7:30 AM", "8:00–10:00 AM", "11:00 AM-2:00 PM"],
          descriptions: [
            { text: "Sunrise Yoga" },
            { text: "Breakfast" },
            {
              text: "Choose 2:",
              list: [
                "Archery",
                "Survival skills",
                "Mountain biking",
                "Nature hike",
                "Wood burning",
              ],
            },
            { text: "Pick up To-Go Lunch before departure" },
            { text: "Check-Out" },
          ],
        },
      ],
    },
    "5-day": {
      title: "5-DAY COUPLES ITINERARY",
      days: [
        {
          num: "1",
          header: "Day 1",
          times: [
            "8:00–10:00 Am",
            "11-4:15",
            "12-5:15",
            "11:00 AM–2:00 PM",
            "3:00–5:00 PM",
            "6:00–9:00 PM",
            "7:00–10:00 PM",
          ],
          descriptions: [
            { text: "Breakfast" },
            { text: "racing clinic/ Dirtbike Clinic first wave" },
            { text: "Racing clinic/ Dirtbike clinic second wave" },
            {
              text: "choose 2:",
              list: [
                "Hat customization",
                "Geocaching",
                "Disc golf",
                "Couples massage",
              ],
            },
            {
              text: "wine tasting (if full alternatives: Archery, Mountain biking, Wood burning, Pasta making)",
            },
            { text: "Dinner" },
            { text: "guided night ride/ bonfire + s’mores or gigging" },
          ],
        },
        {
          num: "2",
          header: "Day 2",
          times: [
            "6:00–7:30 AM",
            "8:00–10:00 AM",
            "11-4:15",
            "12-5:15",
            "6:00–9:00 PM",
            "7:00–10:00 PM",
          ],
          descriptions: [
            { text: "Couples Yoga" },
            { text: "Breakfast" },
            { text: "racing clinic/Dirtbike clinic wave 1" },
            { text: "racing clinic/ Dirtbike clinic wave 2" },
            {
              text: "Full Day Activity (Pick One):",
              list: [
                "Equestrian activities",
                "Disney excursion",
                "Fishing Charter",
                "Yacht Excursion",
                "Racing clinic",
              ],
            },
            { text: "To-Go Lunch Pick-Up" },
            { text: "Dinner" },
            { text: "outdoor movie or guided night ride/ s’mores" },
          ],
        },
        {
          num: "3",
          header: "Day 3",
          times: [
            "6:00–7:30 AM",
            "8:00–10:00 AM",
            "11-4:15",
            "12-4:15",
            "11:00 AM–2:00 PM",
            "3:00–5:00 PM",
            "6:00–9:00 PM",
            "7:00–10:00 PM",
            "8-12",
          ],
          descriptions: [
            { text: "Sunrise Yoga" },
            { text: "Breakfast" },
            { text: "racing clinic/Dirtbike clinic wave 1" },
            { text: "racing clinic/Dirtbike clinic wave 2" },
            {
              text: "Choose 2:",
              list: [
                "Disc Golf Outing",
                "Geocaching",
                "Hat customization class",
                "Survival course",
                "Couples massage",
              ],
            },
            {
              text: "pasta making (if full: Wood burning, Mountain biking, petting zoo, Formal rc race)",
            },
            { text: "Dinner" },
            { text: "Fire Pit Gathering/guided night ride Or Gigging" },
          ],
        },
        {
          num: "4",
          header: "Day 4",
          times: [
            "6:00–7:30 AM",
            "8:00–10:00 AM",
            "6:00–9:00 PM",
            "7:00–10:00 PM",
          ],
          descriptions: [
            { text: "Couples Yoga" },
            { text: "Breakfast" },
            {
              text: "Excursion Day (Pick One):",
              list: [
                "Equestrian activity",
                "Disney excursion",
                "Fishing Charter",
                "Yacht Excursion",
              ],
            },
            { text: "Dinner" },
            { text: "outdoor movie/ guided night ride or bow fishing" },
          ],
        },
        {
          num: "5",
          header: "Day 5",
          times: ["6:00–7:30 AM", "8:00–10:00 AM", "11:00 AM–2:00 PM"],
          descriptions: [
            { text: "Sunrise Yoga" },
            { text: "Breakfast" },
            {
              text: "Choose 2:",
              list: [
                "Ax throwing",
                "Survival skills",
                "Mountain biking",
                "Nature hike",
                "Wood burning",
              ],
            },
            { text: "Grab to-go lunch and departure" },
          ],
        },
      ],
    },
    "7-day": {
      title: "7-DAY COUPLES ITINERARY",
      days: [
        {
          num: "1",
          header: "Day 1",
          times: [
            "11-4:15",
            "12-5:15",
            "11:00 AM–2:00 PM",
            "3:00–5:00 PM",
            "6:00–9:00 PM",
            "7:00–10:00 PM",
          ],
          descriptions: [
            { text: "Racing Clinic/Dirtbike Clinic wave 1" },
            { text: "Racing Clinic/ Dirtbike Clinic wave 2" },
            {
              text: "Choose 2:",
              list: [
                "Hat Customization Experience",
                "Homesteading class",
                "Hiking",
                "Disc golf",
                "Couples massage",
              ],
            },
            { text: "Wine Tasting" },
            { text: "Dinner" },
            { text: "Fire Pit/ guided. Night ride" },
          ],
        },
        {
          num: "2",
          header: "Day 2",
          times: [
            "6:00–7:30 AM",
            "8:00–10:00 AM",
            "11-4:15",
            "12-5:15",
            "6:00–9:00 PM",
            "7:00–10:00 PM",
          ],
          descriptions: [
            { text: "Couples Yoga" },
            { text: "Breakfast" },
            { text: "Racing Clinic/Dirtbike Clinic wave 1" },
            { text: "Racing Clinic/Dirtbike Clinic wave 2" },
            {
              text: "Full Day Activity: Choose 1:",
              list: [
                "Yacht Excursion",
                "Equestrian Activity",
                "Fishing Charter",
                "Disney Excursion",
              ],
            },
            { text: "Dinner" },
            { text: "Outdoor Movie" },
          ],
        },
        {
          num: "3",
          header: "Day 3",
          times: [
            "6:00–7:30 AM",
            "8:00–10:00 AM",
            "11-4:15",
            "12-5:15",
            "11:00 AM–2:00 PM",
            "3:00–5:00 PM",
            "6:00–9:00 PM",
            "7:00–10:00 PM",
          ],
          descriptions: [
            { text: "Sunrise Yoga" },
            { text: "Breakfast" },
            { text: "Racing Clinic/Dirtbike Clinic wave 1" },
            { text: "Racing Clinic/Dirtbike Clinic wave 2" },
            {
              text: "Choose 2:",
              list: [
                "Couples Massage",
                "Disc golf",
                "Geocaching",
                "Survival course",
                "Hiking",
              ],
            },
            { text: "Pasta Making" },
            { text: "Dinner" },
            { text: "Guided Night Ride/bonfire" },
          ],
        },
        {
          num: "4",
          header: "Day 4",
          times: [
            "6:00–7:30 AM",
            "8:00–10:00 AM",
            "11-4:15",
            "12-5:15",
            "6:00–9:00 PM",
            "7:00–10:00 PM",
          ],
          descriptions: [
            { text: "Couples Yoga" },
            { text: "Breakfast" },
            { text: "Racing Clinic/Dirtbike Clinic wave 1" },
            { text: "Racing Clinic/Dirtbike Clinic wave 2" },
            {
              text: "Full Day Activity: Choose 1:",
              list: [
                "Fishing Charter",
                "Disney Excursion",
                "Equestrian activities",
                "Yacht Excursion",
              ],
            },
            { text: "Dinner" },
            { text: "Fire Pit/guided night ride or bow fishing" },
          ],
        },
        {
          num: "5",
          header: "Day 5",
          times: [
            "6:00–7:30 AM",
            "8:00–10:00 AM",
            "11-4:15",
            "12-5:15",
            "11:00 AM–2:00 PM",
            "3:00–5:00 PM",
            "6:00–9:00 PM",
            "7:00–10:00 PM",
          ],
          descriptions: [
            { text: "Sunrise Yoga" },
            { text: "Breakfast" },
            { text: "Racing Clinic/Dirtbike Clinic wave 1" },
            { text: "Racing Clinic/Dirtbike Clinic wave 2" },
            {
              text: "Choose 2:",
              list: [
                "Geocaching Adventure",
                "Disc golf",
                "Couples massage",
                "Homesteading class",
                "Wood burning",
              ],
            },
            { text: "Mixology Class" },
            { text: "Dinner" },
            { text: "Outdoor Movie or gigging" },
          ],
        },
        {
          num: "6",
          header: "Day 6",
          times: [
            "6:00–7:30 AM",
            "8:00–10:00 AM",
            "11-4:15",
            "12-5:15",
            "6:00–9:00 PM",
            "7:00–10:00 PM",
          ],
          descriptions: [
            { text: "Couples Yoga" },
            { text: "Breakfast" },
            { text: "Racing Clinic/Dirtbike Clinic wave 1" },
            { text: "Racing Clinic/Dirtbike Clinic wave 2" },
            {
              text: "Excursion Day: Choose 1:",
              list: [
                "Fishing Charter",
                "Disney Excursion",
                "Equestrian activities",
                "Yacht Excursion",
              ],
            },
            { text: "Dinner" },
            { text: "Outdoor Movie/ guided night ride" },
          ],
        },
        {
          num: "7",
          header: "Day 7",
          times: ["6:00–7:30 AM", "8:00–10:00 AM", "11:00 AM–2:00 PM"],
          descriptions: [
            { text: "Sunrise Yoga" },
            { text: "Breakfast" },
            {
              text: "Choose 2:",
              list: [
                "Ax throwing",
                "Survival skills",
                "Mountain biking",
                "Nature hike",
                "Wood burning",
              ],
            },
            { text: "Grab to-go lunch and departure" },
          ],
        },
      ],
    },
  },
};
