// Shared types for the document-based program page content
// (src/data/pgdm-page-content.ts, src/data/pgdm-marketing-page-content.ts).

/** Text with optional bold runs and links, rendered in order. */
export type RichText = readonly (
  | string
  | { readonly text: string; readonly bold?: true; readonly href?: string }
)[];

/** First column is the row label. Any number of columns. */
export type DataTable = {
  readonly headers: readonly string[];
  readonly rows: readonly (readonly string[])[];
};
