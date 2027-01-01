import {
  SITE_DESCRIPTION,
  SITE_LAST_MODIFIED,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from '@/lib/site';
import { EDUCATION, KNOWS_ABOUT, OWNER, PROJECTS } from '@/lib/portfolio-data';

// ── Schema Builder ──────────────────────────────────────────────────────────

function buildSchemaGraph() {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const schemaProjects = PROJECTS.filter((project) => project.includeInSchema);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: OWNER.name,
        alternateName: [...OWNER.alternateNames],
        jobTitle: OWNER.jobTitle,
        description: OWNER.shortBio,
        url: SITE_URL,
        email: `mailto:${OWNER.email}`,
        image: `${SITE_URL}/opengraph-image`,
        sameAs: [OWNER.github, OWNER.linkedin],
        worksFor: {
          '@type': 'Organization',
          name: OWNER.currentCompany,
          url: OWNER.currentCompanyUrl,
        },
        alumniOf: [
          {
            '@type': 'EducationalOrganization',
            name: 'SLTC Research University',
            url: 'https://sltc.ac.lk',
          },
          {
            '@type': 'EducationalOrganization',
            name: 'Vocational Training Authority of Sri Lanka',
          },
        ],
        hasCredential: EDUCATION.map((edu) => ({
          '@type': 'EducationalOccupationalCredential',
          name: edu.degree,
          credentialCategory: edu.credentialCategory,
          recognizedBy: {
            '@type': 'EducationalOrganization',
            name: edu.institution,
          },
        })),
        address: {
          '@type': 'PostalAddress',
          addressLocality: OWNER.addressLocality,
          addressRegion: OWNER.addressRegion,
          addressCountry: OWNER.countryCode,
        },
        homeLocation: {
          '@type': 'Place',
          name: OWNER.homeLocation,
        },
        knowsAbout: KNOWS_ABOUT,
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: SITE_URL,
        name: `${SITE_NAME} | DevOps & Software Engineer Portfolio`,
        description: SITE_DESCRIPTION,
        publisher: {
          '@id': personId,
        },
        inLanguage: 'en-US',
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: SITE_TITLE,
        isPartOf: {
          '@id': websiteId,
        },
        about: {
          '@id': personId,
        },
        mainEntity: {
          '@id': personId,
        },
        dateCreated: '2025-01-01T00:00:00Z',
        dateModified: SITE_LAST_MODIFIED,
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#projects`,
        name: 'Featured DevOps, Cloud Infrastructure, and Software Engineering Projects',
        itemListElement: schemaProjects.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareSourceCode',
            name: project.title,
            description: project.description,
            codeRepository: project.github,
            dateCreated: project.year,
            programmingLanguage: project.programmingLanguages,
            author: { '@id': personId },
            ...(project.link ? { url: project.link } : {}),
          },
        })),
      },
    ],
  };
}

// ── Component ───────────────────────────────────────────────────────────────

export default function JsonLd() {
  const jsonLd = JSON.stringify(buildSchemaGraph()).replace(/</g, '\\u003c');

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd }}
    />
  );
}
