// On reload and history traversal the saved position takes precedence over a stale hash.
export function initialAnchor(hash: string, navigation: NavigationTimingType | undefined) {
  return navigation === 'navigate' && hash.length > 1 ? hash.slice(1) : null;
}
