"use client";

import { useSyncExternalStore } from "react";

function subscribeMedia(query: string, callback: () => void) {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getMediaSnapshot(query: string) {
  return window.matchMedia(query).matches;
}

function getServerMediaSnapshot() {
  return false;
}

export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (callback) => subscribeMedia(query, callback),
    () => getMediaSnapshot(query),
    getServerMediaSnapshot
  );
}

export function useIsFinePointer(): boolean {
  return useMediaQuery("(pointer: fine)");
}

export function usePrefersReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

export function useIsMobileStory(): boolean {
  return useMediaQuery("(max-width: 767px)");
}
