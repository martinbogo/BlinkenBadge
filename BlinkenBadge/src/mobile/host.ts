declare const __BADGE_HOST__: string;

export const nativeMobile =
  typeof __BADGE_HOST__ !== "undefined" &&
  ["ios", "android"].includes(__BADGE_HOST__);
/** The App Store build. Apple rejects apps that name other mobile platforms. */
export const iosHost =
  typeof __BADGE_HOST__ !== "undefined" && __BADGE_HOST__ === "ios";
export const mobileHost =
  nativeMobile ||
  new URLSearchParams(location.search).has("mobile") ||
  /Android|iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
