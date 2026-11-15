export default function JsonLd() {
  const rawSiteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'https://www.kavindubimsara.dev');
  const siteUrl = rawSiteUrl.replace(/\/+$/, '');

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: 'Kavindu Bimsara',
        alternateName: ['Kavindu Bimsara Gamaethige', 'K. Bimsara'],
        jobTitle: 'Associate DevOps Engineer & Software Engineer',
        description:
          'Associate DevOps Engineer at Behaviol Pty Ltd and Software Engineering undergraduate at SLTC Research University specializing in Kubernetes, Terraform IaC, GCP & AWS cloud infrastructure, CI/CD automation, and full-stack Next.js development.',
        url: siteUrl,
        image: `${siteUrl}/b&w.png`,
        sameAs: [
          'https://github.com/kbimsara',
          'https://linkedin.com/in/kavidu-bimsara',
        ],
        worksFor: {
          '@type': 'Organization',
          name: 'Behaviol Pty Ltd',
          url: 'https://behaviol.com',
        },
        alumniOf: {
          '@type': 'EducationalOrganization',
          name: 'SLTC Research University',
          url: 'https://sltc.ac.lk',
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Kalutara',
          addressRegion: 'Western Province',
          addressCountry: 'LK',
        },
        knowsAbout: [
          'DevOps Engineering',
          'Cloud Architecture',
          'Kubernetes',
          'Docker',
          'Terraform',
          'Infrastructure as Code (IaC)',
          'Google Cloud Platform (GCP)',
          'Amazon Web Services (AWS)',
          'CI/CD Pipelines',
          'GitHub Actions',
          'Jenkins',
          'Prometheus',
          'Grafana',
          'Next.js',
          'React',
          'TypeScript',
          'Node.js',
          'Python',
          'FastAPI',
          'MongoDB',
          'PostgreSQL',
          'MySQL',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Kavindu Bimsara | DevOps Engineer & Software Engineer Portfolio',
        description:
          'Official portfolio of Kavindu Bimsara, Associate DevOps Engineer & Software Engineer showcasing cloud infrastructure projects, Kubernetes deployments, Terraform IaC, and full-stack applications.',
        publisher: {
          '@id': `${siteUrl}/#person`,
        },
        inLanguage: 'en-US',
      },
      {
        '@type': 'ProfilePage',
        '@id': `${siteUrl}/#webpage`,
        url: siteUrl,
        name: 'Kavindu Bimsara - DevOps Engineer & Software Engineer',
        isPartOf: {
          '@id': `${siteUrl}/#website`,
        },
        about: {
          '@id': `${siteUrl}/#person`,
        },
        mainEntity: {
          '@id': `${siteUrl}/#person`,
        },
        dateCreated: '2025-01-01',
        dateModified: new Date().toISOString().split('T')[0],
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${siteUrl}/#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: siteUrl,
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
