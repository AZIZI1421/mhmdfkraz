export default function StructuredData() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'Muhamad Fikri Azizi',
        url: baseUrl,
        logo: `${baseUrl}/assets/images/app_logo.png`,
        description: 'Full-stack developer portfolio showcasing elegant professional design, technical expertise, and a passion for building impactful digital experiences.',
        sameAs: [
          'https://github.com/muhamadfikriazizi',
          'https://linkedin.com/in/muhamadfikriazizi',
        ],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Jakarta',
          addressCountry: 'ID',
        },
      },
      {
        '@type': 'Person',
        name: 'Muhamad Fikri Azizi',
        jobTitle: 'Full-Stack Developer',
        url: baseUrl,
        sameAs: [
          'https://github.com/muhamadfikriazizi',
          'https://linkedin.com/in/muhamadfikriazizi',
        ],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Jakarta',
          addressCountry: 'ID',
        },
        knowsAbout: [
          'TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'AWS',
        ],
      },
      {
        '@type': 'WebPage',
        name: 'Muhamad Fikri Azizi — Full-Stack Developer',
        description: 'Full-stack developer portfolio showcasing elegant professional design, technical expertise, and a passion for building impactful digital experiences.',
        url: baseUrl,
        isPartOf: {
          '@type': 'WebSite',
          name: 'Muhamad Fikri Azizi',
          url: baseUrl,
        },
        mainEntity: {
          '@type': 'Person',
          name: 'Muhamad Fikri Azizi',
          jobTitle: 'Full-Stack Developer',
        },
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