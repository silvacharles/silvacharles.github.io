export const siteConfig = {
  name: 'Charles Silva',
  title: 'Charles Silva | Consultor de TI, Redes, Design Gráfico e SEO',
  description: 'Consultor de TI especializado em infraestrutura de redes, design gráfico e SEO. Transformando ideias em soluções digitais há mais de 10 anos. Conheça meu trabalho e entre em contato.',
  url: 'https://silvacharles.github.io',
  ogImage: '/og-image.png',
  twitterHandle: '@charlessilva_br',
  author: {
    name: 'Charles Silva',
    url: 'https://silvacharles.github.io',
    email: ' contato@rootsys.com.br',
    linkedin: 'https://www.linkedin.com/in/charlessilva-br/',
    github: 'https://github.com/silvacharles',
    instagram: 'https://www.instagram.com/charlessilva/',
  },
  organization: {
    name: 'RootSys Consultoria',
    url: 'https://www.rootsys.com.br',
    logo: 'https://www.rootsys.com.br/logo.png',
    email: ' contato@rootsys.com.br',
    phone: ' +55 32 9982-3860',
    address: {
      street: 'Rua Demétrio Ribeiro, 120',
      city: ' Barbacena',
      region: 'MG',
      postalCode: '36204-230',
      country: 'BR',
    },
  },
  services: [
    {
      id: 'consultoria-ti',
      name: 'Consultoria de TI',
      description: 'Assessoria especializada para otimizar sua infraestrutura tecnológica, reduzir custos e implementar as melhores práticas do mercado.',
      icon: 'monitor',
      url: 'https://www.rootsys.com.br/consultoria-ti',
    },
    {
      id: 'infraestrutura-redes',
      name: 'Infraestrutura de Redes',
      description: 'Projetamos e implementamos redes seguras e eficientes, desde pequenas redes até infraestruturas corporativas completas.',
      icon: 'network',
      url: 'https://www.rootsys.com.br/infraestrutura-redes',
    },
    {
      id: 'design-grafico',
      name: 'Design Gráfico',
      description: 'Criação de identidades visuais, materiais gráficos, logotipos e peças de comunicação que destacam sua marca no mercado.',
      icon: 'palette',
      url: 'https://www.rootsys.com.br/design-grafico',
    },
    {
      id: 'seo',
      name: 'SEO - Otimização para Buscas',
      description: 'Estratégias de otimização para mecanismos de busca que melhoram seu posicionamento no Google e atraem mais visitantes qualificados.',
      icon: 'search',
      url: 'https://www.rootsys.com.br/seo',
    },
  ],
  stats: [
    { label: 'Anos de Experiência', value: '10+' },
    { label: 'Projetos Realizados', value: '50+' },
    { label: 'Clientes Satisfeitos', value: '30+' },
    { label: 'Compromisso', value: '100%' },
  ],
  navLinks: [
    { href: '#sobre', label: 'Sobre' },
    { href: '#servicos', label: 'Serviços' },
    { href: '/velocidade/', label: 'Velocidade' },
    { href: '#contato', label: 'Contato' },
  ],
  keywords: [
    'consultor de TI',
    'infraestrutura de redes',
    'design gráfico',
    'SEO',
    'otimização para buscas',
    'consultoria tecnológica',
    'RootSys',
    'Charles Silva',
    'Barbacena',
    'Brasil',
  ],
  socialLinks: [
    { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/charlessilva-br/', icon: 'linkedin' },
    { platform: 'GitHub', url: 'https://github.com/silvacharles', icon: 'github' },
    { platform: 'Instagram', url: 'https://www.instagram.com/charlessilva/', icon: 'instagram' },
  ],
};

export const gaConfig = {
  measurementId: 'G-1LYMH9M7K6',
};

export const schemaConfig = {
  person: {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Charles Silva',
    url: 'https://silvacharles.github.io',
    image: 'https://silvacharles.github.io/charles-silva.jpg',
    sameAs: [
      'https://www.linkedin.com/in/charlessilva-br/',
      'https://github.com/silvacharles',
      'https://www.instagram.com/charlessilva/',
    ],
    jobTitle: 'Consultor de TI e Fundador',
    worksFor: {
      '@type': 'Organization',
      name: 'RootSys Consultoria',
      url: 'https://www.rootsys.com.br',
    },
    knowsAbout: [
      'Consultoria de TI',
      'Infraestrutura de Redes',
      'Design Gráfico',
      'SEO',
      'Otimização para Mecanismos de Busca',
      'Transformação Digital',
    ],
    email: ' mailto:contato@rootsys.com.br',
  },
  organization: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'RootSys Consultoria',
    alternateName: 'RootSys',
    url: 'https://www.rootsys.com.br',
    logo: 'https://www.rootsys.com.br/logo.png',
    description: 'Empresa especializada em soluções de TI para empresas: consultoria, infraestrutura de redes, design gráfico e SEO.',
    foundingDate: '2014',
    founders: [
      {
        '@type': 'Person',
        name: 'Charles Silva',
        url: 'https://silvacharles.github.io',
      },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: ' +55-32-9982-3860',
      contactType: 'customer service',
      availableLanguage: ['Português', 'English'],
      areaServed: 'BR',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Rua Demétrio Ribeiro, 120',
      addressLocality: ' Barbacena',
      addressRegion: 'MG',
      postalCode: '36204-230',
      addressCountry: 'BR',
    },
    sameAs: [
      'https://www.linkedin.com/company/rootsys',
      'https://github.com/rootsys',
    ],
    knowsAbout: [
      'Consultoria de TI',
      'Infraestrutura de Redes',
      'Design Gráfico',
      'SEO',
    ],
    areaServed: 'BR',
    serviceType: [
      'Consultoria de TI',
      'Infraestrutura de Redes',
      'Design Gráfico',
      'SEO',
    ],
  },
  website: {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Charles Silva',
    alternateName: 'Charles Silva - Consultor TI',
    url: 'https://silvacharles.github.io',
    description: 'Site pessoal de Charles Silva - Consultor de TI, Redes, Design Gráfico e SEO',
    publisher: {
      '@type': 'Person',
      name: 'Charles Silva',
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://silvacharles.github.io/search?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
    inLanguage: 'pt-BR',
  },
  services: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Consultoria de TI, Infraestrutura de Redes, Design Gráfico, SEO',
    provider: {
      '@type': 'Organization',
      name: 'RootSys Consultoria',
      url: 'https://www.rootsys.com.br',
    },
    areaServed: 'BR',
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: 'https://www.rootsys.com.br',
      availableLanguage: 'pt-BR',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços RootSys',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Consultoria de TI',
            description: 'Assessoria especializada para otimizar sua infraestrutura tecnológica, reduzir custos e implementar as melhores práticas do mercado.',
            provider: {
              '@type': 'Organization',
              name: 'RootSys Consultoria',
            },
          },
          url: 'https://www.rootsys.com.br/consultoria-ti',
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Infraestrutura de Redes',
            description: 'Projetamos e implementamos redes seguras e eficientes, desde pequenas redes até infraestruturas corporativas completas.',
            provider: {
              '@type': 'Organization',
              name: 'RootSys Consultoria',
            },
          },
          url: 'https://www.rootsys.com.br/infraestrutura-redes',
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Design Gráfico',
            description: 'Criação de identidades visuais, materiais gráficos, logotipos e peças de comunicação que destacam sua marca no mercado.',
            provider: {
              '@type': 'Organization',
              name: 'RootSys Consultoria',
            },
          },
          url: 'https://www.rootsys.com.br/design-grafico',
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'SEO - Otimização para Buscas',
            description: 'Estratégias de otimização para mecanismos de busca que melhoram seu posicionamento no Google e atraem mais visitantes qualificados.',
            provider: {
              '@type': 'Organization',
              name: 'RootSys Consultoria',
            },
          },
          url: 'https://www.rootsys.com.br/seo',
        },
      ],
    },
  },
  breadcrumb: {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Início',
        item: 'https://silvacharles.github.io/',
      },
    ],
  },
};

export const metaConfig = {
  title: siteConfig.title,
  description: siteConfig.description,
  canonical: siteConfig.url,
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: 'Charles Silva - Consultor de TI, Redes, Design Gráfico e SEO',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: siteConfig.twitterHandle,
    creator: siteConfig.twitterHandle,
    title: siteConfig.name,
    description: siteConfig.description,
    image: siteConfig.ogImage,
    imageAlt: 'Charles Silva - Consultor de TI, Redes, Design Gráfico e SEO',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code',
  },
};