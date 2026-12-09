<template>
  <section id="produtos" class="bg-[#f3f7fc] py-24 md:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Cabeçalho principal: O Trio X-ERP -->
      <div class="max-w-3xl">
        <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">
          Plataformas Principais
        </p>
        <h2 class="mt-5 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
          Três soluções focadas nos pilares da sua operação.
        </h2>
        <p class="mt-5 text-base leading-7 text-slate-600">
          Adote de forma independente ou conectada: gestão centralizada no ERP, processos padronizados com SLA e recebimento fiscal automatizado com IA.
        </p>
      </div>

      <!-- 3 Cards de destaque para X-ERP, X-ERP Kanban e X-ERP Notas -->
      <div class="mt-12 grid gap-6 lg:grid-cols-3">
        <NuxtLink
          v-for="product in flagshipProducts"
          :key="product.title"
          :to="product.to"
          class="group flex flex-col justify-between rounded-2xl border p-7 transition duration-200 hover:-translate-y-1"
          :class="
            product.featured
              ? 'border-[#086ce5] bg-[#086ce5] text-white shadow-xl shadow-blue-900/15'
              : 'border-slate-200 bg-white text-[#101b2d] hover:border-blue-300 hover:shadow-xl hover:shadow-slate-900/5'
          "
        >
          <div>
            <div class="flex items-center justify-between gap-3">
              <span
                class="text-xs font-black uppercase tracking-[0.16em]"
                :class="product.featured ? 'text-blue-100' : 'text-[#086ce5]'"
              >
                {{ product.label }}
              </span>
              <span
                class="flex h-11 w-11 items-center justify-center rounded-xl"
                :class="product.featured ? 'bg-white/15 text-white' : 'bg-[#edf4fc] text-[#086ce5]'"
              >
                <component :is="product.icon" class="h-5 w-5" />
              </span>
            </div>

            <h3
              class="mt-6 text-2xl font-medium tracking-tight"
              :style="product.featured ? 'color:#fff' : 'color:#101b2d'"
            >
              {{ product.title }}
            </h3>
            <p
              class="mt-3 text-sm leading-6"
              :class="product.featured ? 'text-blue-50' : 'text-slate-600'"
            >
              {{ product.description }}
            </p>

            <ul
              class="mt-6 space-y-2.5 border-t pt-5 text-xs font-medium leading-5"
              :class="product.featured ? 'border-white/20 text-blue-50' : 'border-slate-100 text-slate-700'"
            >
              <li v-for="point in product.points" :key="point" class="flex items-start gap-2">
                <CheckCircleIcon
                  class="mt-0.5 h-4 w-4 shrink-0"
                  :class="product.featured ? 'text-blue-200' : 'text-[#086ce5]'"
                />
                <span>{{ point }}</span>
              </li>
            </ul>
          </div>

          <div class="mt-8 pt-2 flex items-center justify-between">
            <span
              class="text-xs font-black"
              :class="product.featured ? 'text-white' : 'text-[#086ce5]'"
            >
              {{ product.cta }}
            </span>
            <span
              class="text-sm font-bold transition group-hover:translate-x-1"
              :class="product.featured ? 'text-white' : 'text-[#086ce5]'"
            >
              ↗
            </span>
          </div>
        </NuxtLink>
      </div>

      <!-- Bloco complementar: Outras Soluções (Engenharia & Serviços Digitais) -->
      <div class="mt-16 border-t border-slate-200/90 pt-14">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">
              Outras soluções
            </p>
            <h3 class="mt-2 text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-[#101b2d]">
              Engenharia sob medida e integrações para desafios específicos.
            </h3>
          </div>
          <NuxtLink
            to="/servico"
            class="inline-flex items-center gap-1.5 text-sm font-bold text-[#086ce5] hover:text-[#075cc0] shrink-0"
          >
            Ver central de serviços →
          </NuxtLink>
        </div>

        <div class="mt-8 grid gap-4 md:grid-cols-3">
          <NuxtLink
            v-for="service in otherSolutions"
            :key="service.title"
            :to="service.to"
            class="group flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-md"
          >
            <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf4fc] text-[#086ce5]">
              <component :is="service.icon" class="h-5 w-5" />
            </span>
            <div class="min-w-0 flex-1">
              <div class="flex items-center justify-between gap-2">
                <h4 class="text-base font-bold text-[#101b2d]">{{ service.title }}</h4>
                <span class="text-xs font-bold text-[#086ce5] transition group-hover:translate-x-0.5">↗</span>
              </div>
              <p class="mt-1.5 text-xs leading-5 text-slate-600">{{ service.description }}</p>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import {
  ArrowsRightLeftIcon,
  CheckCircleIcon,
  CodeBracketIcon,
  DevicePhoneMobileIcon,
  DocumentTextIcon,
  Squares2X2Icon,
  ViewColumnsIcon
} from '@heroicons/vue/24/outline'

const flagshipProducts = [
  {
    label: '01 · Gestão Empresarial',
    title: 'X-ERP',
    description: 'Financeiro, estoque, compras, vendas, fiscal, produção, pessoas e indicadores gerenciais em uma base única.',
    points: [
      '10 módulos operacionais e gerenciais nativos',
      'DRE, DFC e fluxo de caixa sem retrabalho',
      'Multiempresa com trilha completa de auditoria'
    ],
    cta: 'Explorar o X-ERP',
    to: '/x-erp',
    icon: Squares2X2Icon,
    featured: true
  },
  {
    label: '02 · Processos & SLA',
    title: 'X-ERP Kanban',
    description: 'Quadros departamentais com regras obrigatórias por etapa, Databases relacionais, automações sem código e IA.',
    points: [
      'Bloqueio de etapa sem dados ou anexos obrigatórios',
      'Motor no-code com 7 gatilhos, IA e templates',
      'Controle real de prazos, SLA e histórico por card'
    ],
    cta: 'Explorar o X-ERP Kanban',
    to: '/xerp-kanban',
    icon: ViewColumnsIcon,
    featured: false
  },
  {
    label: '03 · Automação Fiscal + IA',
    title: 'X-ERP Notas',
    description: 'Portal fiscal para captura automática na SEFAZ e prefeituras, leitura de PDFs via IA/OCR e validação entre áreas.',
    points: [
      'Monitora NF-e, CT-e, CT-OS, NFS-e, NF3e e NFeCom',
      'Conciliação com OC, CFOP e radar de certificados',
      'Matriz de aprovação: Compras, Fiscal, Fin. e Rec.'
    ],
    cta: 'Explorar o X-ERP Notas',
    to: '/xerp-notas',
    icon: DocumentTextIcon,
    featured: false
  }
]

const otherSolutions = [
  {
    title: 'Integrações de Sistemas',
    description: 'Conectamos ERPs, CRMs, e-commerce e APIs externas com monitoramento e filas seguras.',
    to: '/integracoes',
    icon: ArrowsRightLeftIcon
  },
  {
    title: 'Software Sob Medida',
    description: 'Portais e sistemas web B2B projetados sob medida para regras exclusivas do seu negócio.',
    to: '/software-sob-medida',
    icon: CodeBracketIcon
  },
  {
    title: 'Aplicativos Mobile',
    description: 'Apps corporativos para vendas externas, vistorias, logística e operações em campo.',
    to: '/mobile',
    icon: DevicePhoneMobileIcon
  }
]
</script>
