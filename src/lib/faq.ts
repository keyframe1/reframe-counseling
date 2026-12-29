import { wording, type WordingKey } from "@/content/practice";
import { site } from "@/content/site";

export type FaqItem = { q: string; a: string };

// Facts that MDX components render, so the schema text matches the page.
const componentText: Record<string, string> = {
  LicensingBoard: site.licensingBoard,
  CrisisText: site.crisis.full,
  Phone: site.phone.display,
  TextLink: site.phone.display,
  Email: site.email,
  Fee: site.fee.price,
  Address: `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`,
};

function toPlainText(mdx: string): string {
  return mdx
    .replace(/<Copy name="(\w+)"[^>]*\/>/g, (_m, name: string) => wording[name as WordingKey] ?? "")
    .replace(/<(\w+)(?:\s[^>]*?)?\s*\/>/g, (_m, name: string) => componentText[name] ?? "")
    .replace(/<\/?[A-Za-z][^>]*>/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

// Reads the FAQ page's MDX: each "## " heading is a question, the text under it is the answer.
export function parseFaq(body: string): FaqItem[] {
  const items: FaqItem[] = [];
  let q: string | null = null;
  let lines: string[] = [];

  const flush = (): void => {
    if (q) {
      const a = toPlainText(lines.join("\n"));
      if (a) items.push({ q, a });
    }
  };

  for (const line of body.split(/\r?\n/)) {
    const heading = /^##\s+(.+)$/.exec(line);
    if (heading?.[1]) {
      flush();
      q = heading[1].trim();
      lines = [];
    } else if (q) {
      lines.push(line);
    }
  }
  flush();
  return items;
}
