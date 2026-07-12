<template>
  <div class="min-h-screen bg-white">
    <NavBar />
    <main>
      <section class="bg-[#f3f7fc] pt-20"><div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-24 lg:px-8 lg:py-28"><div class="max-w-5xl"><p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Serviços Rentatec</p><h1 class="mt-7 max-w-5xl text-5xl font-medium leading-[0.98] tracking-[-0.055em] text-[#101b2d] sm:text-6xl lg:text-[4.65rem]">Tecnologia aplicada à <span class="text-[#086ce5]">rotina real.</span><br>Do diagnóstico à evolução.</h1><p class="mt-7 max-w-2xl text-base leading-7 text-slate-600">Serviços para conectar sistemas, automatizar processos, criar produtos digitais e sustentar operações que precisam ganhar controle.</p><div class="mt-8 flex flex-col gap-3 sm:flex-row"><NuxtLink to="/contact?interesse=servicos" class="inline-flex items-center justify-center rounded-lg bg-[#086ce5] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#075cc0]">Avaliar meu cenário ↗</NuxtLink><a href="#servicos" class="inline-flex items-center justify-center px-5 py-3.5 text-sm font-bold text-slate-700 hover:text-blue-700">Conhecer serviços →</a></div></div><div class="mt-16 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-3"><div v-for="signal in signals" :key="signal.label" class="bg-white p-6"><span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ signal.label }}</span><p class="mt-3 text-sm leading-6 text-slate-600">{{ signal.text }}</p></div></div></div></section>

      <section id="servicos" class="bg-white py-24 md:py-32"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="grid gap-10 lg:grid-cols-2 lg:items-end"><div><p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">O que fazemos</p><p class="mt-8 max-w-lg text-sm leading-6 text-slate-500">Escolha pelo desafio ou comece por um diagnóstico da operação.</p></div><h2 class="max-w-xl text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Serviços para organizar, conectar e evoluir.</h2></div><div class="mt-12 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3"><NuxtLink v-for="(service, index) in services" :key="service.title" :to="service.to" :class="['group flex min-h-[290px] flex-col p-7 transition', index === 0 ? 'bg-[#086ce5] text-white' : 'bg-white hover:bg-blue-50']"><span :class="['text-xs font-black uppercase tracking-[0.16em]', index === 0 ? 'text-blue-100' : 'text-[#086ce5]']">{{ service.label }}</span><h3 :class="['mt-6 text-xl font-medium', index === 0 ? 'text-white' : 'text-[#101b2d]']">{{ service.title }}</h3><p :class="['mt-3 text-sm leading-6', index === 0 ? 'text-blue-50' : 'text-slate-500']">{{ service.description }}</p><span class="mt-auto pt-7 text-xs font-black">{{ service.cta }} ↗</span></NuxtLink></div></div></section>

      <section class="bg-[#f3f7fc] py-24 md:py-28"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="max-w-3xl"><p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Como começamos</p><h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Primeiro entendemos onde a operação perde tempo.</h2></div><div class="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-4"><article v-for="(step, index) in steps" :key="step.title" class="min-h-[240px] rounded-xl border border-slate-200 bg-white p-7"><span class="text-xs font-black text-[#086ce5]">0{{ index + 1 }}</span><h3 class="mt-5 text-lg font-medium text-[#101b2d]">{{ step.title }}</h3><p class="mt-3 text-sm leading-6 text-slate-500">{{ step.description }}</p></article></div></div></section>

      <section class="bg-slate-950 py-24 text-white md:py-28" style="background-color:#07172f;color:#fff"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="grid gap-12 lg:grid-cols-[0.85fr_1.4fr]"><div><p class="text-xs font-black uppercase tracking-[0.2em] text-blue-300">Por que Rentatec</p><h2 class="mt-7 max-w-md text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-white md:text-5xl" style="color:#fff">Tecnologia com entendimento de operação.</h2></div><div class="grid gap-8 sm:grid-cols-3 lg:pt-14"><div v-for="value in values" :key="value.title" class="border-t border-slate-500 pt-6"><h3 class="text-base font-bold text-white" style="color:#fff">{{ value.title }}</h3><p class="mt-3 text-sm leading-6 text-slate-300">{{ value.description }}</p></div></div></div></div></section>

      <section class="bg-[#edf4fc] px-4 py-16 sm:px-6 md:py-20 lg:px-8"><div class="mx-auto flex max-w-7xl flex-col gap-8 rounded-2xl bg-[#086ce5] px-7 py-10 text-white sm:px-10 md:flex-row md:items-center md:justify-between md:px-14 md:py-12"><div><h2 class="max-w-3xl text-3xl font-medium leading-[1.05] tracking-[-0.04em] text-white md:text-5xl" style="color:#fff">Qual serviço gera mais retorno primeiro?</h2><p class="mt-4 max-w-2xl text-sm leading-6 text-blue-50">Conte o que trava sua operação. Ajudamos a definir o melhor caminho.</p></div><NuxtLink to="/contact?interesse=servicos" class="inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-6 py-3.5 text-sm font-bold text-[#086ce5] transition hover:bg-blue-50">Conversar com um especialista ↗</NuxtLink></div></section>
    </main>
    <Footer />
  </div>
</template>

<script setup>
const signals = [
  { label: 'Diagnóstico', text: 'Processos, sistemas e prioridades mapeados antes da solução.' },
  { label: 'Entrega', text: 'Projetos desenvolvidos em ciclos curtos e validados com a operação.' },
  { label: 'Evolução', text: 'Suporte, melhorias e sustentação depois da implantação.' }
]

const services = [
  { label: 'Sob medida', title: 'Software personalizado', description: 'Sistemas administrativos, portais e produtos digitais para rotinas específicas.', to: '/software-sob-medida', cta: 'Conhecer serviço' },
  { label: 'Conectividade', title: 'Integrações e automações', description: 'APIs, sincronizações e fluxos entre ERP, fiscal, CRM e plataformas.', to: '/integracoes', cta: 'Conhecer serviço' },
  { label: 'Mobilidade', title: 'Aplicativos mobile', description: 'Aplicativos integrados para equipes, clientes e operações em campo.', to: '/mobile', cta: 'Conhecer serviço' },
  { label: 'Processos', title: 'Mapeamento e automação', description: 'Diagnóstico de gargalos, regras, responsáveis, SLAs e oportunidades.', to: '/contact?interesse=processos', cta: 'Avaliar processo' },
  { label: 'ERP', title: 'Implantação e evolução', description: 'Apoio para módulos, customizações, indicadores e integrações do X-ERP.', to: '/x-erp', cta: 'Conhecer X-ERP' },
  { label: 'Continuidade', title: 'Sustentação de sistemas', description: 'Correções, melhorias, monitoramento e evolução de soluções em produção.', to: '/contact?interesse=sustentacao', cta: 'Conversar' }
]

const steps = [
  { title: 'Diagnóstico', description: 'Entendemos dores, fluxos, sistemas, volumes e indicadores.' },
  { title: 'Priorização', description: 'Definimos o caminho com melhor impacto, prazo e viabilidade.' },
  { title: 'Construção', description: 'Entregamos em ciclos curtos com validação de quem executa.' },
  { title: 'Evolução', description: 'Acompanhamos uso real, ajustes e novas necessidades.' }
]

const values = [
  { title: 'Experiência desde 2008', description: 'Conhecimento em sistemas empresariais e operações B2B.' },
  { title: 'Visão de processo', description: 'Tecnologia definida a partir da rotina, não de uma lista genérica.' },
  { title: 'Equipe próxima', description: 'Atendimento humano para implantar, sustentar e evoluir.' }
]

useSeoMeta({ title: 'Serviços de Tecnologia para Operações B2B | Rentatec', description: 'Software sob medida, integrações, aplicativos, automações e sustentação para operações B2B.' })
</script>
