import type { APIRoute } from "astro";
import { site } from "@/content/site";

// A plain summary for AI assistants. Built from site.ts, so the hours and fee
// follow what Melissa changes in the editor.
const { address: a, therapist: t, phone, booking, profiles } = site;
const hours = site.hours.map((h) => `${h.days} ${h.display}`).join("; ");

const body = `# ${site.name}

> ${site.name} is the private therapy practice of ${t.name}, ${t.credentials} (${t.license}), in Metairie, Louisiana. Therapy in person in Metairie and by telehealth anywhere in Louisiana, for teens 13 and up and adults. Louisiana clients only.

- Focus: trauma and PTSD, sexual abuse, grief, anxiety and panic attacks, and relationship issues (individual sessions, not couples therapy). Also depression and life transitions.
- Approaches: EMDR (EMDR-trained), CBT, and Solution-Focused Therapy, guided by the Re-Frame Method: Notice, Understand, Re-Frame, Respond, Repeat.
- Sessions: ${site.sessionLength}. ${site.fee.price} per session, sliding scale if eligible. In-network with many plans, billed through Headway.
- Getting started: a free 15-minute consultation, booked at ${booking.url} or by text at ${phone.display}.
- Office: ${a.street}, ${a.city}, ${a.region} ${a.postalCode}. Text or phone: ${phone.display}. Texting is preferred; callers should leave a message. Email: ${site.email}
- Hours: ${hours}.
- Social: Instagram (${profiles.instagram}), Facebook (${profiles.facebook})
- Not a crisis service. In a crisis, call 911, call or text 988, or call CopeLine at 211.

## Pages

- [About Melissa](${site.url}/about)
- [My approach: the Re-Frame Method and what to expect](${site.url}/about#approach)
- [What I Help With](${site.url}/what-i-help-with)
- [Your First Session](${site.url}/first-session)
- [Fees & Insurance](${site.url}/fees-insurance)
- [FAQ](${site.url}/faq)
- [Contact](${site.url}/contact)
`;

export const GET: APIRoute = () => new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
