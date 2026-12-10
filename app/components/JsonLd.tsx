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
        alternateName: ['Kavindu Bimsara Gamaethige', 'K. Bimsara', 'kbimsara'],
        jobTitle: 'Associate DevOps Engineer & Software Engineer',
        description:
          'Associate DevOps Engineer at Behaviol Pty Ltd and Software Engineering undergraduate at SLTC Research University in Sri Lanka, specializing in Kubernetes, Terraform IaC on GCP & AWS, CI/CD automation, and Next.js full-stack development.',
        url: siteUrl,
        email: 'mailto:info.kbimsara@gmail.com',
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
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'B.Sc. (Hons) in Software Engineering',
            credentialCategory: 'degree',
          },
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'Certificate in DevOps Master Program',
            credentialCategory: 'certificate',
          },
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'Software Developer NVQ Level 4',
            credentialCategory: 'certificate',
          },
        ],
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
        name: 'Kavindu Bimsara | DevOps & Software Engineer Portfolio',
        description:
          'Official portfolio of Kavindu Bimsara, Associate DevOps Engineer and Software Engineer showcasing Kubernetes deployments, Terraform IaC on GCP and AWS, and full-stack Next.js projects.',
        publisher: {
          '@id': `${siteUrl}/#person`,
        },
        inLanguage: 'en-US',
      },
      {
        '@type': 'ProfilePage',
        '@id': `${siteUrl}/#webpage`,
        url: siteUrl,
        name: 'Kavindu Bimsara | DevOps & Software Engineer',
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
        '@type': 'ItemList',
        '@id': `${siteUrl}/#projects`,
        name: 'Featured DevOps, Cloud Infrastructure, and Software Engineering Projects',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            item: {
              '@type': 'SoftwareSourceCode',
              name: 'JobScrapper',
              description:
                'Full-stack Next.js job board aggregator with an automated Oracle Cloud scraper refreshing LinkedIn and job board listings every 15 minutes into MongoDB.',
              codeRepository: 'https://github.com/kbimsara/JobScrapper',
              url: 'https://job-scrapper-tau-nine.vercel.app/',
              programmingLanguage: ['TypeScript', 'Next.js', 'React', 'MongoDB'],
              author: { '@id': `${siteUrl}/#person` },
            },
          },
          {
            '@type': 'ListItem',
            position: 2,
            item: {
              '@type': 'SoftwareSourceCode',
              name: 'Todo App Cloud Infrastructure',
              description:
                'Declarative Google Cloud Platform (GCP) infrastructure provisioned with Terraform IaC, Docker containerization, and automated GitHub Actions CI/CD pipelines.',
              codeRepository: 'https://github.com/kbimsara/todo_infrastructure',
              programmingLanguage: ['HCL', 'Terraform', 'Docker', 'TypeScript'],
              author: { '@id': `${siteUrl}/#person` },
            },
          },
          {
            '@type': 'ListItem',
            position: 3,
            item: {
              '@type': 'SoftwareSourceCode',
              name: 'Z-Score University Finder',
              description:
                'Machine learning web app recommending Sri Lankan state university courses from G.C.E. A/L Z-scores using LightGBM, scikit-learn, Python FastAPI, and Next.js.',
              codeRepository: 'https://github.com/kbimsara/Z-ScoreUniFinder',
              programmingLanguage: ['Python', 'TypeScript', 'FastAPI', 'Next.js'],
              author: { '@id': `${siteUrl}/#person` },
            },
          },
          {
            '@type': 'ListItem',
            position: 4,
            item: {
              '@type': 'SoftwareSourceCode',
              name: 'TripGo',
              description:
                'AI travel itinerary planner with GPS verification, bounding-box filtering, haversine guardrails, Leaflet road routing, and Claude, OpenRouter, and Ollama support.',
              codeRepository: 'https://github.com/kbimsara/tripGo',
              programmingLanguage: ['TypeScript', 'Next.js', 'MongoDB'],
              author: { '@id': `${siteUrl}/#person` },
            },
          },
          {
            '@type': 'ListItem',
            position: 5,
            item: {
              '@type': 'SoftwareSourceCode',
              name: 'LMS Cloud Infrastructure (AWS)',
              description:
                'Scalable AWS Terraform Infrastructure as Code architecture with VPC, EC2 auto-scaling, RDS MySQL, ALB, S3, Lambda, CloudWatch, and GitHub Actions CI/CD.',
              codeRepository: 'https://github.com/kbimsara/lms-infrastructure',
              programmingLanguage: ['HCL', 'Terraform', 'AWS'],
              author: { '@id': `${siteUrl}/#person` },
            },
          },
        ],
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
