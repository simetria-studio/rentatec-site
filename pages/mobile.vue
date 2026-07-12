<template>
  <div class="min-h-screen bg-white">
    <NavBar />
    <main>
      <section class="bg-[#f3f7fc] pt-20"><div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-24 lg:px-8 lg:py-28"><div class="max-w-5xl"><p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Aplicativos mobile</p><h1 class="mt-7 max-w-5xl text-5xl font-medium leading-[0.98] tracking-[-0.055em] text-[#101b2d] sm:text-6xl lg:text-[4.65rem]">A operação na palma da mão.<br><span class="text-[#086ce5]">Os dados no lugar certo.</span></h1><p class="mt-7 max-w-2xl text-base leading-7 text-slate-600">Desenvolvemos aplicativos para equipes de campo, clientes, coleta de dados, solicitações e aprovações integradas ao ERP e aos sistemas internos.</p><div class="mt-8 flex flex-col gap-3 sm:flex-row"><NuxtLink to="/contact?interesse=mobile" class="inline-flex items-center justify-center rounded-lg bg-[#086ce5] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#075cc0]">Avaliar uma ideia de app ↗</NuxtLink><a href="#aplicacoes" class="inline-flex items-center justify-center px-5 py-3.5 text-sm font-bold text-slate-700 hover:text-blue-700">Ver aplicações →</a></div></div><div class="mt-16 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-3"><div v-for="signal in signals" :key="signal.label" class="bg-white p-6"><span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ signal.label }}</span><p class="mt-3 text-sm leading-6 text-slate-600">{{ signal.text }}</p></div></div></div></section>

      <section class="bg-white py-24 md:py-32"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="grid gap-10 lg:grid-cols-2 lg:items-end"><div><p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Mobile operacional</p><p class="mt-8 max-w-lg text-sm leading-6 text-slate-500">Quando a operação sai do escritório, o controle não precisa virar mensagem, foto solta e planilha.</p></div><h2 class="max-w-xl text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Um aplicativo como extensão da operação.</h2></div><div class="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-4"><article v-for="(outcome, index) in outcomes" :key="outcome.title" :class="['flex min-h-[280px] flex-col rounded-xl border p-7', index === 0 ? 'border-[#086ce5] bg-[#086ce5] text-white' : 'border-slate-200 bg-white']"><span :class="['text-xs font-black uppercase tracking-[0.16em]', index === 0 ? 'text-blue-100' : 'text-[#086ce5]']">{{ outcome.label }}</span><h3 :class="['mt-6 text-xl font-medium', index === 0 ? 'text-white' : 'text-[#101b2d]']">{{ outcome.title }}</h3><p :class="['mt-3 text-sm leading-6', index === 0 ? 'text-blue-50' : 'text-slate-500']">{{ outcome.description }}</p></article></div></div></section>

      <section id="aplicacoes" class="bg-[#f3f7fc] py-24 md:py-28"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="max-w-3xl"><p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Aplicações</p><h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Onde um aplicativo simplifica a rotina.</h2></div><div class="mt-12 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3"><article v-for="item in capabilities" :key="item.title" class="min-h-[230px] bg-white p-7"><span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ item.label }}</span><h3 class="mt-5 text-xl font-medium text-[#101b2d]">{{ item.title }}</h3><p class="mt-3 text-sm leading-6 text-slate-500">{{ item.description }}</p></article></div></div></section>

      <section class="bg-slate-950 py-24 text-white md:py-28" style="background-color:#07172f;color:#fff"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="grid gap-12 lg:grid-cols-[0.85fr_1.4fr]"><div><p class="text-xs font-black uppercase tracking-[0.2em] text-blue-300">Como desenvolvemos</p><h2 class="mt-7 max-w-md text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-white md:text-5xl" style="color:#fff">Do fluxo operacional ao aplicativo publicado.</h2><p class="mt-5 max-w-md text-sm leading-6 text-slate-300">A construção começa pelo processo, pelos usuários e pelos dados que o aplicativo precisa movimentar.</p></div><div class="grid gap-8 sm:grid-cols-2 lg:pt-10"><div v-for="(step, index) in steps" :key="step.stage" class="border-t border-slate-500 pt-5"><span class="text-xs font-black text-blue-300">0{{ index + 1 }}</span><h3 class="mt-3 text-base font-bold text-white" style="color:#fff">{{ step.stage }}</h3><p class="mt-2 text-sm leading-6 text-slate-300">{{ step.description }}</p></div></div></div></div></section>

      <section class="bg-white py-24 md:py-28"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]"><div><p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Diferenciais</p><h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Mobile pensado para a rotina, não só para a interface.</h2></div><div class="grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2"><div v-for="item in differentials" :key="item.title" class="bg-white p-7"><h3 class="text-lg font-medium text-[#101b2d]">{{ item.title }}</h3><p class="mt-3 text-sm leading-6 text-slate-500">{{ item.description }}</p></div></div></div></div></section>

      <section class="bg-[#edf4fc] px-4 py-16 sm:px-6 md:py-20 lg:px-8"><div class="mx-auto flex max-w-7xl flex-col gap-8 rounded-2xl bg-[#086ce5] px-7 py-10 text-white sm:px-10 md:flex-row md:items-center md:justify-between md:px-14 md:py-12"><div><h2 class="max-w-3xl text-3xl font-medium leading-[1.05] tracking-[-0.04em] text-white md:text-5xl" style="color:#fff">Qual rotina merece virar aplicativo?</h2><p class="mt-4 max-w-2xl text-sm leading-6 text-blue-50">Avaliamos se o melhor caminho é app, portal, integração ou automação.</p></div><NuxtLink to="/contact?interesse=mobile" class="inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-6 py-3.5 text-sm font-bold text-[#086ce5] transition hover:bg-blue-50">Conversar com um especialista ↗</NuxtLink></div></section>
    </main>
    <Footer />
  </div>
</template>

<script setup>
const signals = [
  { label: 'Campo', text: 'Coleta e execução fora do escritório.' },
  { label: 'Clientes', text: 'Portais e autoatendimento pelo celular.' },
  { label: 'ERP', text: 'Dados conectados à operação interna.' }
]

const outcomes = [
  { label: 'Execução', title: 'Dados na origem', description: 'A informação é registrada no momento da execução, com menos perda de contexto.' },
  { label: 'Controle', title: 'Status em tempo real', description: 'Gestores acompanham solicitações, entregas e aprovações sem cobrança manual.' },
  { label: 'Cliente', title: 'Autoatendimento', description: 'Usuários enviam dados e consultam andamento sem depender do time interno.' },
  { label: 'Integração', title: 'Menos retrabalho', description: 'O aplicativo alimenta sistemas internos e reduz recadastro de informações.' }
]

const capabilities = [
  { label: 'Campo', title: 'Equipe externa e visitas', description: 'Atendimento, checklists, fotos, localização e status de execução.' },
  { label: 'Clientes', title: 'Portal mobile', description: 'Solicitações, documentos, pedidos e abertura de chamados.' },
  { label: 'Aprovação', title: 'Decisões rápidas', description: 'Compras, despesas, contratos e documentos aprovados pelo celular.' },
  { label: 'Coleta', title: 'Formulários operacionais', description: 'Dados estruturados com validações, anexos e envio para sistemas internos.' },
  { label: 'Notificações', title: 'Alertas e pendências', description: 'Avisos para prazos, mudanças de status, tarefas e exceções.' },
  { label: 'Integração', title: 'ERP e APIs', description: 'Sincronização de dados com sistemas de gestão e bancos internos.' }
]

const steps = [
  { stage: 'Diagnóstico', description: 'Mapeamos usuários, ambiente, dados, integrações e regras.' },
  { stage: 'Protótipo', description: 'Definimos jornadas, telas, permissões e estados de uso.' },
  { stage: 'Desenvolvimento', description: 'Construímos aplicativo, backend, autenticação e APIs.' },
  { stage: 'Teste', description: 'Validamos usabilidade, dispositivos, dados e cenários offline.' },
  { stage: 'Publicação', description: 'Apoiamos lojas, distribuição, monitoramento e evolução.' }
]

const differentials = [
  { title: 'Integração como premissa', description: 'O aplicativo nasce conectado aos sistemas que já sustentam a empresa.' },
  { title: 'Experiência prática', description: 'Fluxos são desenhados para uso real em campo ou atendimento.' },
  { title: 'Controle de dados', description: 'Validações, permissões e histórico evitam informação solta.' },
  { title: 'Evolução contínua', description: 'Novas funcionalidades são priorizadas conforme uso e demanda.' }
]

useSeoMeta({ title: 'Aplicativos Operacionais e Mobile B2B | Rentatec', description: 'Desenvolvimento de aplicativos para equipes, clientes, coleta de dados, aprovações e integração com ERP.' })
</script>
