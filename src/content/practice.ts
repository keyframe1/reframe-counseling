// The facts and wording Melissa edits herself at /keystatic. Each JSON file is
// one screen in the editor (keystatic.config.ts) and is checked here at build
// time. If a check fails the build stops, and the live site stays as it was.

import { z } from "astro/zod";
import aboutJson from "./practice/about.json" with { type: "json" };
import contactJson from "./practice/contact.json" with { type: "json" };
import feesJson from "./practice/fees.json" with { type: "json" };
import homeJson from "./practice/home.json" with { type: "json" };
import hoursJson from "./practice/hours.json" with { type: "json" };
import insuranceJson from "./practice/insurance.json" with { type: "json" };

const text = z.string().trim().min(1);

// --- Hours --------------------------------------------------------------------

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
type Day = (typeof DAYS)[number];

const time = z.union([z.literal("closed"), z.string().regex(/^\d{2}:\d{2}$/)]);
const day = z.object({ opens: time, closes: time });
const week = z
  .object({ monday: day, tuesday: day, wednesday: day, thursday: day, friday: day, saturday: day, sunday: day })
  .parse(hoursJson);

export type Hours = { days: string; schemaDays: Day[]; opens: string; closes: string; display: string };

// "15:00" becomes "3 PM", "09:30" becomes "9:30 AM".
function clock(value: string): string {
  const [h = 0, m = 0] = value.split(":").map(Number);
  const minutes = m ? `:${String(m).padStart(2, "0")}` : "";
  return `${h % 12 || 12}${minutes} ${h < 12 ? "AM" : "PM"}`;
}

const list = new Intl.ListFormat("en-US", { type: "conjunction" });

// Days with the same hours share a line, in the order they first come up.
function groupHours(): Hours[] {
  const groups = new Map<string, { schemaDays: Day[]; opens: string; closes: string }>();
  for (const name of DAYS) {
    const { opens, closes } = week[name.toLowerCase() as Lowercase<Day>];
    // Closed in either box means closed that day.
    if (opens === "closed" || closes === "closed") continue;
    if (closes <= opens) {
      throw new Error(`Hours: ${name} closes at ${clock(closes)}, which isn't after it opens at ${clock(opens)}.`);
    }
    const key = `${opens}-${closes}`;
    const group = groups.get(key) ?? { schemaDays: [], opens, closes };
    group.schemaDays.push(name);
    groups.set(key, group);
  }
  if (groups.size === 0) throw new Error("Hours: every day is closed.");
  return [...groups.values()].map((g) => ({
    ...g,
    days: list.format(g.schemaDays),
    display: `${clock(g.opens)} to ${clock(g.closes)}`,
  }));
}

export const hours: readonly Hours[] = groupHours();

// --- Fees and insurance -------------------------------------------------------

export const fees = z
  .object({ amount: z.number().int().positive(), payment: text, cancellation: text, insuranceNote: text })
  .parse(feesJson);

export const insurance: readonly string[] = z.object({ plans: z.array(text).min(1) }).parse(insuranceJson).plans;

// --- Wording, shown with <Copy name="..." /> ----------------------------------

const home = z.object({ intro: text, welcome: text }).parse(homeJson);
const about = z.object({ intro: text, bio: text }).parse(aboutJson);
const contact = z.object({ intro: text }).parse(contactJson);

export const wording = {
  homeIntro: home.intro,
  homeWelcome: home.welcome,
  aboutIntro: about.intro,
  aboutBio: about.bio,
  contactIntro: contact.intro,
  insuranceNote: fees.insuranceNote,
  payment: fees.payment,
  cancellation: fees.cancellation,
} as const;

export type WordingKey = keyof typeof wording;

// Curly quotes and ellipses, as Astro does for the MDX pages.
export function typographic(value: string): string {
  return value
    .replace(/\.\.\./g, "…")
    .replace(/(^|[\s([“])'/g, "$1‘")
    .replace(/'/g, "’")
    .replace(/(^|[\s([‘])"/g, "$1“")
    .replace(/"/g, "”");
}
