"use client";

import { CLOSE_DELAY_MS } from "@/constants/common";
import { cn } from "@/lib/utils";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type TruncatedTextProps = {
  text: string;
  className?: string;
  tooltipAlign?: "start" | "end";
};

export default function TruncatedText({
  text,
  className,
  tooltipAlign = "start",
}: TruncatedTextProps) {
  const textRef = useRef<HTMLSpanElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  );

  const [isTruncated, setIsTruncated] = useState<boolean>(false);
  const [visible, setVisible] = useState<boolean>(false);
  const [position, setPosition] = useState<{ top: number; left: number }>({
    top: 0,
    left: 0,
  });

  const updateTruncation = useCallback(() => {
    const el = textRef.current;

    if (!el) return;

    setIsTruncated(el.scrollWidth > el.clientWidth);
  }, []);

  const updatePosition = useCallback(() => {
    const el = textRef.current;

    if (!el) return;

    const rect = el.getBoundingClientRect();

    setPosition({
      top: rect.top,
      left: tooltipAlign === "end" ? rect.right : rect.left,
    });
  }, [tooltipAlign]);

  useEffect(() => {
    updateTruncation();

    const el = textRef.current;

    if (!el) return;

    const observer = new ResizeObserver(updateTruncation);

    observer.observe(el);

    return () => observer.disconnect();
  }, [text, updateTruncation]);

  useEffect(() => {
    return () => clearTimeout(closeTimerRef.current);
  }, []);

  useEffect(() => {
    if (!visible) return;

    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);

    return () => {
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [visible, updatePosition]);

  const showTooltip = () => {
    if (!isTruncated) return;

    clearTimeout(closeTimerRef.current);

    updatePosition();
    setVisible(true);
  };

  const hideTooltip = () => {
    clearTimeout(closeTimerRef.current);

    closeTimerRef.current = setTimeout(() => setVisible(false), CLOSE_DELAY_MS);
  };

  return (
    <>
      <span
        ref={textRef}
        className={cn(
          "block min-w-0 truncate",
          className,
          isTruncated && "cursor-default"
        )}
        tabIndex={isTruncated ? 0 : undefined}
        onPointerEnter={showTooltip}
        onPointerLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
      >
        {text}
      </span>

      {isTruncated &&
        visible &&
        typeof document !== "undefined" &&
        createPortal(
          <span
            role="tooltip"
            style={{
              position: "fixed",
              top: position.top,
              left: position.left,
              transform:
                tooltipAlign === "end"
                  ? "translate(-100%, calc(-100% - 0.5rem))"
                  : "translateY(calc(-100% - 0.5rem))",
              zIndex: 10070,
            }}
            className="w-max max-w-xs rounded-lg border border-gray-200 bg-white px-2 py-1 text-sm text-gray-900 shadow-md"
            onPointerEnter={showTooltip}
            onPointerLeave={hideTooltip}
          >
            <span className="block whitespace-normal break-words">{text}</span>
          </span>,
          document.body
        )}
    </>
  );
}
