import "react";

declare module "react" {
  interface VideoHTMLAttributes<T> {
    /** Chromium supports this on `<video>`; @types/react omits it on video (it exists on `<img>` / `<link>`). */
    fetchPriority?: "high" | "low" | "auto";
  }
}
