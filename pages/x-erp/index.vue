<template>
  <div class="min-h-screen bg-white">
    <NavBar />
    <main>
      <section class="bg-[#f3f7fc] pt-20">
        <div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-24 lg:px-8 lg:py-28">
          <div class="max-w-5xl">
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">X-ERP</p>
            <h1 class="mt-7 max-w-5xl text-5xl font-medium leading-[0.98] tracking-[-0.055em] text-[#101b2d] sm:text-6xl lg:text-[4.65rem]">Sua empresa integrada.<br><span class="text-[#086ce5]">Sua gestão mais simples.</span></h1>
            <p class="mt-7 max-w-2xl text-base leading-7 text-slate-600">Financeiro, estoque, vendas, fiscal, produção, pessoas e indicadores em uma base de gestão previsível e adaptável à sua operação.</p>
            <div class="mt-8 flex flex-col gap-3 sm:flex-row">
              <NuxtLink to="/contact?interesse=x-erp" class="inline-flex items-center justify-center rounded-lg bg-[#086ce5] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#075cc0]">Agendar diagnóstico do X-ERP ↗</NuxtLink>
              <a href="#modulos" class="inline-flex items-center justify-center px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:text-blue-700">Ver módulos →</a>
            </div>
            <p class="mt-4 text-xs font-semibold text-slate-500">Diagnóstico gratuito • Implantação assistida pela equipe Rentatec</p>
          </div>
          <div class="mt-16 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-3">
            <div v-for="signal in signals" :key="signal.label" class="bg-white p-6">
              <span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ signal.label }}</span>
              <p class="mt-3 text-sm leading-6 text-slate-600">{{ signal.text }}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-white py-24 md:py-32">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Visão da operação</p>
              <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Dados que nascem da execução e chegam prontos à gestão.</h2>
              <p class="mt-5 text-sm leading-6 text-slate-500">O X-ERP conecta rotinas essenciais e reduz planilhas paralelas, lançamentos duplicados e decisões no escuro.</p>
            </div>
            <div class="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-3 shadow-xl shadow-slate-900/5">
              <img src="/assets/images/dashinicial.png" alt="Painel inicial de indicadores operacionais e fiscais do X-ERP" class="w-full rounded-lg border border-slate-200 bg-white object-cover object-top" />
            </div>
          </div>
        </div>
      </section>

      <section id="modulos" class="bg-[#f3f7fc] py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-10 lg:grid-cols-2 lg:items-end">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Módulos X-ERP</p>
              <p class="mt-8 max-w-lg text-sm leading-6 text-slate-500">Comece pela área que mais precisa de controle e evolua sobre a mesma base integrada.</p>
            </div>
            <h2 class="max-w-xl text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Uma plataforma para toda a operação.</h2>
          </div>
          <div class="mt-12 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3">
            <NuxtLink
              v-for="(module, index) in xerpModules"
              :key="module.key"
              :to="module.path"
              :class="[
                'group flex min-h-[260px] flex-col p-7 transition',
                index === 0 ? 'bg-[#086ce5] text-white' : 'bg-white hover:bg-blue-50'
              ]"
            >
              <span :class="['text-xs font-black uppercase tracking-[0.16em]', index === 0 ? 'text-blue-100' : 'text-[#086ce5]']">Módulo</span>
              <h3 :class="['mt-5 text-xl font-medium', index === 0 ? 'text-white' : 'text-[#101b2d]']">{{ module.title }}</h3>
              <p :class="['mt-3 text-sm leading-6', index === 0 ? 'text-blue-50' : 'text-slate-500']">{{ module.description }}</p>
              <span class="mt-auto pt-7 text-xs font-black">Conhecer módulo ↗</span>
            </NuxtLink>
          </div>
        </div>
      </section>

      <section id="dados" class="bg-white py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-10 lg:grid-cols-2 lg:items-end">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Arquitetura de dados</p>
              <p class="mt-8 max-w-lg text-sm leading-6 text-slate-500">Entenda como cada registro sai da ponta operacional, passa por validações de negócio e vira indicador gerencial auditável.</p>
            </div>
            <h2 class="max-w-xl text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Do lançamento diário ao indicador de resultado.</h2>
          </div>

          <div class="mt-12 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-4">
            <article v-for="stage in dataArchitecture" :key="stage.step" class="flex flex-col bg-white p-7">
              <span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ stage.step }}</span>
              <h3 class="mt-5 text-xl font-medium text-[#101b2d]">{{ stage.title }}</h3>
              <p class="mt-3 text-sm leading-6 text-slate-500">{{ stage.description }}</p>
              <p class="mt-auto border-t border-slate-200 pt-4 text-xs font-semibold leading-5 text-[#101b2d]">{{ stage.outputs }}</p>
            </article>
          </div>
        </div>
      </section>

      <section class="bg-[#f3f7fc] py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl">
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Onde gera controle</p>
            <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Áreas conectadas, sem perder a visão de cada rotina.</h2>
          </div>
          <div class="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            <article
              v-for="(area, index) in operationAreas"
              :key="area.title"
              :class="[
                'min-h-[260px] rounded-xl border p-7',
                index === 0 ? 'border-[#086ce5] bg-[#086ce5] text-white' : 'border-slate-200 bg-white'
              ]"
            >
              <span :class="['text-xs font-black uppercase tracking-[0.16em]', index === 0 ? 'text-blue-100' : 'text-[#086ce5]']">{{ area.label }}</span>
              <h3 :class="['mt-6 text-xl font-medium', index === 0 ? 'text-white' : 'text-[#101b2d]']">{{ area.title }}</h3>
              <p :class="['mt-3 text-sm leading-6', index === 0 ? 'text-blue-50' : 'text-slate-500']">{{ area.description }}</p>
            </article>
          </div>
        </div>
      </section>

      <section class="bg-slate-950 py-24 text-white md:py-28" style="background-color:#07172f;color:#fff">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-12 lg:grid-cols-[0.85fr_1.4fr]">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-blue-300">Por que X-ERP</p>
              <h2 class="mt-7 max-w-md text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-white md:text-5xl" style="color:#fff">ERP adaptado à rotina real da empresa.</h2>
            </div>
            <div class="grid gap-8 sm:grid-cols-3 lg:pt-14">
              <div v-for="item in differentiators" :key="item.title" class="border-t border-slate-500 pt-6">
                <h3 class="text-base font-bold text-white" style="color:#fff">{{ item.title }}</h3>
                <p class="mt-3 text-sm leading-6 text-slate-300">{{ item.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-white py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Setores atendidos</p>
              <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Para operações com processos e controles exigentes.</h2>
            </div>
            <div class="grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200">
              <article v-for="sector in sectors" :key="sector.title" class="bg-white p-7">
                <h3 class="text-xl font-medium text-[#101b2d]">{{ sector.title }}</h3>
                <p class="mt-3 text-sm leading-6 text-slate-500">{{ sector.description }}</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-[#f3f7fc] py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl">
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Ecossistema X-ERP</p>
            <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Expanda o ERP com processos governados e automação fiscal por IA.</h2>
          </div>

          <div class="mt-12 grid gap-4 md:grid-cols-2">
            <NuxtLink
              v-for="companion in ecosystemCompanions"
              :key="companion.title"
              :to="companion.to"
              class="group flex flex-col rounded-xl border border-slate-200 bg-white p-7 transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg"
            >
              <span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ companion.label }}</span>
              <h3 class="mt-5 text-2xl font-medium text-[#101b2d]">{{ companion.title }}</h3>
              <p class="mt-3 text-sm leading-6 text-slate-500">{{ companion.description }}</p>
              <span class="mt-auto pt-7 text-xs font-black text-[#086ce5]">{{ companion.cta }} ↗</span>
            </NuxtLink>
          </div>
        </div>
      </section>

      <section id="faq" class="bg-white py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Perguntas frequentes</p>
              <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Dúvidas sobre dados, módulos e implantação do X-ERP.</h2>
            </div>

            <div class="divide-y divide-slate-200 border-y border-slate-200">
              <details v-for="faq in faqs" :key="faq.question" class="group py-6">
                <summary class="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-bold text-[#101b2d]">
                  <span>{{ faq.question }}</span>
                  <span class="shrink-0 text-lg font-medium text-[#086ce5] transition group-open:rotate-45">+</span>
                </summary>
                <p class="mt-3 text-sm leading-6 text-slate-600">{{ faq.answer }}</p>
              </details>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-[#edf4fc] px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div class="mx-auto flex max-w-7xl flex-col gap-8 rounded-2xl bg-[#086ce5] px-7 py-10 text-white sm:px-10 md:flex-row md:items-center md:justify-between md:px-14 md:py-12">
          <div>
            <h2 class="max-w-3xl text-3xl font-medium leading-[1.05] tracking-[-0.04em] text-white md:text-5xl" style="color:#fff">O X-ERP encaixa na sua operação?</h2>
            <p class="mt-4 max-w-2xl text-sm leading-6 text-blue-50">Mapeamos áreas, volume, integrações e prioridades antes de avançar.</p>
          </div>
          <NuxtLink to="/contact?interesse=x-erp" class="inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-6 py-3.5 text-sm font-bold text-[#086ce5] transition hover:bg-blue-50">Agendar diagnóstico ↗</NuxtLink>
        </div>
      </section>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { xerpModules } from '~/data/xerpModules'

const signals = [
  { label: 'Gestão', text: 'Rotinas administrativas e operacionais em uma única plataforma.' },
  { label: 'Dados', text: 'Indicadores confiáveis que nascem da execução diária.' },
  { label: 'Integração', text: 'Áreas conectadas sobre a mesma base de informação.' }
]

const dataArchitecture = [
  {
    step: '01 · Entrada operacional',
    title: 'Dados que nascem na rotina',
    description: 'Pedidos, compras, recebimentos, notas fiscais, ordens de produção e lançamentos de caixa entram direto na operação.',
    outputs: 'Elimina redigitação entre setores'
  },
  {
    step: '02 · Regras e consolidação',
    title: 'Conexão entre áreas',
    description: 'Cada movimentação atualiza saldo de estoque, contas a pagar e receber, comissões, centros de custo e apuração fiscal.',
    outputs: 'Base única e consistente de dados'
  },
  {
    step: '03 · Indicadores gerenciais',
    title: 'DRE, DFC e margem',
    description: 'Painéis consolidam faturamento, fluxo de caixa projetado, giro de estoque e índices empresariais em tempo real.',
    outputs: 'Decisão sem planilhas paralelas'
  },
  {
    step: '04 · Rastreabilidade',
    title: 'Histórico por registro',
    description: 'Cada pedido, título financeiro, movimentação de estoque ou documento mantém vínculo com usuário, data e origem.',
    outputs: 'Auditoria simples da operação'
  }
]

const operationAreas = [
  { label: 'Operação', title: 'Processos conectados', description: 'Pedidos, compras, estoque, financeiro e fiscal deixam de depender de controles soltos.' },
  { label: 'Gestão', title: 'Indicadores de resultado', description: 'Painéis mostram desempenho, margem, caixa e produtividade.' },
  { label: 'Controle', title: 'Histórico e rastreabilidade', description: 'Cada lançamento, pedido e documento mantém contexto dentro da operação.' },
  { label: 'Evolução', title: 'Customização do ERP', description: 'A solução se adapta às particularidades sem perder a base integrada.' }
]

const differentiators = [
  { title: 'Integração real', description: 'Dados fluem entre áreas e reduzem digitação duplicada.' },
  { title: 'Gestão por indicadores', description: 'A operação gera informação para decisão sem consolidação manual.' },
  { title: 'Aderência ao processo', description: 'Módulos e customizações acompanham a forma como a empresa trabalha.' }
]

const sectors = [
  { title: 'Indústria', description: 'Produção, estoque, compras, manutenção, qualidade, custos e indicadores conectados.' },
  { title: 'Usinagem', description: 'Pedidos, materiais, etapas produtivas, máquinas e rastreabilidade com menos retrabalho.' },
  { title: 'Atacado', description: 'Vendas, estoque, faturamento, logística, crédito e cobrança trabalhando juntos.' }
]

const ecosystemCompanions = [
  {
    label: 'Processos e SLA',
    title: 'X-ERP Kanban',
    description: 'Organize aprovações, alçadas, contratos, compras e demandas de RH com prazos de SLA e repasses automáticos conectados ao ERP.',
    cta: 'Conhecer X-ERP Kanban',
    to: '/xerp-kanban'
  },
  {
    label: 'Automação fiscal + IA',
    title: 'X-ERP Notas',
    description: 'Capture NF-e, CT-e e NFS-e automaticamente, interprete PDFs com IA/OCR, concilie com ordens de compra e integre ao X-ERP.',
    cta: 'Conhecer X-ERP Notas',
    to: '/xerp-notas'
  }
]

const faqs = [
  {
    question: 'O que é o X-ERP e para que serve?',
    answer: 'O X-ERP é uma plataforma de gestão empresarial da Rentatec que integra rotinas comerciais, estoque, financeiro, fisco-contábil, produção, gestão de pessoas, projetos, vendas e indicadores gerenciais em uma única base de dados.'
  },
  {
    question: 'Quais setores mais utilizam o X-ERP?',
    answer: 'O sistema atende principalmente indústrias, empresas de usinagem, atacadistas e operações B2B que exigem rastreabilidade entre produção, estoque, compras, faturamento e controle financeiro.'
  },
  {
    question: 'Preciso implantar todos os 10 módulos de uma vez?',
    answer: 'Não. A empresa pode iniciar pelas áreas com maior gargalo operacional, como Comercial, Estoque, Financeiro ou Produção, e ativar os demais módulos gradualmente sobre a mesma base.'
  },
  {
    question: 'Como o X-ERP transforma dados operacionais em DRE, DFC e indicadores?',
    answer: 'Todos os pedidos, notas, baixas financeiras e movimentações de estoque já nascem classificados por centro de custo e natureza contábil, alimentando DRE, DFC, fluxo de caixa e relatórios comparativos sem consolidação manual em planilhas.'
  },
  {
    question: 'O X-ERP se integra ao X-ERP Kanban, X-ERP Notas e outros sistemas?',
    answer: 'Sim. O X-ERP conecta-se nativamente ao X-ERP Kanban para aprovações e controle de SLA, ao X-ERP Notas para captura e leitura fiscal com IA, e também pode integrar com plataformas externas via APIs.'
  }
]

useProductSeo({
  title: 'X-ERP | ERP para Gestão Operacional e Indicadores | Rentatec',
  description: 'ERP integrado com 10 módulos para comercial, estoque, financeiro, fiscal, produção, pessoas e indicadores gerenciais como DRE e DFC.',
  path: '/x-erp',
  productName: 'X-ERP',
  applicationCategory: 'BusinessApplication',
  featureList: xerpModules.map((module) => `${module.title}: ${module.description}`),
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'X-ERP', path: '/x-erp' }
  ],
  faqs
})
</script>
