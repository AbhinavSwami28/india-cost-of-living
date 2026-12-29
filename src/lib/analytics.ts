import { track } from "@vercel/analytics";

// GoatCounter (cookie-less) gets custom event paths like "event/city_compare/mumbai".
type GoatCounterWindow = Window & {
  goatcounter?: { count: (vars: { path: string; event?: boolean; title?: string }) => void };
};

export function trackEvent(action: string, params?: Record<string, string | number>) {
  try {
    track(action, params);
  } catch {
    // Vercel analytics not loaded (dev mode, ad blockers, etc.)
  }

  if (typeof window === "undefined") return;

  if ("gtag" in window) {
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag("event", action, params);
  }

  const gc = (window as GoatCounterWindow).goatcounter;
  if (gc) {
    const detail = params ? Object.values(params).filter(Boolean).join("/") : "";
    gc.count({ path: `event/${action}${detail ? `/${detail}` : ""}`, event: true, title: action });
  }
}
