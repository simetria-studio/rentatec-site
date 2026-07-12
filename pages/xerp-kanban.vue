<template>
  <div class="min-h-screen bg-white">
    <NavBar />

    <main>
      <section class="bg-[#f3f7fc] pt-20">
        <div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-24 lg:px-8 lg:py-28">
          <div class="max-w-5xl">
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">X-ERP Kanban</p>
            <h1 class="mt-7 max-w-5xl text-5xl font-medium leading-[0.98] tracking-[-0.055em] text-[#101b2d] sm:text-6xl lg:text-[4.65rem]">Processos com <span class="text-[#086ce5]">dono e prazo.</span><br>Gestão com mais clareza.</h1>
            <p class="mt-7 max-w-2xl text-base leading-7 text-slate-600">Organize fluxos entre áreas, automatize aprovações, acompanhe SLAs e transforme demandas soltas em uma rotina operacional rastreável.</p>
            <div class="mt-8 flex flex-col gap-3 sm:flex-row"><NuxtLink to="/contact?interesse=kanban" class="inline-flex items-center justify-center rounded-lg bg-[#086ce5] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#075cc0]">Avaliar meu fluxo com Kanban ↗</NuxtLink><a href="#aplicacoes" class="inline-flex items-center justify-center px-5 py-3.5 text-sm font-bold text-slate-700 hover:text-blue-700">Ver onde aplicar →</a></div>
          </div>
          <div class="mt-16 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-3"><div v-for="signal in signals" :key="signal.label" class="bg-white p-6"><span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ signal.label }}</span><p class="mt-3 text-sm leading-6 text-slate-600">{{ signal.text }}</p></div></div>
        </div>
      </section>

      <section class="bg-white py-24 md:py-32">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-10 lg:grid-cols-2 lg:items-end"><div><p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Controle operacional</p><p class="mt-8 max-w-lg text-sm leading-6 text-slate-500">Quando o processo depende de mensagens e planilhas, a gestão descobre o atraso tarde demais.</p></div><h2 class="max-w-xl text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Cada demanda em uma trilha clara, do início à conclusão.</h2></div>
          <div class="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-4"><article v-for="(outcome, index) in outcomes" :key="outcome.title" :class="['flex min-h-[290px] flex-col rounded-xl border p-7', index === 0 ? 'border-[#086ce5] bg-[#086ce5] text-white' : 'border-slate-200 bg-white']"><span :class="['text-xs font-black uppercase tracking-[0.16em]', index === 0 ? 'text-blue-100' : 'text-[#086ce5]']">{{ outcome.label }}</span><h3 :class="['mt-6 text-xl font-medium', index === 0 ? 'text-white' : 'text-[#101b2d]']">{{ outcome.title }}</h3><p :class="['mt-3 text-sm leading-6', index === 0 ? 'text-blue-50' : 'text-slate-500']">{{ outcome.description }}</p></article></div>
        </div>
      </section>

      <section id="aplicacoes" class="bg-[#f3f7fc] py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl"><p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Onde aplicar</p><h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Um Kanban adaptado à rotina de cada área.</h2></div>
          <div class="mt-12 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3"><article v-for="capability in capabilities" :key="capability.title" class="min-h-[230px] bg-white p-7"><span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ capability.label }}</span><h3 class="mt-5 text-xl font-medium text-[#101b2d]">{{ capability.title }}</h3><p class="mt-3 text-sm leading-6 text-slate-500">{{ capability.description }}</p></article></div>
        </div>
      </section>

      <section class="bg-slate-950 py-24 text-white md:py-28" style="background-color:#07172f;color:#fff">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-12 lg:grid-cols-[0.85fr_1.4fr]"><div><p class="text-xs font-black uppercase tracking-[0.2em] text-blue-300">Como funciona</p><h2 class="mt-7 max-w-md text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-white md:text-5xl" style="color:#fff">O processo vira um fluxo simples de executar e acompanhar.</h2></div><div class="grid gap-8 sm:grid-cols-2 lg:pt-12"><div v-for="(step, index) in steps" :key="step.stage" class="border-t border-slate-500 pt-5"><span class="text-xs font-black text-blue-300">0{{ index + 1 }}</span><h3 class="mt-3 text-base font-bold text-white" style="color:#fff">{{ step.stage }}</h3><p class="mt-2 text-sm leading-6 text-slate-300">{{ step.description }}</p></div></div></div>
        </div>
      </section>

      <section class="bg-white py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]"><div><p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Mais que um quadro</p><h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Processo com regra, histórico e dado de gestão.</h2></div><div class="grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2"><div v-for="item in differentials" :key="item.title" class="bg-white p-7"><h3 class="text-lg font-medium text-[#101b2d]">{{ item.title }}</h3><p class="mt-3 text-sm leading-6 text-slate-500">{{ item.description }}</p></div></div></div></div>
      </section>

      <section class="bg-[#edf4fc] px-4 py-16 sm:px-6 md:py-20 lg:px-8"><div class="mx-auto flex max-w-7xl flex-col gap-8 rounded-2xl bg-[#086ce5] px-7 py-10 text-white sm:px-10 md:flex-row md:items-center md:justify-between md:px-14 md:py-12"><div><h2 class="max-w-3xl text-3xl font-medium leading-[1.05] tracking-[-0.04em] text-white md:text-5xl" style="color:#fff">Vamos mapear seu primeiro fluxo?</h2><p class="mt-4 max-w-2xl text-sm leading-6 text-blue-50">Conte quais processos hoje dependem de cobrança manual. A Rentatec ajuda a desenhar uma rotina mais previsível.</p></div><NuxtLink to="/contact?interesse=kanban" class="inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-6 py-3.5 text-sm font-bold text-[#086ce5] transition hover:bg-blue-50">Conversar com um especialista ↗</NuxtLink></div></section>
    </main>

    <Footer />
  </div>
</template>

<script setup>
const signals = [
  { label: 'SLA', text: 'Prazos e atrasos visíveis antes de virarem problema.' },
  { label: 'Fluxos', text: 'Etapas, responsáveis e regras claras para cada demanda.' },
  { label: 'Histórico', text: 'Decisões, documentos e mudanças sempre registrados.' }
]

const outcomes = [
  { label: 'Visibilidade', title: 'Tudo em uma fila controlada', description: 'Demandas deixam de ficar espalhadas e passam a ter status, responsável e prioridade.' },
  { label: 'Prazo', title: 'SLA acompanhável', description: 'Atrasos e urgências ficam visíveis antes de afetarem a operação.' },
  { label: 'Governança', title: 'Aprovação com histórico', description: 'Decisões, comentários e documentos permanecem registrados no fluxo.' },
  { label: 'Gestão', title: 'Indicadores nativos', description: 'Volume, etapa, gargalo e carga por responsável ajudam a priorizar melhorias.' }
]

const capabilities = [
  { label: 'Contratos', title: 'Jurídico e comercial', description: 'Elaboração, revisão, aprovação, assinatura e renovação com responsáveis e prazos.' },
  { label: 'RH', title: 'Admissão, desligamento e férias', description: 'Solicitações internas, documentos, aprovações e rotinas de pessoas.' },
  { label: 'Compras', title: 'Requisições e aprovações', description: 'Pedidos, cotações, alçadas e acompanhamento de pendências.' },
  { label: 'Financeiro', title: 'Solicitações e prestação de contas', description: 'Reembolsos, demandas internas, documentos e aprovações.' },
  { label: 'Projetos', title: 'Backlog e entregas', description: 'Priorização, execução, validação e conclusão com histórico.' },
  { label: 'Atendimento', title: 'Demandas recorrentes', description: 'Triagem, repasse entre áreas, status, SLA e análise de recorrência.' }
]

const steps = [
  { stage: 'Modelagem', description: 'Definimos etapas, campos, responsáveis, prazos e regras de passagem.' },
  { stage: 'Entrada', description: 'Demandas entram por formulário, integração ou cadastro controlado.' },
  { stage: 'Execução', description: 'Cada etapa tem dono, status, comentários, anexos e histórico.' },
  { stage: 'Automação', description: 'Alertas, repasses e aprovações reduzem a cobrança manual.' }
]

const differentials = [
  { title: 'Fluxo adaptado à operação', description: 'Cada área pode ter etapas, campos e regras próprias.' },
  { title: 'Automação com controle', description: 'Repasses e alertas automáticos mantêm responsabilidade e histórico.' },
  { title: 'Indicadores de execução', description: 'A gestão enxerga gargalos sem consolidar planilhas manualmente.' },
  { title: 'Integração com sistemas', description: 'O Kanban se conecta a dados e ferramentas já usadas pela empresa.' }
]

useSeoMeta({
  title: 'X-ERP Kanban | Processos, SLA e Aprovações | Rentatec',
  description: 'Organize processos, aprovações, SLAs, responsáveis e indicadores com o X-ERP Kanban.'
})
</script>
