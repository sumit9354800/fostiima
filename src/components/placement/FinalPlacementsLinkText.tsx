import Link from "next/link";

import { FINAL_PLACEMENTS_LINK } from "@/data/placement-page-content";

/** Renders `text` with the words "Final Placements page" linked to that page, as the DOCX asks. */
export default function FinalPlacementsLinkText({ text, linkClassName }: { text: string; linkClassName: string }) {
  if (!text.includes(FINAL_PLACEMENTS_LINK.text)) return text;

  const [before, after] = text.split(FINAL_PLACEMENTS_LINK.text);

  return (
    <>
      {before}
      <Link href={FINAL_PLACEMENTS_LINK.href} className={linkClassName}>
        {FINAL_PLACEMENTS_LINK.text}
      </Link>
      {after}
    </>
  );
}
