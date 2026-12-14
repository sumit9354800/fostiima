import type { ReactNode } from "react";
import { ArrowLeft, CalendarDays } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

/**
 * The program page hero (back link, optional category line, H1, optional
 * duration, description). Shared by every program page; the document-based
 * pages can leave out the category and duration and add buttons.
 */
export default function ProgramHero({
  heroImage,
  category,
  heading,
  duration,
  description,
  children,
}: {
  heroImage?: string;
  category?: string;
  heading: string;
  duration?: string;
  description: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-[#061a3a]">
      {/* The hero image is the page's LCP element. It was a CSS background
          (cover, centred); as an <img> with the same cover/centre crop it is
          found in the HTML, preloaded and served at the viewport's size. */}
      {heroImage && (
        <Image
          src={heroImage}
          alt=""
          fill
          sizes="100vw"
          preload
          className="pointer-events-none object-cover object-center"
        />
      )}

      {heroImage && (
        <div className="pointer-events-none absolute inset-0 bg-[#061a3a]/70" />
      )}

      {!heroImage && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.75) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.75) 1px, transparent 1px)",
              backgroundSize: "42px 42px",
            }}
          />

          <div className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-[#c31e3b]/10 blur-[120px]" />

          <div className="pointer-events-none absolute -bottom-48 left-1/3 h-[420px] w-[420px] rounded-full bg-[#183f78]/20 blur-[100px]" />
        </>
      )}

      <div className="relative mx-auto max-w-7xl px-6 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <Link
          href="/programs"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#b8c5d8] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          All Programs
        </Link>

        {category && (
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#e5b83f]" />

            <span className="text-sm font-bold uppercase tracking-[0.28em] text-[#e5b83f]">
              {category}
            </span>
          </div>
        )}

        <h1 className="max-w-5xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          {heading}
        </h1>

        {duration && (
          <div className="mt-6 flex items-center gap-2 text-sm font-medium text-[#b8c5d8]">
            <CalendarDays className="h-4 w-4 text-[#e5b83f]" />
            <span>{duration}</span>
          </div>
        )}

        <p className="mt-6 max-w-3xl text-base leading-8 text-[#d1d9e6] sm:text-lg">
          {description}
        </p>

        {children}

        <div className="mt-10 h-px w-full max-w-4xl bg-[#1d3559]" />
      </div>
    </section>
  );
}
