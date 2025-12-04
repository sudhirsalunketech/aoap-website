export interface MediaItem {
  id: number;
  type: "image" | "video";
  url: string;
  caption: string;
}

export const LOCAL_MEDIA: MediaItem[] = [
  {
    id: 1,
    type: "video",
    url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    caption: "Mud Run Action",
  },
  {
    id: 2,
    type: "image",
    url: "https://picsum.photos/id/357/800/600",
    caption: "High Jump Course",
  },
  {
    id: 3,
    type: "image",
    url: "https://picsum.photos/id/403/800/600",
    caption: "Event Check-In",
  },
  {
    id: 4,
    type: "video",
    url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    caption: "Night Truck Battle",
  },
  {
    id: 5,
    type: "image",
    url: "https://picsum.photos/id/405/800/600",
    caption: "Rider Profile",
  },

  {
    id: 6,
    type: "image",
    url: "https://picsum.photos/id/1060/800/600",
    caption: "River Trail",
  },
  {
    id: 7,
    type: "image",
    url: "https://picsum.photos/id/866/800/600",
    caption: "Sunset Drive",
  },
  {
    id: 8,
    type: "video",
    url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    caption: "Race Day Fun",
  },
  {
    id: 9,
    type: "image",
    url: "https://picsum.photos/id/500/800/600",
    caption: "Stadium Lights",
  },
  {
    id: 10,
    type: "video",
    url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    caption: "Joyrides",
  },

  {
    id: 11,
    type: "image",
    url: "https://picsum.photos/id/400/800/600",
    caption: "Bridge Crossing",
  },
  {
    id: 12,
    type: "video",
    url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4",
    caption: "Classic Truck Show",
  },
  {
    id: 13,
    type: "image",
    url: "https://picsum.photos/id/403/800/600",
    caption: "Water Splash",
  },
  {
    id: 14,
    type: "image",
    url: "https://picsum.photos/id/405/800/600",
    caption: "Buildings View",
  },
  {
    id: 15,
    type: "video",
    url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    caption: "End of Day",
  },
];
