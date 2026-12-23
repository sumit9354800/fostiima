// Admin blog editor: a cover image is required to publish, not to save a
// draft. Run: npm test

import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";

import {
  COVER_IMAGE_REQUIRED_MESSAGE,
  getCoverImageError,
} from "@/lib/blog-editor-validation";

const COVER = "https://bdaddtyz0jzeqxij.public.blob.vercel-storage.com/blog/images/example.webp";
const read = (file: string) => readFileSync(path.resolve(file), "utf8");

describe("cover image rule", () => {
  test("draft without a cover image can be saved", () => {
    assert.equal(getCoverImageError("draft", ""), null);
    assert.equal(getCoverImageError("draft", "   "), null);
  });

  test("draft with a cover image can be saved", () => {
    assert.equal(getCoverImageError("draft", COVER), null);
  });

  test("publishing without a cover image is blocked with the existing message", () => {
    assert.equal(COVER_IMAGE_REQUIRED_MESSAGE, "Cover image is required.");
    assert.equal(getCoverImageError("published", ""), "Cover image is required.");
    assert.equal(getCoverImageError("published", "   "), "Cover image is required.");
  });

  test("publishing with a cover image is allowed", () => {
    assert.equal(getCoverImageError("published", COVER), null);
  });
});

describe("BlogEditor uses the rule", () => {
  const editor = read("src/components/admin/blog/BlogEditor.tsx");

  test("the save handler checks the cover through getCoverImageError(form.status, form.coverImage)", () => {
    const handler = editor.indexOf("const handleSubmit = async");
    const check = editor.indexOf("getCoverImageError(form.status, form.coverImage)");
    const request = editor.indexOf("const payload = {", handler);
    assert.ok(handler > 0 && check > handler && request > check, "checked inside the submit handler, before the request");
  });

  test("no other unconditional cover-image check remains", () => {
    assert.doesNotMatch(editor, /if \(!form\.coverImage\.trim\(\)\)/);
    assert.equal(editor.split('"Cover image is required."').length - 1, 0, "message comes only from the shared rule");
  });

  test("the other required fields are unchanged", () => {
    for (const message of ["Title is required.", "Slug is required.", "Excerpt is required.", "Category is required."]) {
      assert.ok(editor.includes(`alert("${message}")`), message);
    }
  });
});

describe("server save routes are unchanged", () => {
  for (const file of ["src/app/api/admin/blog/route.ts", "src/app/api/admin/blog/[id]/route.ts"]) {
    test(`${file}: still requires an Admin session; empty cover is stored as ""`, () => {
      const route = read(file);
      assert.ok(route.includes("await requireSession()"), "session check");
      assert.ok(route.includes('{ error: "Unauthorized" }'), "401 on no session");
      assert.ok(route.includes('coverImage: coverImage?.trim() || "",'), "empty cover stored as empty string");
    });
  }
});
