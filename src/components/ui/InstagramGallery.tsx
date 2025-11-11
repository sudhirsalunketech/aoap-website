// components/InstagramGallery.tsx
"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";

type MediaItem = {
  id: string;
  media_type?: string;
  media_url?: string;
  thumbnail_url?: string;
  caption?: string;
  permalink?: string;
};

const REMOTE_FALLBACK =
  "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=80"; // network fallback

const FALLBACK_IMAGES = [
  "/mnt/data/Screenshot 2025-11-11 at 5.42.01 PM.png",
  "/mnt/data/Screenshot 2025-11-11 at 5.46.34 PM.png",
  "/mnt/data/Screenshot 2025-11-11 at 5.48.20 PM.png",
  REMOTE_FALLBACK,
];

async function fetchIgFromServer(): Promise<MediaItem[] | null> {
  try {
    const res = await fetch("/api/ig-media");
    if (!res.ok) throw new Error("no server ig");
    const json = await res.json();
    return json?.media || [];
  } catch (err) {
    return null;
  }
}

async function fetchIgDirect(igUserId?: string, accessToken?: string): Promise<MediaItem[] | null> {
  if (!igUserId || !accessToken) return null;
  try {
    const url = `https://graph.instagram.com/${igUserId}/media?fields=id,media_type,media_url,thumbnail_url,permalink,caption&access_token=${accessToken}&limit=16`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("IG fetch failed");
    const json = await res.json();
    return (json.data || []).map((m: any) => ({
      id: m.id,
      media_type: m.media_type,
      media_url: m.media_url || m.thumbnail_url,
      thumbnail_url: m.thumbnail_url || m.media_url,
      caption: m.caption || "",
      permalink: m.permalink || "#",
    }));
  } catch (err) {
    console.warn("IG direct fetch failed:", err);
    return null;
  }
}

export default function InstagramGallery({ useServer = true }: { useServer?: boolean }) {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const marqueeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let mounted = true;
    (async function load() {
      // 1) Try server (recommended)
      if (useServer) {
        const serverData = await fetchIgFromServer();
        if (serverData && serverData.length > 0) {
          if (mounted) setMedia(serverData);
          return;
        }
      }

      // 2) Try client direct (dev only)
      const igUserId = process.env.NEXT_PUBLIC_IG_USER_ID;
      const igToken = process.env.NEXT_PUBLIC_IG_ACCESS_TOKEN;
      if (igUserId && igToken) {
        const direct = await fetchIgDirect(igUserId, igToken);
        if (direct && direct.length > 0) {
          if (mounted) setMedia(direct);
          return;
        }
      }

      // 3) Final fallback: local + remote fallback images
      const fallback = FALLBACK_IMAGES.map((url, i) => ({
        id: `fallback-${i}`,
        media_url: url,
        thumbnail_url: url,
        caption: "Fallback image",
      }));
      if (mounted) setMedia(fallback);
    })();

    return () => {
      mounted = false;
    };
  }, [useServer]);

  // duplicate items for smooth continuous marquee
  const marqueeItems = [...media, ...media];

  return (
    <section className="w-full py-12 bg-white">
      <div className="mx-auto max-w-[1400px] px-6">
        <h3 className="text-center text-3xl font-medium text-gray-700 mb-4">Join our Community!</h3>
        <div className="text-center mb-8">
          <a href="https://instagram.com/aoapoffroad" target="_blank" rel="noreferrer" className="underline mr-6">
            @aoapoffroad
          </a>
          <a href="https://facebook.com/AmericasOutdoorAdventurePark" target="_blank" rel="noreferrer" className="underline">
            America's Outdoor Adventure Park
          </a>
        </div>

        {/* grid: 5 columns desktop with center large tile */}
        <div className="grid grid-cols-5 gap-4 items-start mb-6">
          {/* left column */}
          <div className="col-span-1 space-y-4">
            <Tile item={media[0]} fallback={REMOTE_FALLBACK} />
            <Tile item={media[1]} fallback={REMOTE_FALLBACK} />
          </div>

          {/* second column */}
          <div className="col-span-1 space-y-4">
            <Tile item={media[2]} fallback={REMOTE_FALLBACK} />
            <Tile item={media[3]} fallback={REMOTE_FALLBACK} />
          </div>

          {/* center big tile spanning 2 columns */}
          <div className="col-span-2 row-span-2">
            <Tile item={media[4]} fallback={REMOTE_FALLBACK} large />
          </div>

          {/* right column */}
          <div className="col-span-1 space-y-4">
            <Tile item={media[5]} fallback={REMOTE_FALLBACK} />
            <Tile item={media[6]} fallback={REMOTE_FALLBACK} />
          </div>

          {/* bottom row fill */}
          <div className="col-span-1">
            <Tile item={media[7]} fallback={REMOTE_FALLBACK} />
          </div>
          <div className="col-span-1">
            <Tile item={media[8]} fallback={REMOTE_FALLBACK} />
          </div>
          <div className="col-span-1">
            <Tile item={media[9]} fallback={REMOTE_FALLBACK} />
          </div>
          <div className="col-span-1">
            <Tile item={media[10]} fallback={REMOTE_FALLBACK} />
          </div>
          <div className="col-span-1">
            <Tile item={media[11]} fallback={REMOTE_FALLBACK} />
          </div>
        </div>

        {/* right->left marquee */}
        <div className="overflow-hidden rounded-md border-t pt-4">
          <div
            ref={marqueeRef}
            className="flex gap-3 items-center animate-marquee"
            style={{ willChange: "transform" }}
          >
            {marqueeItems.map((m, idx) => {
              const src = m?.media_url || m?.thumbnail_url || REMOTE_FALLBACK;
              return (
                <div key={`${m.id}-${idx}`} className="flex-shrink-0 w-44 h-28 rounded-md overflow-hidden bg-gray-200">
                  <Image src={src} alt={m.caption || "ig"} width={176} height={112} className="object-cover" />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        /* continuous marquee: scroll right->left */
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          display: inline-flex;
          align-items: center;
          animation: marquee 28s linear infinite;
        }

        /* responsive: collapse to 2 columns under 1024px */
        @media (max-width: 1024px) {
          .grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
      `}</style>
    </section>
  );
}

/* Tile subcomponent */
function Tile({ item, fallback, large = false }: { item?: MediaItem; fallback: string; large?: boolean }) {
  const src = item?.media_url || item?.thumbnail_url || fallback;

  if (large) {
    return (
      <div className="w-full h-full rounded-lg overflow-hidden shadow">
        <Image src={src} alt={item?.caption || ""} width={1200} height={800} className="object-cover w-full h-[520px]" />
      </div>
    );
  }

  return (
    <div className="w-full rounded-md overflow-hidden shadow">
      <Image src={src} alt={item?.caption || ""} width={400} height={400} className="object-cover aspect-square w-full h-full" />
    </div>
  );
}
