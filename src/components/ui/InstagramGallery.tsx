"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

type MediaItem = {
  id: string;
  media_url?: string;
  thumbnail_url?: string;
  caption?: string;
};

const REMOTE_FALLBACK =
  "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=80";

const LOCAL_FALLBACKS = [
  "/mnt/data/Screenshot 2025-11-11 at 5.42.01 PM.png",
  "/mnt/data/Screenshot 2025-11-11 at 5.46.34 PM.png",
  "/mnt/data/Screenshot 2025-11-11 at 5.48.20 PM.png",
];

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
    const url = `https://graph.instagram.com/${igUserId}/media?fields=id,media_type,media_url,thumbnail_url,caption&access_token=${accessToken}&limit=16`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("ig fail");
    const json = await res.json();
    return (json.data || []).map((m: any) => ({
      id: m.id,
      media_url: m.media_url || m.thumbnail_url,
      thumbnail_url: m.thumbnail_url || m.media_url,
      caption: m.caption || "",
    }));
  } catch {
    return null;
  }
}

export default function InstagramGallery({
  useServer = true,
}: {
  useServer?: boolean;
}) {
  const [media, setMedia] = useState<MediaItem[]>([]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      // 1) Try server
      if (useServer) {
        const srv = await fetchIgFromServer();
        if (srv && srv.length) {
          if (mounted) setMedia(srv);
          return;
        }
      }

      // 2) Try direct (dev)
      const igUserId = process.env.NEXT_PUBLIC_IG_USER_ID;
      const igToken = process.env.NEXT_PUBLIC_IG_ACCESS_TOKEN;
      if (igUserId && igToken) {
        const direct = await fetchIgDirect(igUserId, igToken);
        if (direct && direct.length) {
          if (mounted) setMedia(direct);
          return;
        }
      }

      // 3) fallback local + remote
      const fallback = [...LOCAL_FALLBACKS, REMOTE_FALLBACK].map((u, i) => ({
        id: `fb-${i}`,
        media_url: u,
        thumbnail_url: u,
        caption: "fallback",
      }));
      if (mounted) setMedia(fallback);
    })();

    return () => {
      mounted = false;
    };
  }, [useServer]);

  // Ensure at least 9 items for 3x3 grid
  function ensureCount(arr: MediaItem[], min = 9) {
    if (!arr || arr.length === 0) return [];
    const out: MediaItem[] = [];
    let i = 0;
    while (out.length < min) {
      out.push(arr[i % arr.length]);
      i++;
    }
    return out;
  }

  const displayMedia = ensureCount(
    media.length
      ? media
      : LOCAL_FALLBACKS.map((u, i) => ({ id: `def-${i}`, media_url: u })),
    9
  );

  // Star confetti positions with colors
  const stars = [
    { top: "-8px", left: "10%", delay: "0s", color: "text-orange-500" },
    { top: "-12px", left: "25%", delay: "0.2s", color: "text-blue-500" },
    { top: "-6px", left: "40%", delay: "0.4s", color: "text-pink-500" },
    { top: "-10px", left: "55%", delay: "0.6s", color: "text-orange-500" },
    { top: "-8px", left: "70%", delay: "0.8s", color: "text-blue-500" },
    { top: "-12px", left: "85%", delay: "1s", color: "text-pink-500" },
    { top: "100%", left: "15%", delay: "0.3s", color: "text-orange-500" },
    { top: "100%", left: "35%", delay: "0.5s", color: "text-blue-500" },
    { top: "100%", left: "60%", delay: "0.7s", color: "text-pink-500" },
    { top: "100%", left: "80%", delay: "0.9s", color: "text-orange-500" },
  ];

  return (
    <section className="w-full py-12 bg-white">
      <div className="mx-auto max-w-[1200px] px-4">
        {/* Header with star confetti */}
        <div className="relative text-center mb-6">
          <h3 className="text-3xl font-medium text-gray-700 relative inline-block">
            Join our Community!
            {/* Star confetti */}
            {stars.map((star, idx) => (
              <span
                key={idx}
                className={`absolute text-lg animate-bounce ${star.color}`}
                style={{
                  top: star.top,
                  left: star.left,
                  animationDelay: star.delay,
                }}
              >
                ✨
              </span>
            ))}
          </h3>
        </div>

        {/* Social Media Links with Icons */}
        <div className="flex items-center justify-center gap-6 mb-8">
          <a
            href="https://instagram.com/aoapoffroad"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            {/* Instagram icon - orange square with white camera */}
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-pink-500 rounded-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <span className="text-gray-700 font-medium">@aoapoffroad</span>
          </a>

          <a
            href="https://facebook.com/AmericasOutdoorAdventurePark"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            {/* Facebook icon - blue circle with white 'f' */}
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">f</span>
            </div>
            <span className="text-gray-700 font-medium">
              America&apos;s Outdoor Adventure Park
            </span>
          </a>
        </div>

        {/* 3x3 Grid */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {displayMedia.slice(0, 9).map((item, idx) => {
            const src = item?.media_url || REMOTE_FALLBACK;
            return (
              <div
                key={`${item.id}-${idx}`}
                className="aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
              >
                <Image
                  src={src}
                  alt={item.caption || `Instagram post ${idx + 1}`}
                  width={400}
                  height={400}
                  className="object-cover w-full h-full"
                />
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(10deg);
          }
        }
        .animate-bounce {
          animation: bounce 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
