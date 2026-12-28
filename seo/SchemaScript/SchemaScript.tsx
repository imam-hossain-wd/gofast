import { SiteConfig } from "@/config/siteConfig";
import { getServicesNameSlug } from "@/utils/getServicesNameSlug";

const RESPONSE_TIME = "5–30 minutes";
const FOUNDED_YEAR = String(SiteConfig.founded ?? "2022");
const SHORT_NAME = "Mekfast";

export default function SchemaScript() {
  const services = getServicesNameSlug();

  const getImageUrl = (imagePath: string) => {
    if (!imagePath || imagePath === "/") return `${SiteConfig.url}/ogImage.png`;
    return imagePath.startsWith("http")
      ? imagePath
      : `${SiteConfig.url}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`;
  };

  const phone = SiteConfig.phoneNumber || SiteConfig.displayNumber;
  const lat = Number.parseFloat(SiteConfig.GMB.latitude);
  const lng = Number.parseFloat(SiteConfig.GMB.longitude);
  const sameAs = SiteConfig.socialLinks
    .map((s) => s.href)
    .filter(
      (href) =>
        href &&
        href.trim().length > 0 &&
        !href.endsWith(".com/") &&
        href !== "https://www.youtube.com"
    );

  const areaServed = [
    {
      "@type": "City",
      name: SiteConfig.city,
      sameAs: "https://en.wikipedia.org/wiki/Dubai",
    },
    ...SiteConfig.serviceAreas.map((area) => ({
      "@type": "AdministrativeArea",
      name: `${area.name}, ${SiteConfig.city}`,
    })),
  ];

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["AutoRepair", "LocalBusiness"],
        "@id": `${SiteConfig.url}/#business`,
        name: SiteConfig.brandName,
        alternateName: SHORT_NAME,
        description:
          "Mekfast Car Repair Auto Mechanic delivers 24/7 doorstep car repair and maintenance service across Dubai. Certified mechanics, transparent pricing, and a 5–30 minute response time — wherever your car breaks down, we come to you.",
        url: SiteConfig.url,
        telephone: phone,
        email: SiteConfig.email,
        priceRange: "$$",
        currenciesAccepted: "AED",
        paymentAccepted: "Cash, Credit Card, Debit Card, Online Transfer, Apple Pay",
        foundingDate: FOUNDED_YEAR,
        image: getImageUrl(SiteConfig.ogImage),
        logo: `${SiteConfig.url}/logo.png`,
        hasMap: SiteConfig.GMB?.mapsLink,
        sameAs,
        address: {
          "@type": "PostalAddress",
          streetAddress: SiteConfig.location,
          addressLocality: SiteConfig.city,
          addressRegion: SiteConfig.city,
          addressCountry: SiteConfig.country === "UAE" ? "AE" : SiteConfig.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: lat,
          longitude: lng,
        },
        openingHoursSpecification: SiteConfig.operatingHours.map((item) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: `https://schema.org/${item.day}`,
          opens: "00:00",
          closes: "23:59",
        })),
        areaServed,
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5.0",
          bestRating: "5",
          ratingCount: "50",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Mobile Car Repair Services",
          itemListElement: (services || []).map((service, index) => ({
            "@type": "Offer",
            position: index + 1,
            itemOffered: {
              "@type": "Service",
              "@id": `${SiteConfig.url}/services/${service.slug}#service`,
              name: service.name,
              url: `${SiteConfig.url}/services/${service.slug}`,
              description: `${service.name} in Dubai — certified onsite mobile mechanic, ${RESPONSE_TIME} response, 24/7, genuine parts, transparent pricing.`,
              provider: {
                "@id": `${SiteConfig.url}/#business`,
              },
              areaServed,
              offers: {
                "@type": "Offer",
                availability: "https://schema.org/InStock",
                priceCurrency: "AED",
                url: `${SiteConfig.url}/services/${service.slug}`,
              },
            },
          })),
        },
      },
      {
        "@type": "Organization",
        "@id": `${SiteConfig.url}/#organization`,
        name: SiteConfig.brandName,
        url: SiteConfig.url,
        logo: `${SiteConfig.url}/logo.png`,
        founder: {
          "@type": "Person",
          name: SiteConfig.authorName.trim(),
        },
        foundingDate: FOUNDED_YEAR,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: phone,
          contactType: "customer service",
          areaServed: "AE",
          availableLanguage: ["en", "ar"],
        },
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${SiteConfig.url}/#website`,
        url: SiteConfig.url,
        name: SiteConfig.brandName,
        publisher: {
          "@id": `${SiteConfig.url}/#organization`,
        },
        inLanguage: "en-AE",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}