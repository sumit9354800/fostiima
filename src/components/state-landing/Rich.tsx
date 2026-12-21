import Link from "next/link";
import { Fragment } from "react";

import { TEXT_LINK } from "@/components/haryana/HaryanaUi";
import type { RichText, TextPart } from "@/components/state-landing/types";

/** Renders plain text, or text with one internal link, exactly as given. */
export function Rich({ value }: { value: RichText }) {
  if (typeof value === "string") return <>{value}</>;
  return (
    <>
      {value.before}
      <Link href={value.href} className={TEXT_LINK}>
        {value.link}
      </Link>
      {value.after}
    </>
  );
}

/** Renders a run of text parts; parts with an href become links. */
export function Parts({ parts }: { parts: TextPart[] }) {
  return (
    <>
      {parts.map((part, index) =>
        part.href ? (
          <Link key={index} href={part.href} className={TEXT_LINK}>
            {part.text}
          </Link>
        ) : (
          <Fragment key={index}>{part.text}</Fragment>
        ),
      )}
    </>
  );
}

/** The text of a RichText value, for checks and plain-text uses. */
export function richToText(value: RichText): string {
  return typeof value === "string" ? value : `${value.before}${value.link}${value.after}`;
}
