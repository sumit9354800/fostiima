import type { CtaButton, LabelledItem } from "@/data/haryana-landing-content";

// Shape of the content for the state landing pages built with the components
// in this folder (Uttar Pradesh and Madhya Pradesh). Each page keeps its own
// content in its own data file (src/data/up-landing-content.ts,
// src/data/mp-landing-content.ts); these components only lay it out, after
// the Haryana and Bihar landing-page designs. They hold no state-specific text.

export type { CtaButton, LabelledItem };

/** A sentence with one internal link inside it: before + link + after. */
export type LinkedText = { before: string; link: string; after: string; href: string };

/** Plain text, or text with one internal link. */
export type RichText = string | LinkedText;

/** A run of text; parts with an href are rendered as links. */
export type TextPart = { text: string; href?: string };

export type StateEyebrows = {
  why: string;
  compare: string;
  programme: string;
  approvals: string;
  admission: string;
  fees: string;
  placements: string;
  travel: string;
  stay: string;
  faq: string;
  enquiry: string;
};

export type StateFaqItem = { id: string; question: string; answer: string };

export type StateLandingContent = {
  /** Short page key used in element ids ("up", "mp"). */
  key: string;
  path: string;
  seo: { title: string; description: string };
  eyebrows: StateEyebrows;
  hero: {
    h1: string;
    /** Word(s) in the H1 shown in red; the heading text is not changed. */
    accent: string;
    intro: string;
    buttons: CtaButton[];
    /** The campus address from the programme section, repeated in the hero's bottom row. */
    address: string;
  };
  routeMap: {
    /** The starting cities of the page's own travel table, in table order. */
    cities: string[];
    /** Ways of travel named in the page's own travel table. */
    modes: string[];
    title: string;
    description: string;
  };
  why: { heading: string; intro: string; points: LabelledItem[]; outro?: string };
  compare: { heading: string; intro: string; checks: LabelledItem[]; outro?: string; buttons: CtaButton[] };
  programme: {
    heading: string;
    intro: string;
    specialisations: { label: string; parts: TextPart[] };
    facts: LabelledItem[];
    curriculum: RichText;
    image: { src: string; width: number; height: number; alt: string };
  };
  approvals: {
    heading: string;
    intro: string;
    items: { label: string; text: RichText }[];
    /** A closing line, if the document has one. */
    closing?: string;
  };
  admission: {
    heading: string;
    intro: string;
    steps: LabelledItem[];
    /** Lines the document places between the steps and the documents list. */
    afterSteps?: string[];
    documentsHeading: string;
    /** A line the document places between the documents heading and the list. */
    documentsIntro?: string;
    documents: string[];
    /** Lines the DOCX places after the documents list. */
    notes?: string[];
    buttons: CtaButton[];
  };
  fees: {
    heading: string;
    intro: RichText;
    /** A line the DOCX places between the intro and the table. */
    beforeTable?: string;
    table: {
      columns: [string, string];
      rows: [string, string][];
      /** Which column holds the amounts (default 1, the second). */
      amountColumn?: 0 | 1;
      /**
       * The total, when the document gives it as a line after the table rows
       * ("Total amount: …"). It is shown as the table's last, highlighted,
       * full-width row. Without it, the first row is the total (as on the
       * Uttar Pradesh page).
       */
      total?: { label: string; amount: string };
    };
    inclusions?: string;
    /** Labelled paragraphs or lists (loans, scholarships), in document order. */
    cards: { label: string; text?: string; points?: string[] }[];
  };
  placements: {
    heading: string;
    intro: string;
    figures: { label: string; value: string }[];
    /** Label of the figure shown large in the banner. */
    highlight: string;
    recruiters: { label?: string; text: string };
    /** Labelled lines the document places after the recruiters. */
    afterRecruiters?: LabelledItem[];
    /** The report sentence, if the document has one beside the button. */
    report?: RichText;
    buttons: CtaButton[];
  };
  travel: {
    heading: string;
    intro: string;
    /** Column names of the DOCX table. A third (time) column is shown only when the rows have times. */
    columns: string[];
    rows: { from: string; route: string; time?: string }[];
    nearCampus: { label?: string; text: string };
  };
  /** Options with a label are shown as label and text; options without one as text only. */
  stay: { heading: string; intro: string; options: { label?: string; text: string }[]; outro?: string; buttons: CtaButton[] };
  faq: { heading: string; items: StateFaqItem[] };
  /** Buttons only if the DOCX gives any for this section. */
  enquiry: { heading: string; text: string; buttons?: CtaButton[] };
};
