<template>
  <section id="produtos" class="bg-white py-24 md:py-32">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid gap-8 lg:grid-cols-2 lg:items-end">
        <div>
          <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Soluções Rentatec</p>
          <p class="mt-10 max-w-lg text-sm leading-6 text-slate-500">Comece pelos produtos da linha X-ERP ou contrate serviços digitais desenhados para integrar sua operação.</p>
        </div>
        <h2 class="max-w-xl text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Tecnologia que entende a sua rotina.</h2>
      </div>
      <div class="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        <NuxtLink
          v-for="(item, index) in items"
          :key="item.title"
          :to="item.to"
          :class="[
            'group flex min-h-[340px] flex-col rounded-xl border p-7 transition hover:-translate-y-1',
            index === 0 ? 'border-[#086ce5] bg-[#086ce5] text-white shadow-xl shadow-blue-900/15' : 'border-slate-200 bg-white text-[#101b2d] hover:border-blue-300 hover:shadow-lg'
          ]"
        >
          <span :class="['text-xs font-black uppercase tracking-[0.16em]', index === 0 ? 'text-blue-100' : 'text-[#086ce5]']">{{ item.label }}</span>
          <h3 :class="['mt-6 text-2xl font-medium tracking-tight', index === 0 ? 'text-white' : 'text-[#101b2d]']">{{ item.title }}</h3>
          <p :class="['mt-3 text-sm leading-6', index === 0 ? 'text-blue-50' : 'text-slate-500']">{{ item.description }}</p>
          <ul :class="['mt-6 space-y-2 border-t pt-4 text-xs leading-5', index === 0 ? 'border-blue-400/50 text-blue-100' : 'border-slate-200 text-slate-600']">
            <li v-for="point in item.points" :key="point">{{ point }}</li>
          </ul>
          <span class="mt-auto pt-7 text-xs font-black">{{ item.cta }} ↗</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup>
const items = [
  {
    label: 'Gestão',
    title: 'X-ERP',
    description: 'Financeiro, estoque, vendas, fiscal, produção e indicadores integrados em uma única base.',
    points: ['10 módulos operacionais e gerenciais', 'DRE, DFC e fluxo de caixa em tempo real'],
    cta: 'Conhecer X-ERP',
    to: '/x-erp'
  },
  {
    label: 'Processos',
    title: 'X-ERP Kanban',
    description: 'Fluxos entre áreas, responsáveis, prazos de SLA e aprovações rastreáveis.',
    points: ['Controle de SLA e alertas de gargalo', 'Histórico auditável de aprovações'],
    cta: 'Conhecer Kanban',
    to: '/xerp-kanban'
  },
  {
    label: 'Fiscal + IA',
    title: 'X-ERP Notas',
    description: 'Captura SEFAZ/prefeituras, leitura com IA/OCR, conciliação com OC e envio ao ERP.',
    points: ['NF-e, CT-e, NFS-e e PDFs via IA/OCR', 'Aprovação entre compras, fiscal e financeiro'],
    cta: 'Conhecer X-ERP Notas',
    to: '/xerp-notas'
  },
  {
    label: 'Serviços digitais',
    title: 'Serviços digitais',
    description: 'Integrações entre sistemas, software sob medida e aplicativos mobile para desafios específicos.',
    points: ['Integrações via APIs, webhooks e ERPs', 'Sistemas web e aplicativos sob demanda'],
    cta: 'Ver serviços digitais',
    to: '/servico'
  }
]
</script>
