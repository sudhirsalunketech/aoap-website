// src/app/[locale]/AuthBootstrap.tsx
"use client";
import { useEffect, useRef } from "react";
import { useAppDispatch } from "@/store/hooks";
import { fetchProfileThunk } from "@/store/features/authSlice";
import { AUTH_TOKEN_KEY } from "@/lib/constants";

export default function AuthBootstrap() {
  const dispatch = useAppDispatch();
  const once = useRef(false);

  useEffect(() => {
    if (once.current) return;
    once.current = true;

    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    if (token) {
      dispatch(fetchProfileThunk());
    }
  }, [dispatch]);

  return null;
}
