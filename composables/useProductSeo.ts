interface BreadcrumbItem {
  name: string
  path: string
}

interface FaqItem {
  question: string
  answer: string
}

interface ProductSeoOptions {
  title: string
  description: string
  path: string
  productName?: string
  applicationCategory?: string
  featureList?: string[]
  breadcrumbs?: BreadcrumbItem[]
  faqs?: FaqItem[]
}

export function useProductSeo(options: ProductSeoOptions) {
  const config = useRuntimeConfig()
  const baseUrl = (config.public.siteUrl || 'https://rentatec.com.br').replace(/\/$/, '')
  const normalizedPath = options.path.startsWith('/') ? options.path : `/${options.path}`
  const canonicalUrl = `${baseUrl}${normalizedPath}`

  useSeoMeta({
    title: options.title,
    description: options.description,
    robots: 'index, follow',
    ogTitle: options.title,
    ogDescription: options.description,
    ogType: 'website',
    ogLocale: 'pt_BR',
    ogSiteName: 'Rentatec',
    ogUrl: canonicalUrl,
    twitterCard: 'summary_large_image',
    twitterTitle: options.title,
    twitterDescription: options.description
  })

  const organizationNode = {
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: 'Rentatec',
    url: baseUrl,
    email: 'contato@rentatec.com.br',
    telephone: '+55-41-3049-2811',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Curitiba',
      addressRegion: 'PR',
      addressCountry: 'BR'
    }
  }

  const graph: Record<string, unknown>[] = [organizationNode]

  if (options.breadcrumbs?.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: options.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: `${baseUrl}${crumb.path.startsWith('/') ? crumb.path : `/${crumb.path}`}`
      }))
    })
  }

  if (options.productName) {
    graph.push({
      '@type': 'SoftwareApplication',
      '@id': `${canonicalUrl}#software`,
      name: options.productName,
      applicationCategory: options.applicationCategory || 'BusinessApplication',
      operatingSystem: 'Web',
      inLanguage: 'pt-BR',
      description: options.description,
      url: canonicalUrl,
      ...(options.featureList?.length ? { featureList: options.featureList } : {}),
      provider: {
        '@id': `${baseUrl}/#organization`
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'BRL',
        availability: 'https://schema.org/InStock',
        description: 'Proposta sob consulta'
      }
    })
  }

  if (options.faqs?.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: options.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    })
  }

  useHead({
    link: [{ rel: 'canonical', href: canonicalUrl }],
    script: [
      {
        key: 'product-json-ld',
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': graph
        })
      }
    ]
  })
}
