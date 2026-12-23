// Contact Us now uses the PGDM admission enquiry form. Run: npm test
//
// Nothing leaves the machine: Prisma is an in-memory stand-in (installed before
// the route is imported) and global fetch is stubbed, so the API's Resend
// email path runs without any network call. Turnstile is not configured.

import { before, beforeEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";

for (const key of ["DATABASE_URL", "TURNSTILE_SECRET_KEY", "CONTACT_EMAIL"]) {
  delete process.env[key];
}
// Fake values: Resend is mocked below, so these never reach a real service.
process.env.RESEND_API_KEY = "test-key";
process.env.RESEND_FROM_EMAIL = "from@example.test";
process.env.ADMISSIONS_EMAIL = "admissions@example.test";

type Row = Record<string, unknown>;
const created: Row[] = [];
const sent: { subject: string; html: string }[] = [];

(globalThis as unknown as { prisma: unknown }).prisma = {
  admissionEnquiry: {
    async create({ data }: { data: Row }) {
      created.push(data);
      return { id: `a-${created.length}`, createdAt: new Date() };
    },
    async update() {
      return {};
    },
  },
};

// The Resend SDK sends over global fetch. Every request is answered here and
// never leaves the machine; anything other than the Resend emails endpoint
// fails the test.
globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  if (!/^https:\/\/api\.resend\.com\/emails\b/.test(url)) {
    throw new Error(`Unexpected network request in test: ${url}`);
  }
  sent.push(JSON.parse(String(init?.body ?? "{}")));
  return new Response(JSON.stringify({ id: "test-email-id" }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}) as typeof fetch;

type RouteModule = { POST: (request: Request) => Promise<Response> };
let route: RouteModule;

before(async () => {
  route = await import("../src/app/api/admission-enquiries/route");
});

beforeEach(() => {
  created.length = 0;
  sent.length = 0;
});

const valid = {
  fullName: "Test Student",
  mobile: "9876543210",
  email: "test.student@example.com",
  state: "Bihar",
  course: "PGDM",
  graduationStatus: "Graduated",
  qualifyingExam: "CAT",
  remarks: "",
  consent: true,
};

const post = (body: unknown) =>
  route.POST(
    new Request("http://localhost/api/admission-enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  );

const read = (file: string) => readFileSync(path.resolve(file), "utf8");

describe("Contact Us page uses the PGDM admission form", () => {
  test("the page renders AdmissionEnquiryForm with origin=\"contact-us\" and no old form", () => {
    const page = read("src/app/(site)/contact-us/page.tsx");
    assert.match(page, /import AdmissionEnquiryForm from "@\/components\/forms\/AdmissionEnquiryForm";/);
    assert.match(page, /<AdmissionEnquiryForm origin="contact-us" \/>/);
    assert.doesNotMatch(page, /ContactForm/);
    // Rest of the page is unchanged.
    for (const part of ["<ContactHero />", "<ContactInfo />", "<ContactMap />", 'PAGE_STRUCTURED_DATA["/contact-us"]']) {
      assert.ok(page.includes(part), part);
    }
  });

  test("PGDM Admission and the state pages still render the form without an origin", () => {
    for (const file of [
      "src/app/pgdm-admission/page.tsx",
      "src/components/bihar/BiharApply.tsx",
      "src/components/haryana/HaryanaApply.tsx",
      "src/components/state-landing/StateApply.tsx",
    ]) {
      assert.match(read(file), /<AdmissionEnquiryForm \/>/, file);
    }
  });

  test("the form sends origin only when set; Ads conversion and email/phone push are admission-only", () => {
    const form = read("src/components/forms/AdmissionEnquiryForm.tsx");
    assert.ok(form.includes("...(origin ? { origin } : {}),"));
    assert.ok(form.includes("const isAdmissionPlacement = origin === undefined;"));
    assert.ok(form.includes("if (isAdmissionPlacement && typeof ("), "Google Ads conversion guarded");
    const push = form.indexOf("window.dataLayer.push({");
    assert.ok(form.lastIndexOf("if (isAdmissionPlacement) {", push) > form.indexOf("pushLeadEvent(window, leadType)"), "email/phone push guarded");
    // No OTP anywhere in the form.
    assert.doesNotMatch(form, /otp/i);
  });
});

describe("POST /api/admission-enquiries: origin", () => {
  test("no origin: saved and emailed exactly as before", async () => {
    const response = await post(valid);
    const json = await response.json();
    assert.equal(response.status, 201);
    assert.equal(json.success, true);
    assert.equal(created.length, 1);
    assert.equal("origin" in created[0], false, "nothing new written to the database");
    assert.equal(sent.length, 1);
    assert.equal(sent[0].subject, "New Admission Enquiry — Test Student");
    assert.doesNotMatch(sent[0].html, /Submitted From/);
  });

  test('origin "contact-us": same save, email labelled Contact Us page', async () => {
    const response = await post({ ...valid, origin: "contact-us" });
    const json = await response.json();
    assert.equal(response.status, 201);
    assert.equal(json.success, true);
    assert.equal(created.length, 1);
    assert.equal("origin" in created[0], false, "no new database column");
    assert.equal(sent[0].subject, "New Admission Enquiry (Contact Us page) — Test Student");
    assert.match(sent[0].html, /Submitted From[\s\S]*?Contact Us page/);
  });

  test("unknown or malicious origin is ignored, never echoed", async () => {
    const response = await post({ ...valid, origin: "<script>alert(1)</script>" });
    assert.equal(response.status, 201);
    assert.equal(sent[0].subject, "New Admission Enquiry — Test Student");
    assert.doesNotMatch(sent[0].html, /script|Submitted From/);
  });

  test("validation is unchanged: bad mobile, bad email and missing fields are rejected and nothing is saved or sent", async () => {
    for (const body of [
      { ...valid, origin: "contact-us", mobile: "12345" },
      { ...valid, origin: "contact-us", mobile: "5876543210" },
      { ...valid, origin: "contact-us", email: "not-an-email" },
      { ...valid, origin: "contact-us", state: "" },
      { ...valid, origin: "contact-us", consent: false },
      { ...valid, origin: "contact-us", qualifyingExam: "GMAT" },
    ]) {
      const response = await post(body);
      assert.equal(response.status, 400, JSON.stringify(body));
      assert.equal((await response.json()).success, false);
    }
    assert.equal(created.length, 0);
    assert.equal(sent.length, 0);
  });
});
