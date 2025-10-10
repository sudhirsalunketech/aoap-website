// src/app/[locale]/AuthBootstrap.tsx
"use client";
import { useEffect, useRef } from "react";
import { useAppDispatch } from "@/store/hooks";
import { meThunk } from "@/store/features/authSlice";

export default function AuthBootstrap() {
  const dispatch = useAppDispatch();
  const once = useRef(false);

  useEffect(() => {
    if (once.current) return;
    once.current = true;

    const token = localStorage.getItem("token");
    if (token) {
      dispatch(meThunk());
    }
  }, [dispatch]);

  return null;
}
