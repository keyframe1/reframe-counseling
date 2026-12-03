import { site } from "@/content/site";

// JSON-LD for the root layout. Render with:
// <script type="application/ld+json" set:html={JSON.stringify(practiceSchema())} />

type JsonLd = Record<string, unknown>;

export function practiceSchema(): JsonLd {
  const practiceId = `${site.url}/#practice`;
  const personId = `${site.url}/#melissa`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalBusiness",
        "@id": practiceId,
        name: site.name,
        url: site.url,
        telephone: site.phone.tel,
        email: site.email,
        priceRange: `$${site.fee.amount}`,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        },
        areaServed: { "@type": "State", name: "Louisiana" },
        openingHoursSpecification: site.hours.map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.schemaDays,
          opens: h.opens,
          closes: h.closes,
        })),
        founder: { "@id": personId },
        sameAs: [
          site.profiles.psychologyToday,
          site.profiles.headway,
          site.profiles.instagram,
          site.profiles.facebook,
        ],
      },
      {
        "@type": "Person",
        "@id": personId,
        name: site.therapist.name,
        honorificSuffix: site.therapist.credentials,
        jobTitle: site.therapist.title,
        worksFor: { "@id": practiceId },
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "Loyola University New Orleans" },
          { "@type": "CollegeOrUniversity", name: "University of New Orleans" },
        ],
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "license",
          name: `${site.therapist.title}, ${site.therapist.license}`,
        },
        sameAs: [site.profiles.psychologyToday],
      },
    ],
  };
}

// For /faq: pass the question and answer pairs parsed from the FAQ page content.
export function faqSchema(items: ReadonlyArray<{ q: string; a: string }>): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}
