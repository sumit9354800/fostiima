"use client";

import { useEffect, useRef, useState } from "react";

// The existing Google Maps embed, unchanged. loading="lazy" alone did not
// defer it: the map sits within Chrome's iframe lazy-load distance and was
// requested at about 0.3 s on every visit (CWV audit, November 2026).
const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3654.1740789044543!2d77.0667725!3d28.5809439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce25e35301717%3A0xc928e6782b250d7c!2sFOSTIIMA%20Business%20School!5e1!3m2!1sen!2sin!4v1789591812361!5m2!1sen!2sin";
const MAP_TITLE = "FOSTIIMA Business School Location";
const MAP_SIZE = "h-[320px] w-full sm:h-[400px] lg:h-[450px]";

// The iframe is mounted once its container is this close to the viewport.
const ROOT_MARGIN = "300px 0px";

function MapFrame() {
  return (
    <iframe
      src={MAP_SRC}
      className={MAP_SIZE}
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      title={MAP_TITLE}
    />
  );
}

export default function ContactMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (active) return;

    const container = containerRef.current;
    if (!container) return;

    // Very old browsers without IntersectionObserver: load the map straight
    // away, as before (scheduled, not set synchronously in the effect).
    if (typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => setActive(true), 0);
      return () => window.clearTimeout(timer);
    }

    // One-time trigger: disconnected as soon as the map is activated, and on
    // unmount by the cleanup below.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          setActive(true);
        }
      },
      { rootMargin: ROOT_MARGIN },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [active]);

  return (
    <div ref={containerRef}>
      {active ? (
        <MapFrame />
      ) : (
        // Same box as the iframe, which Tailwind's preflight makes
        // display:block, so the container height is identical before and
        // after the map loads.
        <span
          aria-hidden="true"
          className={`contact-map-placeholder block ${MAP_SIZE}`}
        />
      )}

      {/* Without JavaScript: the same iframe, and no empty placeholder. */}
      <noscript>
        <style>{".contact-map-placeholder{display:none}"}</style>
        <MapFrame />
      </noscript>
    </div>
  );
}
