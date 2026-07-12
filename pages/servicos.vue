<template>
  <div class="min-h-screen bg-white">
    <NavBar />
    <main>
      <section class="bg-[#f3f7fc] pt-20"><div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-24 lg:px-8 lg:py-28"><div class="max-w-5xl"><p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Software sob medida</p><h1 class="mt-7 max-w-5xl text-5xl font-medium leading-[0.98] tracking-[-0.055em] text-[#101b2d] sm:text-6xl lg:text-[4.65rem]">Seu processo real.<br><span class="text-[#086ce5]">O sistema certo.</span></h1><p class="mt-7 max-w-2xl text-base leading-7 text-slate-600">Desenhamos, desenvolvemos e sustentamos sistemas para rotinas financeiras, fiscais, operacionais e administrativas que não cabem em ferramentas genéricas.</p><div class="mt-8 flex flex-col gap-3 sm:flex-row"><NuxtLink to="/contact?interesse=software-sob-medida" class="inline-flex items-center justify-center rounded-lg bg-[#086ce5] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#075cc0]">Avaliar meu projeto ↗</NuxtLink><a href="#capacidades" class="inline-flex items-center justify-center px-5 py-3.5 text-sm font-bold text-slate-700 hover:text-blue-700">Ver capacidades →</a></div></div><div class="mt-16 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-3"><div v-for="signal in signals" :key="signal.label" class="bg-white p-6"><span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ signal.label }}</span><p class="mt-3 text-sm leading-6 text-slate-600">{{ signal.text }}</p></div></div></div></section>

      <section class="bg-white py-24 md:py-32"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="grid gap-10 lg:grid-cols-2 lg:items-end"><div><p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Por que sob medida</p><p class="mt-8 max-w-lg text-sm leading-6 text-slate-500">Quando a ferramenta não acompanha a operação, a equipe cria atalhos caros, planilhas paralelas e aprovações por mensagem.</p></div><h2 class="max-w-xl text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Tecnologia desenhada para reduzir improviso.</h2></div><div class="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-4"><article v-for="(outcome, index) in outcomes" :key="outcome.title" :class="['flex min-h-[280px] flex-col rounded-xl border p-7', index === 0 ? 'border-[#086ce5] bg-[#086ce5] text-white' : 'border-slate-200 bg-white']"><span :class="['text-xs font-black uppercase tracking-[0.16em]', index === 0 ? 'text-blue-100' : 'text-[#086ce5]']">{{ outcome.label }}</span><h3 :class="['mt-6 text-xl font-medium', index === 0 ? 'text-white' : 'text-[#101b2d]']">{{ outcome.title }}</h3><p :class="['mt-3 text-sm leading-6', index === 0 ? 'text-blue-50' : 'text-slate-500']">{{ outcome.description }}</p></article></div></div></section>

      <section id="capacidades" class="bg-[#f3f7fc] py-24 md:py-28"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="max-w-3xl"><p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Capacidades</p><h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">O que desenvolvemos para a operação.</h2></div><div class="mt-12 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3"><article v-for="item in capabilities" :key="item.title" class="min-h-[230px] bg-white p-7"><span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ item.label }}</span><h3 class="mt-5 text-xl font-medium text-[#101b2d]">{{ item.title }}</h3><p class="mt-3 text-sm leading-6 text-slate-500">{{ item.description }}</p></article></div></div></section>

      <section class="bg-slate-950 py-24 text-white md:py-28" style="background-color:#07172f;color:#fff"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="grid gap-12 lg:grid-cols-[0.85fr_1.4fr]"><div><p class="text-xs font-black uppercase tracking-[0.2em] text-blue-300">Nosso método</p><h2 class="mt-7 max-w-md text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-white md:text-5xl" style="color:#fff">Um projeto começa pelo diagnóstico da rotina.</h2><p class="mt-5 max-w-md text-sm leading-6 text-slate-300">Alinhamos processo, responsáveis, dados e integrações antes de escrever código.</p></div><div class="grid gap-8 sm:grid-cols-2 lg:pt-10"><div v-for="(step, index) in steps" :key="step.stage" class="border-t border-slate-500 pt-5"><span class="text-xs font-black text-blue-300">0{{ index + 1 }}</span><h3 class="mt-3 text-base font-bold text-white" style="color:#fff">{{ step.stage }}</h3><p class="mt-2 text-sm leading-6 text-slate-300">{{ step.description }}</p></div></div></div></div></section>

      <section class="bg-white py-24 md:py-28"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]"><div><p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Diferenciais</p><h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Tecnologia com entendimento de operação.</h2><p class="mt-5 text-sm leading-6 text-slate-500">O foco é construir uma ferramenta que funcione no dia a dia e tenha evolução viável.</p></div><div class="grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2"><div v-for="item in differentials" :key="item.title" class="bg-white p-7"><h3 class="text-lg font-medium text-[#101b2d]">{{ item.title }}</h3><p class="mt-3 text-sm leading-6 text-slate-500">{{ item.description }}</p></div></div></div></div></section>

      <section class="bg-[#edf4fc] px-4 py-16 sm:px-6 md:py-20 lg:px-8"><div class="mx-auto flex max-w-7xl flex-col gap-8 rounded-2xl bg-[#086ce5] px-7 py-10 text-white sm:px-10 md:flex-row md:items-center md:justify-between md:px-14 md:py-12"><div><h2 class="max-w-3xl text-3xl font-medium leading-[1.05] tracking-[-0.04em] text-white md:text-5xl" style="color:#fff">Onde um sistema sob medida gera mais retorno?</h2><p class="mt-4 max-w-2xl text-sm leading-6 text-blue-50">Conte o que trava sua operação. Ajudamos a avaliar o melhor caminho.</p></div><NuxtLink to="/contact?interesse=software-sob-medida" class="inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-6 py-3.5 text-sm font-bold text-[#086ce5] transition hover:bg-blue-50">Conversar com um especialista ↗</NuxtLink></div></section>
    </main>
    <Footer />
  </div>
</template>

<script setup>
definePageMeta({ alias: ['/software-sob-medida'] })

const signals = [
  { label: 'Desde 2008', text: 'Experiência em sistemas empresariais e operações B2B.' },
  { label: 'Integração', text: 'ERP, fiscal, dados e ferramentas conectados desde o desenho.' },
  { label: 'Evolução', text: 'Suporte, melhorias e sustentação depois da entrega.' }
]

const outcomes = [
  { label: 'Controle', title: 'Rotina padronizada', description: 'Fluxos, regras e responsabilidades ficam dentro do sistema.' },
  { label: 'Dados', title: 'Informação confiável', description: 'Histórico, status e indicadores em uma base consultável.' },
  { label: 'Integração', title: 'Menos retrabalho', description: 'Sistemas conversam sem depender de exportações manuais.' },
  { label: 'Evolução', title: 'Sistema que acompanha', description: 'Novos módulos e regras entram conforme a operação muda.' }
]

const capabilities = [
  { label: 'Backoffice', title: 'Sistemas administrativos', description: 'Financeiro, fiscal, atendimento, documentos e rotinas internas.' },
  { label: 'Workflow', title: 'Aprovações e SLAs', description: 'Responsáveis, prazos, status, alertas e histórico de decisões.' },
  { label: 'Integrações', title: 'Conexão entre sistemas', description: 'APIs, importações e sincronizações entre ERP, CRM e plataformas.' },
  { label: 'Dados', title: 'Dashboards operacionais', description: 'Indicadores para volume, gargalos, pendências e desempenho.' },
  { label: 'Portais', title: 'Acesso para clientes e equipes', description: 'Solicitações, consulta de status, documentos e autoatendimento.' },
  { label: 'Sustentação', title: 'Evolução contínua', description: 'Correções, melhorias, novas regras e acompanhamento técnico.' }
]

const steps = [
  { stage: 'Diagnóstico', description: 'Entendemos dores, fluxos, sistemas, volumes e indicadores.' },
  { stage: 'Desenho', description: 'Definimos escopo, telas, regras, permissões e integrações.' },
  { stage: 'Construção', description: 'Desenvolvemos em ciclos curtos, validando com a operação.' },
  { stage: 'Implantação', description: 'Apoiamos testes, treinamento e entrada em produção.' },
  { stage: 'Evolução', description: 'Sustentamos e ampliamos o sistema conforme novas necessidades.' }
]

const differentials = [
  { title: 'Escopo conectado ao processo', description: 'A solução nasce do fluxo real, não de uma lista genérica.' },
  { title: 'Integração desde o início', description: 'Sistemas e dados entram no desenho para evitar novas ilhas.' },
  { title: 'Entrega com sustentação', description: 'Há suporte para ajustes, correções e evolução após a publicação.' },
  { title: 'Linguagem de negócio', description: 'Decisões técnicas são traduzidas em impacto, prazo e prioridade.' }
]

useSeoMeta({ title: 'Software Sob Medida para Operações B2B | Rentatec', description: 'Desenvolvimento de software sob medida para financeiro, fiscal, backoffice, integrações e rotinas operacionais.' })
</script>
