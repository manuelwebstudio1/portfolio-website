export function useMediaQuery(query: string): boolean {
  if (typeof window === "undefined") return false;

  const mediaQuery = window.matchMedia(query);
  return mediaQuery.matches;
}

export function useScrollDirection() {
  // Reserved for future scroll-based animations
}
