"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const AstrologyAmbientBackground = dynamic(
  () => import("./AstrologyAmbientBackground"),
  { ssr: false, loading: () => null },
);

export default function AstrologyAmbientBackgroundLoader() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;
    const targets = ["#why-choose-us", "#booking-cta"]
      .map((selector) => document.querySelector(selector))
      .filter((target): target is Element => target !== null);

    if (!targets.length) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: "180px" });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [pathname]);

  return pathname === "/" && isVisible ? <AstrologyAmbientBackground /> : null;
}
