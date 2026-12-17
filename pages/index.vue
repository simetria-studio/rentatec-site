<template>
  <div class="min-h-screen bg-white text-[#101b2d] antialiased">
    <NavBar />
    <main>
      <Hero />
      <Clients />
      <AboutUs />
      <Services />
      <Blog />
    </main>
    <Footer />
  </div>
</template>

<script setup>
const config = useRuntimeConfig()
const siteUrl = (config.public.siteUrl || 'https://rentatec.com.br').replace(/\/$/, '')

useSeoMeta({
  title: 'Rentatec | X-ERP, Kanban, Automação Fiscal com IA e Serviços Digitais',
  description: 'Ecossistema X-ERP para gestão empresarial, X-ERP Kanban para processos e SLA, e X-ERP Notas para captura e leitura fiscal com IA.',
  robots: 'index, follow',
  ogTitle: 'Rentatec | Mais controle para sua operação',
  ogDescription: 'Gestão integrada com X-ERP, processos claros com X-ERP Kanban e automação fiscal com X-ERP Notas.',
  ogType: 'website',
  ogLocale: 'pt_BR',
  ogSiteName: 'Rentatec',
  ogUrl: `${siteUrl}/`,
  twitterCard: 'summary_large_image',
  twitterTitle: 'Rentatec | Mais controle para sua operação',
  twitterDescription: 'Gestão integrada com X-ERP, processos claros com X-ERP Kanban e automação fiscal com X-ERP Notas.'
})

useHead({
  meta: [
    { name: 'business-profile-verification', content: 'xPUwaLxqyGxrQKLigDtj3-KJ9WdNk_eLKOhEYB8_0h4' }
  ],
  link: [{ rel: 'canonical', href: `${siteUrl}/` }],
  script: [
    {
      key: 'home-json-ld',
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': `${siteUrl}/#organization`,
            name: 'Rentatec',
            url: siteUrl,
            email: 'contato@rentatec.com.br',
            telephone: '+55-41-3049-2811',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Curitiba',
              addressRegion: 'PR',
              addressCountry: 'BR'
            }
          },
          {
            '@type': 'WebSite',
            '@id': `${siteUrl}/#website`,
            url: siteUrl,
            name: 'Rentatec',
            inLanguage: 'pt-BR',
            publisher: {
              '@id': `${siteUrl}/#organization`
            }
          }
        ]
      })
    }
  ]
})
</script>
