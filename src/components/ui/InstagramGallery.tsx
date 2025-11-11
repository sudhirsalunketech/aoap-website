"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";

type MediaItem = {
  id: string;
  media_url?: string;
  thumbnail_url?: string;
  caption?: string;
  media_type?: string;
};

const REMOTE_FALLBACK =
  "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=80";

// Local images from /public/Images folder
const LOCAL_IMAGES = [
  "/Images/6ae290696d1583e4242c002b6a140cd3a803ff9d.jpg",
  "/Images/288863031f89ca32ab9284a2979e9b0fbaacccbb.jpg",
  "/Images/832ace25e9ae7096ade65d364f21a94c5a41a0c4.jpg",
  "/Images/32a9744bc25206764bc6430f01c74ea6a28c34ca.jpg",
  "/Images/0fe6784c31d28f5ebba85eb2d946e84d4f7ca4ac.jpg",
  "/Images/9998e3743c23c016e7459fa186ebd2d34b440b45.jpg",
];

// Video file - using the exact filename from the Images folder
const VIDEO_FILE =
  "/Images/Welcome to the only \"Airbnb\" where you can…Rip seven racetracks before coffee.Blast through hund.mp4";

const LOCAL_FALLBACKS = LOCAL_IMAGES;

const ITEMS_PER_SLIDE = 5;
const SLIDE_GAP = "0.5rem";

async function fetchIgFromServer(): Promise<MediaItem[] | null> {
  try {
    const res = await fetch("/api/ig-media");
    if (!res.ok) throw new Error("no server ig");
    const json = await res.json();
    return json?.media || null;
  } catch {
    return null;
  }
}

async function fetchIgDirect(
  igUserId?: string,
  accessToken?: string
): Promise<MediaItem[] | null> {
  if (!igUserId || !accessToken) return null;
  try {
    const url = `https://graph.instagram.com/${igUserId}/media?fields=id,media_type,media_url,thumbnail_url,caption&access_token=${accessToken}&limit=20`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("ig fail");
    const json = await res.json();
    return (json.data || []).map((m: any) => ({
      id: m.id,
      media_type: m.media_type || "IMAGE",
      media_url: m.media_url || m.thumbnail_url,
      thumbnail_url: m.thumbnail_url || m.media_url,
      caption: m.caption || "",
    }));
  } catch {
    return null;
  }
}

// Media Renderer Component
const MediaRenderer: React.FC<{ item: MediaItem }> = ({ item }) => {
  const src = item?.media_url || item?.thumbnail_url || REMOTE_FALLBACK;
  const isVideo = item?.media_type === "VIDEO";

  return (
    <div className="w-full h-full relative overflow-hidden bg-gray-900 rounded-xl transition duration-300 hover:scale-[1.01] hover:shadow-xl">
      {isVideo ? (
        <video
          src={src}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
      ) : (
        <Image
          src={src}
          alt={item.caption || "Instagram post"}
          fill
          className="object-cover transition duration-300 hover:scale-105"
        />
      )}
    </div>
  );
};

// Dynamic Media Grid Component
interface DynamicMediaGridProps {
  mediaItems: MediaItem[];
  unitWidth: string;
}

const DynamicMediaGrid: React.FC<DynamicMediaGridProps> = ({
  mediaItems,
  unitWidth,
}) => {
  if (!mediaItems || mediaItems.length === 0) return null;

  const [main, ...rest] = mediaItems;
  const smallItems = rest.slice(0, 4);

  const mainGridStyle: React.CSSProperties = {
    gap: SLIDE_GAP,
    gridTemplateColumns: "1fr 1fr",
    gridTemplateRows: "1fr",
  };

  return (
    <div className="shrink-0 h-full" style={{ width: unitWidth, minWidth: 0, maxWidth: '100%' }}>
      <div className="w-full h-full grid rounded-2xl p-4" style={mainGridStyle}>
        {/* Left Side (Large Image) - Item 1 */}
        <div className="h-full">
          {main && <MediaRenderer item={main} />}
        </div>

        {/* Right Side (4 Small Squares) - Nested 2x2 grid */}
        <div
          className="grid grid-cols-2 grid-rows-2 h-full"
          style={{ gap: SLIDE_GAP }}
        >
          {smallItems.map((item, i) => (
            <div key={`${item.id}-${i}`} className="h-full">
              <MediaRenderer item={item} />
            </div>
          ))}
          {/* Fill empty slots with placeholders */}
          {Array(4 - smallItems.length)
            .fill(0)
            .map((_, i) => (
              <div
                key={`placeholder-${i}`}
                className="bg-gray-800 rounded-xl flex items-center justify-center text-gray-500 text-sm"
              >
                Placeholder
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default function InstagramGallery({
  useServer = true,
}: {
  useServer?: boolean;
}) {
  const [media, setMedia] = useState<MediaItem[]>([]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (useServer) {
        const srv = await fetchIgFromServer();
        if (srv && srv.length) {
          if (mounted) setMedia(srv);
          return;
        }
      }

      const igUserId = process.env.NEXT_PUBLIC_IG_USER_ID;
      const igToken = process.env.NEXT_PUBLIC_IG_ACCESS_TOKEN;
      if (igUserId && igToken) {
        const direct = await fetchIgDirect(igUserId, igToken);
        if (direct && direct.length) {
          if (mounted) setMedia(direct);
          return;
        }
      }

      // fallback: mix local images + video + remote
      const fallback: MediaItem[] = [
        // Add video first so it appears in main/large positions
        {
          id: "video-1",
          media_type: "VIDEO",
          media_url: VIDEO_FILE,
          thumbnail_url: LOCAL_IMAGES[0], // Use first image as thumbnail
          caption: "Welcome to the only Airbnb where you can rip seven racetracks before coffee",
        },
        // Add all local images
        ...LOCAL_IMAGES.map((u, i) => ({
          id: `img-${i}`,
          media_type: "IMAGE" as const,
          media_url: u,
          thumbnail_url: u,
          caption: `AOAP Image ${i + 1}`,
        })),
        // Add remote fallback if needed
        {
          id: "remote-1",
          media_type: "IMAGE" as const,
          media_url: REMOTE_FALLBACK,
          thumbnail_url: REMOTE_FALLBACK,
          caption: "fallback",
        },
      ];
      if (mounted) setMedia(fallback);
    })();

    return () => {
      mounted = false;
    };
  }, [useServer]);

  // Ensure we have enough items, prioritizing video for main positions
  const ensureItems = (arr: MediaItem[], min = 15) => {
    if (!arr || arr.length === 0) {
      // Create default array with video first, then images
      const defaultItems: MediaItem[] = [
        {
          id: "video-default",
          media_type: "VIDEO",
          media_url: VIDEO_FILE,
          thumbnail_url: LOCAL_IMAGES[0],
          caption: "Welcome to AOAP",
        },
        ...LOCAL_IMAGES.map((u, i) => ({
          id: `d-${i}`,
          media_type: "IMAGE" as const,
          media_url: u,
          thumbnail_url: u,
        })),
      ];
      return defaultItems;
    }
    const out: MediaItem[] = [];
    let i = 0;
    // Ensure video appears in main positions (every 5th item)
    let videoIndex = 0;
    while (out.length < min) {
      const item = arr[i % arr.length];
      // If we're at a main position (0, 5, 10, etc.) and have a video, use it
      if (out.length % ITEMS_PER_SLIDE === 0) {
        const videoItem = arr.find((m) => m.media_type === "VIDEO");
        if (videoItem && videoIndex === 0) {
          out.push(videoItem);
          videoIndex++;
          i++;
          continue;
        }
      }
      out.push(item);
      i++;
    }
    return out;
  };

  const mediaData = ensureItems(media, 15);

  // Create slides with ITEMS_PER_SLIDE items each
  const originalSlides = useMemo(() => {
    const result: MediaItem[][] = [];
    for (let i = 0; i < mediaData.length; i += ITEMS_PER_SLIDE) {
      const slide = mediaData.slice(i, i + ITEMS_PER_SLIDE);
      if (slide.length === ITEMS_PER_SLIDE) {
        result.push(slide);
      }
    }
    // Ensure we have at least 2 slides for smooth infinite scroll
    if (result.length === 0) {
      // Create placeholder slides if needed
      const placeholderSlide = mediaData.slice(0, ITEMS_PER_SLIDE);
      while (placeholderSlide.length < ITEMS_PER_SLIDE) {
        placeholderSlide.push(mediaData[placeholderSlide.length % mediaData.length]);
      }
      result.push(placeholderSlide);
    }
    return result;
  }, [mediaData]);

  // Repeat slides multiple times for seamless infinite loop
  // We need at least 2 copies, but more copies ensure smoother scrolling
  const infiniteSlides = useMemo(
    () => Array(3).fill(originalSlides).flat(),
    [originalSlides]
  );

  const totalSlideCount = infiniteSlides.length;
  const slidesPerSet = originalSlides.length;
  // Scroll exactly one set (1/3 of total since we have 3 copies) for seamless loop
  // Using 100% per slide, so scroll distance is slidesPerSet * 100%
  const scrollDistance = slidesPerSet * 100;
  // Slower animation: 50 seconds per slide set for a more relaxed scroll
  const animationDuration = `${slidesPerSet * 50}s`;

  const scrollKeyframes = `
    @keyframes scroll-left {
      0% { transform: translateX(0); }
      100% { transform: translateX(-${scrollDistance}%); }
    }
  `;

  return (
    <section className="w-full py-12 bg-white overflow-x-hidden" style={{ maxWidth: '100vw', overflowX: 'hidden' }}>
      <div className="mx-auto max-w-[1400px] px-6">
        {/* Header */}
        <h3 className="text-center text-3xl font-medium text-gray-700 mb-3">
          Join our Community!
        </h3>

        {/* Social Media Links */}
        <div className="text-center mb-8">
          <a
            className="underline mr-4"
            href="https://instagram.com/aoapoffroad"
            target="_blank"
            rel="noreferrer"
          >
            @aoapoffroad
          </a>
          <a
            className="underline"
            href="https://facebook.com/AmericasOutdoorAdventurePark"
            target="_blank"
            rel="noreferrer"
          >
            America&apos;s Outdoor Adventure Park
          </a>
        </div>
      </div>

      {/* Infinite Scrolling Grid - Full width, no padding */}
      <div className="w-full h-[600px] overflow-x-hidden overflow-y-hidden relative" style={{ maxWidth: '100%', overflowX: 'hidden' }}>
          <style jsx>{`
            ${scrollKeyframes}
            .infinite-scroller-container {
              width: 100%;
              height: 100%;
              overflow: hidden;
              position: relative;
            }
            .infinite-scroller {
              display: flex;
              height: 100%;
              width: max-content;
              animation: scroll-left ${animationDuration} linear infinite;
              will-change: transform;
            }
            .infinite-scroller:hover {
              animation-play-state: paused;
            }
          `}</style>

          <div className="infinite-scroller-container">
            <div className="infinite-scroller">
              {infiniteSlides.map((slide, i) => (
                <DynamicMediaGrid
                  key={`slide-${i}`}
                  mediaItems={slide}
                  unitWidth="100%"
                />
              ))}
            </div>
          </div>
        </div>
    </section>
  );
}




