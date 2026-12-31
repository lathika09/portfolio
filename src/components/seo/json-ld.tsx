import { siteConfig } from "@/data/experience";
import { skills } from "@/data/skills";
import { getSiteUrl } from "@/lib/utils";

/**
 * Safely serializes JSON-LD so `<` cannot prematurely close the script element.
 */
function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replaceAll("<", "\\u003c");
}

/**
 * Renders valid Schema.org Person, WebSite, and ProfilePage JSON-LD metadata
 * strictly derived from verified portfolio data.
 */
export function PortfolioJsonLd() {
  const siteUrl = getSiteUrl();
  const ogImageUrl = `${siteUrl}/images/og/og-banner.jpg`;

  const verifiedSocialUrls = siteConfig.socialLinks
    .filter((link) => link.platform !== "email" && Boolean(link.href))
    .map((link) => link.href as string);

  const personId = `${siteUrl}#person`;
  const websiteId = `${siteUrl}#website`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.name,
        jobTitle: "Software Developer",
        description: siteConfig.description,
        url: siteUrl,
        image: `${siteUrl}/images/profile/lathika-mascot.png`,
        worksFor: {
          "@type": "Organization",
          name: "SharpSuite Business Solutions LLP",
        },
        alumniOf: {
          "@type": "EducationalOrganization",
          name: "NCRD's Sterling Institute of Management Studies",
        },
        knowsAbout: skills.map((s) => s.name),
        ...(verifiedSocialUrls.length > 0
          ? { sameAs: verifiedSocialUrls }
          : {}),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: siteConfig.title,
        description: siteConfig.description,
        inLanguage: "en",
        publisher: {
          "@id": personId,
        },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}#profilepage`,
        url: siteUrl,
        name: siteConfig.title,
        description: siteConfig.description,
        inLanguage: "en",
        isPartOf: {
          "@id": websiteId,
        },
        mainEntity: {
          "@id": personId,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: ogImageUrl,
          width: 1733,
          height: 907,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
    />
  );
}
