export const MOTION_KEY = "oasis-motion";

export const motionInitScript = `try{var s=localStorage.getItem("${MOTION_KEY}");var p=s?s==="paused":matchMedia("(prefers-reduced-motion: reduce)").matches;document.documentElement.dataset.motion=p?"paused":"playing"}catch(e){document.documentElement.dataset.motion="playing"}`;
