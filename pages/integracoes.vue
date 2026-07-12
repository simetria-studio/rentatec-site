<template>
  <div class="min-h-screen bg-white">
    <NavBar />
    <main>
      <section class="bg-[#f3f7fc] pt-20"><div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-24 lg:px-8 lg:py-28"><div class="max-w-5xl"><p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Integrações</p><h1 class="mt-7 max-w-5xl text-5xl font-medium leading-[0.98] tracking-[-0.055em] text-[#101b2d] sm:text-6xl lg:text-[4.65rem]">Sistemas conectados.<br><span class="text-[#086ce5]">Operação sem retrabalho.</span></h1><p class="mt-7 max-w-2xl text-base leading-7 text-slate-600">Conectamos ERP, fiscal, e-commerce, CRM, bancos de dados, APIs e ferramentas internas para que informações críticas circulem com segurança e rastreabilidade.</p><div class="mt-8 flex flex-col gap-3 sm:flex-row"><NuxtLink to="/contact?interesse=integracoes" class="inline-flex items-center justify-center rounded-lg bg-[#086ce5] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#075cc0]">Avaliar uma integração ↗</NuxtLink><a href="#possibilidades" class="inline-flex items-center justify-center px-5 py-3.5 text-sm font-bold text-slate-700 hover:text-blue-700">Ver possibilidades →</a></div></div><div class="mt-16 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-3"><div v-for="signal in signals" :key="signal.label" class="bg-white p-6"><span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ signal.label }}</span><p class="mt-3 text-sm leading-6 text-slate-600">{{ signal.text }}</p></div></div></div></section>

      <section class="bg-white py-24 md:py-32"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="grid gap-10 lg:grid-cols-2 lg:items-end"><div><p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Por que integrar</p><p class="mt-8 max-w-lg text-sm leading-6 text-slate-500">Quando sistemas não conversam, a equipe vira a ponte manual entre comercial, financeiro, fiscal e operação.</p></div><h2 class="max-w-xl text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Dados certos no sistema certo, no momento certo.</h2></div><div class="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-4"><article v-for="(outcome, index) in outcomes" :key="outcome.title" :class="['flex min-h-[280px] flex-col rounded-xl border p-7', index === 0 ? 'border-[#086ce5] bg-[#086ce5] text-white' : 'border-slate-200 bg-white']"><span :class="['text-xs font-black uppercase tracking-[0.16em]', index === 0 ? 'text-blue-100' : 'text-[#086ce5]']">{{ outcome.label }}</span><h3 :class="['mt-6 text-xl font-medium', index === 0 ? 'text-white' : 'text-[#101b2d]']">{{ outcome.title }}</h3><p :class="['mt-3 text-sm leading-6', index === 0 ? 'text-blue-50' : 'text-slate-500']">{{ outcome.description }}</p></article></div></div></section>

      <section id="possibilidades" class="bg-[#f3f7fc] py-24 md:py-28"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="max-w-3xl"><p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Possibilidades</p><h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Integrações que conectam áreas e sistemas.</h2></div><div class="mt-12 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3"><article v-for="item in capabilities" :key="item.title" class="min-h-[230px] bg-white p-7"><span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ item.label }}</span><h3 class="mt-5 text-xl font-medium text-[#101b2d]">{{ item.title }}</h3><p class="mt-3 text-sm leading-6 text-slate-500">{{ item.description }}</p></article></div></div></section>

      <section class="bg-slate-950 py-24 text-white md:py-28" style="background-color:#07172f;color:#fff"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="grid gap-12 lg:grid-cols-[0.85fr_1.4fr]"><div><p class="text-xs font-black uppercase tracking-[0.2em] text-blue-300">Como integramos</p><h2 class="mt-7 max-w-md text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-white md:text-5xl" style="color:#fff">Integração segura começa por regras claras de dados.</h2><p class="mt-5 max-w-md text-sm leading-6 text-slate-300">Mapeamos origem, destino, formato, validações, frequência e tratamento de erros antes de automatizar.</p></div><div class="grid gap-8 sm:grid-cols-2 lg:pt-10"><div v-for="(step, index) in steps" :key="step.stage" class="border-t border-slate-500 pt-5"><span class="text-xs font-black text-blue-300">0{{ index + 1 }}</span><h3 class="mt-3 text-base font-bold text-white" style="color:#fff">{{ step.stage }}</h3><p class="mt-2 text-sm leading-6 text-slate-300">{{ step.description }}</p></div></div></div></div></section>

      <section class="bg-white py-24 md:py-28"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]"><div><p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Diferenciais</p><h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Visão de processo, não apenas de API.</h2><p class="mt-5 text-sm leading-6 text-slate-500">Além de conectar sistemas, cuidamos do impacto operacional da informação que passa entre eles.</p></div><div class="grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2"><div v-for="item in differentials" :key="item.title" class="bg-white p-7"><h3 class="text-lg font-medium text-[#101b2d]">{{ item.title }}</h3><p class="mt-3 text-sm leading-6 text-slate-500">{{ item.description }}</p></div></div></div></div></section>

      <section class="bg-[#edf4fc] px-4 py-16 sm:px-6 md:py-20 lg:px-8"><div class="mx-auto flex max-w-7xl flex-col gap-8 rounded-2xl bg-[#086ce5] px-7 py-10 text-white sm:px-10 md:flex-row md:items-center md:justify-between md:px-14 md:py-12"><div><h2 class="max-w-3xl text-3xl font-medium leading-[1.05] tracking-[-0.04em] text-white md:text-5xl" style="color:#fff">Quais sistemas precisam conversar?</h2><p class="mt-4 max-w-2xl text-sm leading-6 text-blue-50">Identificamos onde a integração pode reduzir retrabalho primeiro e qual o caminho mais seguro.</p></div><NuxtLink to="/contact?interesse=integracoes" class="inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-6 py-3.5 text-sm font-bold text-[#086ce5] transition hover:bg-blue-50">Conversar com um especialista ↗</NuxtLink></div></section>
    </main>
    <Footer />
  </div>
</template>

<script setup>
const signals = [
  { label: 'APIs', text: 'Conexão segura entre sistemas e plataformas.' },
  { label: 'ERP', text: 'Dados sincronizados com a rotina da operação.' },
  { label: 'Fiscal', text: 'Documentos conectados com menos trabalho manual.' }
]

const outcomes = [
  { label: 'Produtividade', title: 'Menos digitação', description: 'Informações passam entre sistemas sem depender de lançamento manual.' },
  { label: 'Confiabilidade', title: 'Menos divergência', description: 'Validações impedem que dados incompletos ou inconsistentes avancem.' },
  { label: 'Gestão', title: 'Status rastreável', description: 'Logs, tentativas, retornos e alertas ficam disponíveis para acompanhamento.' },
  { label: 'Escala', title: 'Processos previsíveis', description: 'A operação cresce sem multiplicar tarefas repetitivas e controles paralelos.' }
]

const capabilities = [
  { label: 'ERP', title: 'Sistemas de gestão', description: 'Clientes, produtos, pedidos, documentos, títulos e status operacionais sincronizados.' },
  { label: 'Fiscal', title: 'Documentos e automação fiscal', description: 'Notas, documentos recebidos, validações e integrações fiscais.' },
  { label: 'Comercial', title: 'CRM, pedidos e atendimento', description: 'Funil, propostas, pedidos, contratos e histórico do cliente conectados.' },
  { label: 'E-commerce', title: 'Lojas e marketplaces', description: 'Pedidos, estoque, faturamento, expedição e atualização de status.' },
  { label: 'Dados', title: 'APIs e bancos de dados', description: 'Serviços REST, filas, importações e tratamento de dados legados.' },
  { label: 'Alertas', title: 'Monitoramento de falhas', description: 'Logs, reprocessamento e notificações para manter a operação informada.' }
]

const steps = [
  { stage: 'Mapeamento', description: 'Identificamos sistemas, dados, responsáveis, erros e regras de negócio.' },
  { stage: 'Contrato', description: 'Definimos campos, formatos, autenticação, frequência e critérios de sucesso.' },
  { stage: 'Implementação', description: 'Construímos conectores, rotinas, APIs, filas ou importações.' },
  { stage: 'Validação', description: 'Testamos dados reais, exceções, reprocessamento e conciliação.' },
  { stage: 'Monitoramento', description: 'Acompanhamos execução, falhas, logs e ajustes em produção.' }
]

const differentials = [
  { title: 'Validação antes da automação', description: 'Campos, regras e exceções são tratados para não automatizar erros em escala.' },
  { title: 'Rastreabilidade', description: 'Logs mostram o que foi enviado, recebido, recusado ou reprocessado.' },
  { title: 'Aderência ao legado', description: 'Trabalhamos com APIs, bancos, arquivos e sistemas já existentes.' },
  { title: 'Menos dependência manual', description: 'A equipe deixa de ser a ponte entre sistemas e atua sobre exceções.' }
]

useSeoMeta({
  title: 'Integrações de Sistemas, ERP e APIs | Rentatec',
  description: 'Integrações entre ERP, fiscal, e-commerce, CRM, APIs e sistemas internos para reduzir retrabalho.'
})
</script>
