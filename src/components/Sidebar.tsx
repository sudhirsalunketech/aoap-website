import { useTranslations } from "next-intl";
import React from "react";

type SidebarProps = {
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

export default function Sidebar({ className, style, children }: SidebarProps) {
  const t = useTranslations("Sidebar");

  return (
    <aside
      className={`sticky top-0 z-40 flex flex-col items-center py-6 ${className}`}
      style={{
        width: 68,
        height: "100vh",
        flexShrink: 0,
        borderTopRightRadius: 20,
        borderBottomRightRadius: 20,
        background: "#785845",
        fontSize: 10,
        ...style,
      }}
    >
      {/* Date and Day */}
      <div className="text-center text-white mb-3">
        <div className="text-[10px] font-semibold">OCT 15th</div>
        <div className="text-[10px]">WED</div>
      </div>

      {/* Divider */}
      <div className="w-12 h-px bg-white/30 mb-3"></div>

      {/* Weather Information */}
      <div className="text-center text-white mb-3">
        <div className="text-[10px] font-semibold">82°F</div>
        <div className="text-[10px]">Partial</div>
        <div className="text-[10px]">Clouds</div>
        <div className="mt-0">
          <svg
            style={{ width: "18px", height: "18px", flexShrink: 0 }}
            className="mx-auto"
            fill="white"
            viewBox="0 0 24 24"
          >
            <path d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
          </svg>
        </div>
      </div>

      {/* Divider */}
      <div className="w-12 h-px bg-white/30 mb-3"></div>

      {/* Main Navigation Items */}
      <div className="flex flex-col items-center space-y-5 mb-7">
        {/* Events */}
        <div className="mt-3 flex flex-col items-center cursor-pointer">
          <svg
            style={{ width: "18px", height: "18px", flexShrink: 0 }}
            className="mb-1.5"
            fill="white"
            viewBox="0 0 24 24"
          >
            <path d="M20 3h-1V1h-2v2H7V1H5v2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 18H4V10h16v11zm0-13H4V5h16v3z" />
          </svg>
          <span className="text-white text-[8px]">EVENTS 25</span>
        </div>

        {/* Waiver */}
        <div className="flex flex-col items-center cursor-pointer">
          <svg
            style={{ width: "18px", height: "18px", flexShrink: 0 }}
            className="mb-1.5"
            fill="white"
            viewBox="0 0 24 24"
          >
            <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v5h5v11H6z" />
          </svg>
          <span className="text-white text-[8px]">WAIVER</span>
        </div>

        {/* Maps */}
        <div className="flex flex-col items-center cursor-pointer">
          <svg
            style={{ width: "18px", height: "18px", flexShrink: 0 }}
            className="mb-1.5"
            fill="white"
            viewBox="0 0 24 24"
          >
            <path d="M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM15 19l-6-2.11V5l6 2.11V19z" />
          </svg>
          <span className="text-white text-[8px]">MAPS</span>
        </div>

        {/* Contact */}
        <div className="flex flex-col items-center cursor-pointer">
          <svg
            style={{ width: "18px", height: "18px", flexShrink: 0 }}
            className="mb-1.5"
            fill="white"
            viewBox="0 0 24 24"
          >
            <path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57-.35-.11-.74-.03-1.02.24l-2.2 2.2c-2.83-1.44-5.15-3.75-6.59-6.58l2.2-2.21c.28-.27.36-.66.25-1.01C8.7 6.45 8.5 5.25 8.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1z" />
          </svg>
          <span className="text-white text-[8px]">CONTACT</span>
        </div>

        {/* FAQs */}
        <div className="flex flex-col items-center cursor-pointer">
          <svg
            style={{ width: "18px", height: "18px", flexShrink: 0 }}
            className="mb-1.5"
            fill="white"
            viewBox="0 0 24 24"
          >
            <path d="M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z" />
          </svg>
          <span className="text-white text-[8px]">FAQS</span>
        </div>
      </div>

      {/* Divider */}
      <div className="w-12 h-px bg-white/30 mb-6"></div>

      {/* Social Media Links */}
      <div className="flex flex-col items-center space-y-7 mb-8">
        <div className="cursor-pointer">
          <svg
            style={{ width: "18px", height: "18px", flexShrink: 0 }}
            fill="white"
            viewBox="0 0 24 24"
          >
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
        </div>
        <div className="cursor-pointer">
          <svg
            style={{ width: "18px", height: "18px", flexShrink: 0 }}
            fill="white"
            viewBox="0 0 24 24"
          >
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
        </div>
        <div className="cursor-pointer">
          <svg
            style={{ width: "18px", height: "18px", flexShrink: 0 }}
            fill="white"
            viewBox="0 0 24 24"
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </div>
      </div>

      {/* Accessibility Button */}
      <div className="mt-auto">
        <button className="w-9 h-9 rounded-full bg-gray-600 flex items-center justify-center cursor-pointer">
          <svg
            style={{ width: "18px", height: "18px", flexShrink: 0 }}
            fill="white"
            viewBox="0 0 24 24"
          >
            <path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M12,6A6,6 0 0,1 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6M12,8A4,4 0 0,0 8,12A4,4 0 0,0 12,16A4,4 0 0,0 16,12A4,4 0 0,0 12,8M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10Z" />
          </svg>
        </button>
      </div>

      {children}
    </aside>
  );
}

