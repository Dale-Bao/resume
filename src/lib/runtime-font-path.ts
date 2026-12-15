import { BASE_PATH } from "./asset";

/**
 * @chibi3d/runtime loads its 3D-text font from the hard-coded root URL
 * "/fonts/helvetiker_regular.typeface.json". When the site lives under a
 * sub-path (GitHub Pages: /resume/), point that request at the sub-path.
 * No-op when the site is served from a domain root.
 */
const RUNTIME_FONT_DIR = "/fonts/";

export function installRuntimeFontPath() {
  if (!BASE_PATH || typeof window === "undefined") return;
  const w = window as Window & { __runtimeFontPath?: boolean };
  if (w.__runtimeFontPath) return;
  w.__runtimeFontPath = true;

  const originalFetch = window.fetch.bind(window);
  const rewrite = (url: string) => {
    const u = new URL(url, window.location.href);
    if (u.origin !== window.location.origin || !u.pathname.startsWith(RUNTIME_FONT_DIR)) return null;
    u.pathname = BASE_PATH + u.pathname;
    return u.toString();
  };
  window.fetch = (input, init) => {
    // three.js loaders pass a Request; others may pass a string or URL
    const url = input instanceof Request ? input.url : String(input);
    const fixed = rewrite(url);
    if (fixed) input = input instanceof Request ? new Request(fixed, input) : fixed;
    return originalFetch(input, init);
  };
}
