import type { Metadata } from "next";
import {
  SITE_URL,
  SITE_NAME,
  PRIMARY_PHONE,
  PRIMARY_EMAIL,
  SOCIAL_LINKS,
} from "@/lib/constants/site";

// ─────────────────────────────────────────
// Structured data (JSON-LD) for Google Search
// Validate at https://search.google.com/test/rich-results
// ─────────────────────────────────────────

type JsonLdObject = Record<string, unknown>;

export function JsonLd({ data }: { data: JsonLdObject | JsonLdObject[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

const ORG_ID = `${SITE_URL}/#organization`;

const CENTRES = [
  {
    id: "sakchi",
    name: "MIITJEE Sakchi (Main Centre)",
    streetAddress: "H.No 40, SNP Area, Near Sakchi Golchakkar, Sakchi",
    locality: "Jamshedpur",
    postalCode: "831001",
  },
  {
    id: "sundarnagar",
    name: "MIITJEE Sundarnagar Centre",
    streetAddress: "Little Heart School, Sundarnagar",
    locality: "Jamshedpur",
    postalCode: "832111",
  },
  {
    id: "baridih",
    name: "MIITJEE Baridih Centre",
    streetAddress: "Sai Saraswati English School, Baridih",
    locality: "Jamshedpur",
    postalCode: "831019",
  },
  {
    id: "ranchi",
    name: "MIITJEE Ranchi Centre",
    streetAddress: "102, Hari Om Tower, Lalpur",
    locality: "Ranchi",
    postalCode: "834001",
  },
];

function postalAddress(c: (typeof CENTRES)[number]) {
  return {
    "@type": "PostalAddress",
    streetAddress: c.streetAddress,
    addressLocality: c.locality,
    addressRegion: "Jharkhand",
    postalCode: c.postalCode,
    addressCountry: "IN",
  };
}

/** Site-wide: the institute + its local centres (rendered in the root layout). */
export function organizationJsonLd(): JsonLdObject[] {
  const main = CENTRES[0];
  return [
    {
      "@context": "https://schema.org",
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "@id": ORG_ID,
      name: SITE_NAME,
      alternateName: ["MIITJEE Classes", "MIITJEE Jamshedpur"],
      url: SITE_URL,
      logo: `${SITE_URL}/icon-512.png`,
      image: `${SITE_URL}/opengraph-image`,
      description:
        "MIITJEE is a JEE (Main & Advanced), NEET and Foundation coaching institute in Jamshedpur, Jharkhand, established in 2001, with centres in Sakchi, Sundarnagar, Baridih and Ranchi.",
      foundingDate: "2001",
      telephone: PRIMARY_PHONE,
      email: PRIMARY_EMAIL,
      priceRange: "₹₹",
      address: postalAddress(main),
      areaServed: [
        { "@type": "City", name: "Jamshedpur" },
        { "@type": "City", name: "Ranchi" },
        { "@type": "State", name: "Jharkhand" },
      ],
      sameAs: Object.values(SOCIAL_LINKS),
      knowsAbout: [
        "IIT JEE Main coaching",
        "JEE Advanced coaching",
        "NEET coaching",
        "Foundation coaching",
        "Olympiad preparation",
      ],
      department: CENTRES.slice(1).map((c) => ({
        "@type": "EducationalOrganization",
        "@id": `${SITE_URL}/branches#${c.id}`,
        name: c.name,
        telephone: PRIMARY_PHONE,
        address: postalAddress(c),
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "en-IN",
      publisher: { "@id": ORG_ID },
    },
  ];
}

export function faqJsonLd(items: { q: string; a: string }[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function breadcrumbJsonLd(
  crumbs: { name: string; path: string }[]
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  };
}

/** Per-page metadata: title, description, canonical URL and social tags. */
export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: opts.path,
      type: "website",
      locale: "en_IN",
      siteName: SITE_NAME,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: opts.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: ["/opengraph-image"],
    },
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
