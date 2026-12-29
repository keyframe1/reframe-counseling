// The editor at /keystatic, where Melissa changes her hours, fees, insurance
// list and some wording. Each singleton is one screen and saves one JSON file in
// src/content/practice/, which src/content/practice.ts reads and checks.
//
// Only what's listed here can be edited. The crisis line, privacy wording, Good
// Faith Estimate, license, method wording and contact details stay in code.

import { config, fields, singleton } from "@keystatic/core";

// Team and project names in Keystatic Cloud (keystatic.cloud). Not a secret.
const CLOUD_PROJECT = "re-frame-counseling/website";

// Rules from CLAUDE.md that are easy to break by accident. The editor shows the
// message under the box and won't save until it's fixed.
const notCertified = {
  regex: /^(?![\s\S]*\bcertified\b)/i,
  message: "Please write “EMDR-trained” instead of “certified”. If you need the word for something else, ask Anthony.",
};
// Remove the Blue Cross part once her credentialing clears (expected end of February 2027).
const planNotYet = {
  regex: /^(?!.*(blue\s*cross|blue\s*shield|bcbs|medicare|medicaid))/i,
  message: "Blue Cross Blue Shield waits until your credentialing clears, and you don't take Medicare or Medicaid. Ask Anthony if that has changed.",
};

const wording = (label: string, description: string, max: number) =>
  fields.text({
    label,
    description,
    multiline: true,
    validation: { isRequired: true, length: { min: 1, max }, pattern: notCertified },
  });

// Half-hour steps from 6 AM to 10 PM, plus Closed.
const times = Array.from({ length: 33 }, (_, i) => {
  const h = 6 + Math.floor(i / 2);
  const m = i % 2 ? "30" : "00";
  return { value: `${String(h).padStart(2, "0")}:${m}`, label: `${h % 12 || 12}:${m} ${h < 12 ? "AM" : "PM"}` };
});
const timeOptions = [{ value: "closed", label: "Closed" }, ...times];

const day = (label: string) =>
  fields.object(
    {
      opens: fields.select({ label: "Opens", options: timeOptions, defaultValue: "closed" }),
      closes: fields.select({ label: "Closes", options: timeOptions, defaultValue: "closed" }),
    },
    { label, layout: [6, 6] },
  );

const site = "https://re-framecounseling.com";

export default config({
  storage: import.meta.env.DEV ? { kind: "local" } : { kind: "cloud" },
  cloud: { project: CLOUD_PROJECT },
  ui: {
    brand: { name: "Re-Frame Counseling" },
    navigation: {
      Practice: ["hours", "fees", "insurance"],
      Wording: ["home", "about", "contact"],
    },
  },
  singletons: {
    hours: singleton({
      label: "Hours",
      path: "src/content/practice/hours",
      format: { data: "json" },
      previewUrl: `${site}/contact`,
      schema: {
        monday: day("Monday"),
        tuesday: day("Tuesday"),
        wednesday: day("Wednesday"),
        thursday: day("Thursday"),
        friday: day("Friday"),
        saturday: day("Saturday"),
        sunday: day("Sunday"),
      },
    }),
    fees: singleton({
      label: "Fees and payment",
      path: "src/content/practice/fees",
      format: { data: "json" },
      previewUrl: `${site}/fees-insurance`,
      schema: {
        amount: fields.integer({
          label: "Fee for a 60-minute session",
          description: "Whole dollars, numbers only. It updates everywhere the fee appears.",
          validation: { isRequired: true, min: 1, max: 1000 },
        }),
        payment: wording("How payment works", "Fees & Insurance page, under Payment.", 600),
        cancellation: wording("Cancellation policy", "Fees & Insurance page and the FAQ.", 400),
        insuranceNote: wording("Above the insurance list", "Fees & Insurance page, just before the list of plans.", 400),
      },
    }),
    insurance: singleton({
      label: "Insurance plans",
      path: "src/content/practice/insurance",
      format: { data: "json" },
      previewUrl: `${site}/fees-insurance`,
      schema: {
        plans: fields.array(
          fields.text({
            label: "Plan name",
            description: "As it appears in Headway. Only add a plan once you're in-network.",
            validation: { isRequired: true, length: { min: 1, max: 80 }, pattern: planNotYet },
          }),
          {
            label: "Plans you accept",
            description: "Shown on the Fees & Insurance page in this order.",
            itemLabel: (item) => item.value || "New plan",
            validation: { length: { min: 1 } },
          },
        ),
      },
    }),
    home: singleton({
      label: "Home page",
      path: "src/content/practice/home",
      format: { data: "json" },
      previewUrl: site,
      schema: {
        intro: wording("Line under the main heading", "Keep it to a sentence or two.", 300),
        welcome: wording("Welcome paragraph", "The first paragraph below the photo.", 900),
      },
    }),
    about: singleton({
      label: "About page",
      path: "src/content/practice/about",
      format: { data: "json" },
      previewUrl: `${site}/about`,
      schema: {
        intro: wording("Introduction", "The paragraph beside your photo.", 700),
        bio: wording("Your story", "Leave a blank line between paragraphs.", 6000),
      },
    }),
    contact: singleton({
      label: "Contact page",
      path: "src/content/practice/contact",
      format: { data: "json" },
      previewUrl: `${site}/contact`,
      schema: {
        intro: wording("Introduction", "The paragraph under the heading.", 500),
      },
    }),
  },
});
