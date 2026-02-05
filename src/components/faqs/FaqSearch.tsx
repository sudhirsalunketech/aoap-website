"use client";

import Image from "next/image";
import { useState, useRef } from "react";

interface FaqSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export default function FaqSearch({ value, onChange }: FaqSearchProps) {
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const shouldHideIcon = focused || value.length > 0;

  return (
    <div className="w-full mb-4 relative bg-white">
      {/* INPUT */}
      <input
        ref={inputRef}
        type="text"
        placeholder="Search your question"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full cursor-pointer border border-[#D9DEE7] rounded-xl py-3 pl-4 pr-12 text-sm"
      />

      {/* SEARCH ICON — hides on focus or typing */}
      {!shouldHideIcon && (
        <Image
          src="/icons/magnifiying-glass.svg"
          alt="search"
          width={18}
          height={18}
          className="absolute right-4 top-1/2 -translate-y-1/2"
        />
      )}

      {/* CLEAR (CROSS) BUTTON — shows only when text exists */}
      {value.length > 0 && (
        <button
          type="button"
          onClick={() => {
            onChange("");
            inputRef.current?.focus();
          }}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}
