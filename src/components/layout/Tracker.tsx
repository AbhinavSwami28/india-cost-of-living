"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { sendPageview } from "@/lib/analytics";

// Sends one anonymous pageview per route change to /api/track.
export default function Tracker() {
  const pathname = usePathname();
  useEffect(() => {
    sendPageview(pathname);
  }, [pathname]);
  return null;
}
