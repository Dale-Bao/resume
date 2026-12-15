/**
 * Sub-path the site is served under, e.g. "/resume" on GitHub Pages
 * (https://<user>.github.io/resume/). Empty when served from a domain root.
 * next/link and next/image add it automatically; plain URL strings need asset().
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a /public path ("/assets/...") with the base path. */
export const asset = (path: string) => `${BASE_PATH}${path}`;
