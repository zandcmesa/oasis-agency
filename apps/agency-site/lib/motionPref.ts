import { useSyncExternalStore } from "react";

import { MOTION_KEY as KEY } from "@/lib/motionInit";
const listeners = new Set<() => void>();


export function isMotionPaused() {
  return typeof document !== "undefined" && document.documentElement.dataset.motion === "paused";
}

export function setMotionPaused(paused: boolean) {
  document.documentElement.dataset.motion = paused ? "paused" : "playing";
  try {
    localStorage.setItem(KEY, paused ? "paused" : "playing");
  } catch {}
  listeners.forEach((l) => l());
}

export function subscribeMotion(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useMotionPaused() {
  return useSyncExternalStore(subscribeMotion, isMotionPaused, () => false);
}
