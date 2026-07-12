<template>
  <section id="produtos" class="bg-white py-24 md:py-32">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid gap-8 lg:grid-cols-2 lg:items-end"><div><p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Soluções Rentatec</p><p class="mt-10 max-w-lg text-sm leading-6 text-slate-500">Escolha uma solução pronta para sua operação ou desenvolva algo sob medida.</p></div><h2 class="max-w-xl text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Tecnologia que entende a sua rotina.</h2></div>
      <div class="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        <NuxtLink v-for="(item, index) in items" :key="item.title" :to="item.to" :class="['group flex min-h-[330px] flex-col rounded-xl border p-7 transition hover:-translate-y-1', index === 0 ? 'border-[#086ce5] bg-[#086ce5] text-white shadow-xl shadow-blue-900/15' : 'border-slate-200 bg-white text-[#101b2d] hover:border-blue-300 hover:shadow-lg']">
          <span :class="['text-xs font-black uppercase tracking-[0.16em]', index === 0 ? 'text-blue-100' : 'text-[#086ce5]']">{{ item.label }}</span><h3 class="mt-6 text-2xl font-medium tracking-tight">{{ item.title }}</h3><p :class="['mt-3 text-sm leading-6', index === 0 ? 'text-blue-50' : 'text-slate-500']">{{ item.description }}</p><span class="mt-auto pt-8 text-xs font-black">Conhecer solução ↗</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup>
const items = [
  { label: 'Gestão', title: 'X-ERP', description: 'Financeiro, estoque, vendas e indicadores em uma única plataforma.', to: '/x-erp' },
  { label: 'Processos', title: 'X-ERP Kanban', description: 'Fluxos, responsáveis, prazos e aprovações visíveis para toda a equipe.', to: '/xerp-kanban' },
  { label: 'Fiscal', title: 'X-ERP Notas', description: 'Documentos fiscais organizados, conferidos e conectados à operação.', to: '/xerp-notas' },
  { label: 'Sob medida', title: 'Projetos digitais', description: 'Sistemas, integrações e aplicativos desenhados para o seu desafio.', to: '/software-sob-medida' }
]
</script>
