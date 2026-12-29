// Single source for facts that appear on more than one page.
// Change a fact here, never in page copy. Must match Google Business Profile,
// Psychology Today and Headway exactly (name, address, phone).

export const site = {
  name: "Re-Frame Counseling",
  url: "https://re-framecounseling.com",
  therapist: {
    name: "Melissa Robles",
    credentials: "M.Ed., LPC",
    title: "Licensed Professional Counselor",
    license: "Louisiana License #7818",
    education: [
      "B.S., Loyola University New Orleans",
      "M.Ed. in Counseling, University of New Orleans, 2018",
    ],
  },
  phone: { display: "(504) 613-0063", tel: "+15046130063" },
  // Texting is how she prefers to be reached (Dec 20, 2026).
  contact: {
    text: "Text",
    call: "If you call, please leave a message. I’m usually in session.",
    privacy: "Please don’t text health details, because texts aren’t secure.",
  },
  // The quick exit. The address is also in public/exit.js, which can't import this.
  exit: { label: "Leave this site", url: "https://www.weather.gov/" },
  email: "Melissa@Re-FrameCounseling.com",
  address: {
    street: "3200 N. Turnbull Dr.",
    city: "Metairie",
    region: "LA",
    postalCode: "70002",
    country: "US",
  },
  hours: [
    { days: "Monday, Wednesday, and Friday", schemaDays: ["Monday", "Wednesday", "Friday"], opens: "09:00", closes: "15:00", display: "9 AM to 3 PM" },
    { days: "Tuesday and Thursday", schemaDays: ["Tuesday", "Thursday"], opens: "13:00", closes: "20:00", display: "1 PM to 8 PM" },
  ],
  serviceArea: "In person in Metairie (New Orleans metro) and by telehealth anywhere in Louisiana",
  sessionLength: "60 minutes",
  fee: { amount: 150, display: "$150 per 60-minute session" },
  booking: {
    label: "Book a free consultation",
    // Visually hidden inside every Book link, so screen readers hear that it leaves the site.
    leaves: "(opens Headway)",
    // Opens Headway's free-consultation time picker directly (not just her profile).
    url: "https://care.headway.co/providers/melissa-robles/book?type=INTAKE_CALL",
    note: "Free 15-minute consultation",
    // The closing band's line, taken word for word from the copy (Home and FAQ).
    invite: "Start with a free 15-minute consultation.",
  },
  profiles: {
    psychologyToday: "https://www.psychologytoday.com/us/therapists/melissa-robles-metairie-la/1578952",
    headway: "https://care.headway.co/providers/melissa-robles",
    instagram: "https://www.instagram.com/re.frame.counseling/",
    facebook: "https://www.facebook.com/p/Re-Frame-Counseling-61596638057892/",
  },
  licensingBoard:
    "Louisiana LPC Board of Examiners, 11410 Lake Sherwood Ave., Suite A, Baton Rouge, LA 70809, (225) 295-8444",
  crisis: {
    short: "In crisis? Call or text 988, any time.",
    full:
      "Re-Frame Counseling is not a crisis service, and email and messages are not monitored around the clock. If you’re in crisis or thinking about harming yourself, call 911, call or text 988 to reach the Suicide and Crisis Lifeline, call CopeLine at 211, or go to your nearest emergency room.",
  },
  // Blue Cross Blue Shield plans stay off until her credentialing clears
  // (expected end of February 2027). No Medicare or Medicaid.
  insurance: [
    "Aetna",
    "Anthem",
    "Anthem EAP - Expanded",
    "Carelon Behavioral Health",
    "Cigna and Evernorth",
    "Curative",
    "Optum",
    "Oscar Health",
    "Oxford",
    "Providence Health Plan",
    "Quest Behavioral Health",
    "UnitedHealthcare UHC | UBH",
  ],
} as const;

export type PageEntry = {
  slug: string;
  nav: string;
  title: string;
  description: string;
  // header: main nav. footer: footer links. none: linked elsewhere (Home is the logo).
  placement: "header" | "footer" | "none";
  launch: boolean;
};

// Titles stay under about 60 characters, descriptions under about 155.
export const pages: readonly PageEntry[] = [
  { slug: "/", nav: "Home", placement: "none", launch: true,
    title: "Therapy in Metairie, LA | Re-Frame Counseling",
    description: "Melissa Robles, M.Ed., LPC, is EMDR-trained and helps teens and adults with trauma, sexual abuse, grief, anxiety and relationship issues in Metairie and across Louisiana." },
  { slug: "/about", nav: "About", placement: "header", launch: true,
    title: "About Melissa Robles, M.Ed., LPC | Re-Frame Counseling",
    description: "Licensed Professional Counselor in Louisiana, born and raised in the New Orleans area. Her background, the Re-Frame Method and what to expect." },
  { slug: "/what-i-help-with", nav: "What I Help With", placement: "header", launch: true,
    title: "Trauma, Anxiety, Grief and More | Re-Frame Counseling",
    description: "Therapy for trauma and PTSD, sexual abuse, grief, anxiety, relationship issues, depression and life transitions in Metairie, LA." },
  { slug: "/fees-insurance", nav: "Fees & Insurance", placement: "header", launch: true,
    title: "Fees & Insurance | Re-Frame Counseling",
    description: "$150 per 60-minute session, a sliding scale if eligible, and in-network with Aetna, Anthem, Cigna, Optum, UnitedHealthcare and more." },
  { slug: "/contact", nav: "Contact", placement: "header", launch: true,
    title: "Contact | Re-Frame Counseling, Metairie",
    description: "Text (504) 613-0063, email, or book a free 15-minute consultation. Office at 3200 N. Turnbull Dr., Metairie, LA 70002." },
  { slug: "/faq", nav: "FAQ", placement: "footer", launch: true,
    title: "FAQ | Re-Frame Counseling",
    description: "Who Melissa sees, licensing, cost, cancellations, EMDR, telehealth, confidentiality, and what to do in a crisis." },
  { slug: "/first-session", nav: "Your First Session", placement: "footer", launch: true,
    title: "Your First Session | Re-Frame Counseling",
    description: "What happens before, during and after your first 60-minute session, in person in Metairie or by telehealth anywhere in Louisiana." },
  { slug: "/intake", nav: "Intake Paperwork", placement: "footer", launch: true,
    title: "Intake Paperwork | Re-Frame Counseling",
    description: "What the intake packet covers and how to complete it before your first session." },
  { slug: "/privacy", nav: "Privacy & HIPAA", placement: "footer", launch: true,
    title: "Privacy & HIPAA | Re-Frame Counseling",
    description: "How your health information is used and protected, the limits of confidentiality, and your rights under HIPAA." },
  // Hold until the file and the mailing-list form exist.
  { slug: "/free-resource", nav: "Free Resource", placement: "footer", launch: false,
    title: "Between Here & What’s Next | Re-Frame Counseling",
    description: "A free guided resource for life transitions, grounded in the Re-Frame Method." },
  { slug: "/resources", nav: "Resources", placement: "footer", launch: false,
    title: "Resources | Re-Frame Counseling",
    description: "Join the mailing list for worksheets and practices for anxiety, trauma, grief, life transitions and communication." },
];
