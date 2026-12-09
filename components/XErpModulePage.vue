<template>
  <div class="min-h-screen bg-white">
    <NavBar />

    <main>
      <nav aria-label="Breadcrumb" class="border-b border-slate-200 bg-white pt-20">
        <div class="mx-auto max-w-7xl px-4 py-3.5 sm:px-6 lg:px-8">
          <ol class="flex flex-wrap items-center gap-2 text-sm">
            <li>
              <NuxtLink to="/" class="font-semibold text-slate-600 transition hover:text-[#086ce5]">Home</NuxtLink>
            </li>
            <li class="text-slate-300">/</li>
            <li>
              <NuxtLink to="/x-erp" class="font-semibold text-slate-600 transition hover:text-[#086ce5]">X-ERP</NuxtLink>
            </li>
            <li class="text-slate-300">/</li>
            <li class="font-bold text-[#101b2d]">{{ title }}</li>
          </ol>
        </div>
      </nav>

      <section class="bg-[#f3f7fc] py-16 md:py-24">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Módulo X-ERP</p>
              <h1 class="mt-6 text-5xl font-medium leading-[0.98] tracking-[-0.055em] text-[#101b2d] sm:text-6xl lg:text-[4.25rem]">
                {{ title }}
              </h1>
              <p class="mt-6 max-w-2xl text-base leading-7 text-slate-600">
                {{ summary }}
              </p>
              <div class="mt-8 flex flex-col gap-3 sm:flex-row">
                <NuxtLink
                  to="/contact?interesse=x-erp"
                  class="inline-flex items-center justify-center rounded-lg bg-[#086ce5] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#075cc0]"
                >
                  Agendar diagnóstico ↗
                </NuxtLink>
                <a
                  href="#funcionalidades"
                  class="inline-flex items-center justify-center px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:text-blue-700"
                >
                  Ver funcionalidades →
                </a>
              </div>
            </div>

            <div class="rounded-xl border border-slate-200 bg-white p-7">
              <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Recursos principais</p>
              <div class="mt-5 grid gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 sm:grid-cols-2">
                <div
                  v-for="resource in resources"
                  :key="resource"
                  class="bg-[#f3f7fc] p-4 text-sm font-semibold text-[#101b2d]"
                >
                  {{ resource }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="funcionalidades" class="bg-white py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl">
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Funcionalidades</p>
            <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
              Rotinas do módulo organizadas em um fluxo mais claro
            </h2>
          </div>

          <div class="mt-12 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3">
            <article
              v-for="feature in features"
              :key="feature[0]"
              class="bg-white p-7"
            >
              <h3 class="text-xl font-medium text-[#101b2d]">{{ feature[0] }}</h3>
              <p class="mt-3 text-sm leading-6 text-slate-500">{{ feature[1] }}</p>
            </article>
          </div>
        </div>
      </section>

      <section v-if="media?.length" class="bg-[#f3f7fc] py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Telas do módulo</p>
              <h2 class="mt-4 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
                Visualize as rotinas na prática
              </h2>
            </div>
            <div v-if="media.length > 1" class="flex items-center gap-2">
              <button
                type="button"
                class="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-xl font-bold text-[#101b2d] transition hover:border-blue-300 hover:text-[#086ce5]"
                aria-label="Imagem anterior"
                @click="previousMedia"
              >
                ‹
              </button>
              <button
                type="button"
                class="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-xl font-bold text-[#101b2d] transition hover:border-blue-300 hover:text-[#086ce5]"
                aria-label="Próxima imagem"
                @click="nextMedia"
              >
                ›
              </button>
            </div>
          </div>

          <div class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
            <div class="border-b border-slate-200 bg-white px-5 py-4">
              <p class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">
                {{ selectedMediaIndex + 1 }} de {{ media.length }}
              </p>
              <h3 class="mt-1 text-xl font-medium text-[#101b2d]">{{ selectedMedia.title }}</h3>
            </div>

            <div class="bg-slate-50 p-3 md:p-5">
              <img
                :src="selectedMedia.image"
                :alt="selectedMedia.title"
                class="max-h-[620px] w-full rounded-lg border border-slate-200 bg-white object-contain object-top"
              />
            </div>

            <div v-if="media.length > 1" class="grid gap-2 border-t border-slate-200 bg-white p-3 sm:grid-cols-2 lg:grid-cols-4">
              <button
                v-for="(item, index) in media"
                :key="item.title"
                type="button"
                :class="[
                  'rounded-lg border p-2 text-left transition',
                  index === selectedMediaIndex
                    ? 'border-[#086ce5] bg-blue-50/40'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                ]"
                @click="selectedMediaIndex = index"
              >
                <img
                  :src="item.image"
                  :alt="item.title"
                  class="h-20 w-full rounded-md border border-slate-200 bg-white object-cover object-top"
                />
                <span class="mt-2 block text-xs font-bold text-[#101b2d]">{{ item.title }}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-slate-950 py-24 text-white md:py-28" style="background-color: #07172f; color: #fff">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-12 lg:grid-cols-[0.85fr_1.4fr]">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-blue-300">Benefícios</p>
              <h2 class="mt-7 max-w-md text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-white md:text-5xl" style="color: #fff">
                O que melhora na rotina
              </h2>
            </div>
            <div class="grid gap-8 sm:grid-cols-3 lg:pt-14">
              <div
                v-for="(benefit, index) in benefits"
                :key="benefit"
                class="border-t border-slate-500 pt-6"
              >
                <span class="text-xs font-black text-blue-300">{{ String(index + 1).padStart(2, '0') }}</span>
                <p class="mt-3 text-sm leading-6 text-slate-300">{{ benefit }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-white py-20 md:py-24">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Ecossistema X-ERP</p>
              <h2 class="mt-4 text-3xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-4xl">
                Continue explorando a plataforma
              </h2>
            </div>
            <NuxtLink to="/x-erp#modulos" class="text-sm font-bold text-[#086ce5] transition hover:text-[#075cc0]">
              Ver todos os 10 módulos do X-ERP →
            </NuxtLink>
          </div>

          <div class="mt-10 grid gap-4 md:grid-cols-2">
            <NuxtLink
              to="/xerp-kanban"
              class="flex flex-col rounded-xl border border-slate-200 bg-[#f3f7fc] p-7 transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-lg"
            >
              <span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">Processos e SLA</span>
              <h3 class="mt-4 text-xl font-medium text-[#101b2d]">X-ERP Kanban</h3>
              <p class="mt-2 text-sm leading-6 text-slate-500">Conecte aprovações, alçadas e prazos de SLA às rotinas deste módulo.</p>
              <span class="mt-6 text-xs font-black text-[#086ce5]">Conhecer X-ERP Kanban ↗</span>
            </NuxtLink>

            <NuxtLink
              to="/xerp-notas"
              class="flex flex-col rounded-xl border border-slate-200 bg-[#f3f7fc] p-7 transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-lg"
            >
              <span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">Automação fiscal + IA</span>
              <h3 class="mt-4 text-xl font-medium text-[#101b2d]">X-ERP Notas</h3>
              <p class="mt-2 text-sm leading-6 text-slate-500">Capture NF-e, CT-e e NFS-e automaticamente, valide com IA/OCR e integre ao ERP.</p>
              <span class="mt-6 text-xs font-black text-[#086ce5]">Conhecer X-ERP Notas ↗</span>
            </NuxtLink>
          </div>
        </div>
      </section>

      <section class="bg-[#edf4fc] px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div class="mx-auto flex max-w-7xl flex-col gap-8 rounded-2xl bg-[#086ce5] px-7 py-10 text-white sm:px-10 md:flex-row md:items-center md:justify-between md:px-14 md:py-12">
          <div>
            <h2 class="max-w-3xl text-3xl font-medium leading-[1.05] tracking-[-0.04em] text-white md:text-5xl" style="color: #fff">
              Quer entender como o módulo {{ title }} se encaixa na sua operação?
            </h2>
            <p class="mt-4 max-w-2xl text-sm leading-6 text-blue-50">
              Agende um diagnóstico para mapear rotina, integrações e prioridades antes de escolher o melhor caminho.
            </p>
          </div>
          <NuxtLink
            to="/contact?interesse=x-erp"
            class="inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-6 py-3.5 text-sm font-bold text-[#086ce5] transition hover:bg-blue-50"
          >
            Agendar diagnóstico ↗
          </NuxtLink>
        </div>
      </section>
    </main>

    <Footer />
  </div>
</template>

<script setup>
const props = defineProps({
  title: { type: String, required: true },
  summary: { type: String, required: true },
  resources: { type: Array, required: true },
  features: { type: Array, required: true },
  benefits: { type: Array, required: true },
  media: { type: Array, default: () => [] }
})

const route = useRoute()
const config = useRuntimeConfig()
const baseUrl = (config.public.siteUrl || 'https://rentatec.com.br').replace(/\/$/, '')
const canonicalUrl = computed(() => `${baseUrl}${route.path}`)

useSeoMeta({
  title: () => `X-ERP ${props.title} | Rentatec`,
  description: () => props.summary,
  robots: 'index, follow',
  ogTitle: () => `X-ERP ${props.title} | Rentatec`,
  ogDescription: () => props.summary,
  ogType: 'website',
  ogLocale: 'pt_BR',
  ogSiteName: 'Rentatec',
  ogUrl: () => canonicalUrl.value,
  twitterCard: 'summary_large_image',
  twitterTitle: () => `X-ERP ${props.title} | Rentatec`,
  twitterDescription: () => props.summary
})

useHead(() => ({
  link: [{ rel: 'canonical', href: canonicalUrl.value }],
  script: [
    {
      key: 'xerp-module-json-ld',
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'X-ERP', item: `${baseUrl}/x-erp` },
          { '@type': 'ListItem', position: 3, name: props.title, item: canonicalUrl.value }
        ]
      })
    }
  ]
}))

const selectedMediaIndex = ref(0)

const selectedMedia = computed(() => props.media[selectedMediaIndex.value] || props.media[0] || {})

function previousMedia() {
  selectedMediaIndex.value = selectedMediaIndex.value === 0 ? props.media.length - 1 : selectedMediaIndex.value - 1
}

function nextMedia() {
  selectedMediaIndex.value = selectedMediaIndex.value === props.media.length - 1 ? 0 : selectedMediaIndex.value + 1
}
</script>
