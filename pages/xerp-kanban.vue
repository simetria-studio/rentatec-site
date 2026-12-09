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
            <div class="mt-8 flex flex-col gap-3 sm:flex-row">
              <NuxtLink to="/contact?interesse=kanban" class="inline-flex items-center justify-center rounded-lg bg-[#086ce5] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#075cc0]">Avaliar meu fluxo com Kanban ↗</NuxtLink>
              <a href="#preview" class="inline-flex items-center justify-center px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:text-blue-700">Ver quadro na prática →</a>
            </div>
            <p class="mt-4 text-xs font-semibold text-slate-500">Mapeamento inicial gratuito • Fluxos desenhados para sua operação</p>
          </div>
          <div class="mt-16 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-3">
            <div v-for="signal in signals" :key="signal.label" class="bg-white p-6">
              <span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ signal.label }}</span>
              <p class="mt-3 text-sm leading-6 text-slate-600">{{ signal.text }}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="preview" class="bg-white py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div class="max-w-2xl">
              <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Visão do fluxo</p>
              <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
                Acompanhe etapas, responsáveis e SLA sem cobrar em paralelo.
              </h2>
            </div>

            <div class="flex flex-wrap gap-2" role="tablist" aria-label="Cenários de quadro Kanban">
              <button
                v-for="tab in flowTabs"
                :key="tab.key"
                type="button"
                role="tab"
                :aria-selected="selectedFlow === tab.key"
                :class="[
                  'rounded-lg px-4 py-2.5 text-sm font-bold transition',
                  selectedFlow === tab.key
                    ? 'bg-[#086ce5] text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-[#101b2d]'
                ]"
                @click="selectedFlow = tab.key"
              >
                {{ tab.label }}
              </button>
            </div>
          </div>

          <div class="mt-10 overflow-hidden rounded-xl border border-slate-200 bg-[#f3f7fc]">
            <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-4">
              <div>
                <p class="text-xs font-black uppercase tracking-[0.18em] text-[#086ce5]">X-ERP Kanban</p>
                <p class="mt-1 text-base font-bold text-[#101b2d]">{{ activeBoard.title }}</p>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">{{ activeBoard.slaBadge }}</span>
                <span class="rounded-md bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700">{{ activeBoard.alertBadge }}</span>
              </div>
            </div>

            <div class="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
              <section
                v-for="column in activeBoard.columns"
                :key="column.title"
                class="rounded-xl border border-slate-200 bg-white p-3.5"
              >
                <div class="mb-3 flex items-center justify-between gap-2">
                  <h3 class="text-sm font-bold text-[#101b2d]">{{ column.title }}</h3>
                  <span class="rounded bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">{{ column.cards.length }}</span>
                </div>

                <div class="space-y-3">
                  <article
                    v-for="card in column.cards"
                    :key="card.title"
                    class="rounded-lg border border-slate-200 bg-[#f8fafc] p-3"
                  >
                    <div class="mb-2.5 flex items-center justify-between gap-2">
                      <span class="rounded px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide" :class="card.tagClass">{{ card.tag }}</span>
                      <span class="text-[11px] font-bold text-slate-500">{{ card.sla }}</span>
                    </div>
                    <h4 class="text-sm font-bold leading-5 text-[#101b2d]">{{ card.title }}</h4>
                    <p class="mt-1.5 text-xs leading-5 text-slate-500">{{ card.owner }}</p>
                    <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200">
                      <div class="h-full rounded-full" :class="card.progressClass" :style="{ width: card.progress }"></div>
                    </div>
                  </article>
                </div>
              </section>
            </div>

            <div class="flex flex-col gap-3 border-t border-slate-200 bg-white px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
              <p class="text-sm font-semibold text-[#101b2d]">{{ activeBoard.automation }}</p>
              <span class="inline-flex w-fit shrink-0 rounded-md bg-[#edf4fc] px-3 py-1 text-xs font-black uppercase tracking-wide text-[#086ce5]">Sem cobrança manual</span>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-[#f3f7fc] py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-10 lg:grid-cols-2 lg:items-end">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Controle operacional</p>
              <p class="mt-8 max-w-lg text-sm leading-6 text-slate-500">Quando o processo depende de mensagens e planilhas, a gestão descobre o atraso tarde demais.</p>
            </div>
            <h2 class="max-w-xl text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Cada demanda em uma trilha clara, do início à conclusão.</h2>
          </div>
          <div class="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            <article
              v-for="(outcome, index) in outcomes"
              :key="outcome.title"
              :class="[
                'flex min-h-[290px] flex-col rounded-xl border p-7',
                index === 0 ? 'border-[#086ce5] bg-[#086ce5] text-white' : 'border-slate-200 bg-white'
              ]"
            >
              <span :class="['text-xs font-black uppercase tracking-[0.16em]', index === 0 ? 'text-blue-100' : 'text-[#086ce5]']">{{ outcome.label }}</span>
              <h3 :class="['mt-6 text-xl font-medium', index === 0 ? 'text-white' : 'text-[#101b2d]']">{{ outcome.title }}</h3>
              <p :class="['mt-3 text-sm leading-6', index === 0 ? 'text-blue-50' : 'text-slate-500']">{{ outcome.description }}</p>
            </article>
          </div>
        </div>
      </section>

      <section id="aplicacoes" class="bg-white py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl">
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Onde aplicar</p>
            <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Um Kanban adaptado à rotina de cada área.</h2>
          </div>
          <div class="mt-12 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3">
            <article v-for="capability in capabilities" :key="capability.title" class="min-h-[230px] bg-white p-7">
              <span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ capability.label }}</span>
              <h3 class="mt-5 text-xl font-medium text-[#101b2d]">{{ capability.title }}</h3>
              <p class="mt-3 text-sm leading-6 text-slate-500">{{ capability.description }}</p>
            </article>
          </div>
        </div>
      </section>

      <section class="bg-slate-950 py-24 text-white md:py-28" style="background-color:#07172f;color:#fff">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-12 lg:grid-cols-[0.85fr_1.4fr]">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-blue-300">Como funciona</p>
              <h2 class="mt-7 max-w-md text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-white md:text-5xl" style="color:#fff">O processo vira um fluxo simples de executar e acompanhar.</h2>
            </div>
            <div class="grid gap-8 sm:grid-cols-2 lg:pt-12">
              <div v-for="(step, index) in steps" :key="step.stage" class="border-t border-slate-500 pt-5">
                <span class="text-xs font-black text-blue-300">0{{ index + 1 }}</span>
                <h3 class="mt-3 text-base font-bold text-white" style="color:#fff">{{ step.stage }}</h3>
                <p class="mt-2 text-sm leading-6 text-slate-300">{{ step.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="dados" class="bg-white py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-10 lg:grid-cols-2 lg:items-end">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Dados de processo</p>
              <p class="mt-8 max-w-lg text-sm leading-6 text-slate-500">Cada cartão concentra campos obrigatórios, prazos, aprovações e métricas de desempenho para eliminar gargalos invisíveis.</p>
            </div>
            <h2 class="max-w-xl text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Quais dados o X-ERP Kanban estrutura e mede.</h2>
          </div>

          <div class="mt-12 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-4">
            <article v-for="layer in dataLayers" :key="layer.step" class="flex flex-col bg-white p-7">
              <span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ layer.step }}</span>
              <h3 class="mt-5 text-xl font-medium text-[#101b2d]">{{ layer.title }}</h3>
              <p class="mt-3 text-sm leading-6 text-slate-500">{{ layer.description }}</p>
              <p class="mt-auto border-t border-slate-200 pt-4 text-xs font-semibold leading-5 text-[#101b2d]">{{ layer.outputs }}</p>
            </article>
          </div>
        </div>
      </section>

      <section class="bg-[#f3f7fc] py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Mais que um quadro</p>
              <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Processo com regra, histórico e dado de gestão.</h2>
            </div>
            <div class="grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2">
              <div v-for="item in differentials" :key="item.title" class="bg-white p-7">
                <h3 class="text-lg font-medium text-[#101b2d]">{{ item.title }}</h3>
                <p class="mt-3 text-sm leading-6 text-slate-500">{{ item.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-white py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl">
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Ecossistema X-ERP</p>
            <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Conecte os fluxos de aprovação ao ERP e à entrada fiscal.</h2>
          </div>

          <div class="mt-12 grid gap-4 md:grid-cols-2">
            <NuxtLink
              v-for="companion in ecosystemCompanions"
              :key="companion.title"
              :to="companion.to"
              class="group flex flex-col rounded-xl border border-slate-200 bg-[#f3f7fc] p-7 transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-lg"
            >
              <span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ companion.label }}</span>
              <h3 class="mt-5 text-2xl font-medium text-[#101b2d]">{{ companion.title }}</h3>
              <p class="mt-3 text-sm leading-6 text-slate-500">{{ companion.description }}</p>
              <span class="mt-auto pt-7 text-xs font-black text-[#086ce5]">{{ companion.cta }} ↗</span>
            </NuxtLink>
          </div>
        </div>
      </section>

      <section id="faq" class="bg-[#f3f7fc] py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Perguntas frequentes</p>
              <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">Dúvidas sobre SLA, implantação e uso do X-ERP Kanban.</h2>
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
            <h2 class="max-w-3xl text-3xl font-medium leading-[1.05] tracking-[-0.04em] text-white md:text-5xl" style="color:#fff">Vamos mapear seu primeiro fluxo?</h2>
            <p class="mt-4 max-w-2xl text-sm leading-6 text-blue-50">Conte quais processos hoje dependem de cobrança manual. A Rentatec ajuda a desenhar uma rotina mais previsível.</p>
          </div>
          <NuxtLink to="/contact?interesse=kanban" class="inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-6 py-3.5 text-sm font-bold text-[#086ce5] transition hover:bg-blue-50">Conversar com um especialista ↗</NuxtLink>
        </div>
      </section>
    </main>

    <Footer />
  </div>
</template>

<script setup>
const selectedFlow = ref('contratos')

const flowTabs = [
  { key: 'contratos', label: 'Contratos' },
  { key: 'rh', label: 'RH' },
  { key: 'compras', label: 'Compras' }
]

const boardFlows = {
  contratos: {
    title: 'Operação de contratos',
    slaBadge: 'SLA 94%',
    alertBadge: '2 alertas ativos',
    automation: 'Automação ativa: mover para Financeiro quando Jurídico aprovar',
    columns: [
      {
        title: 'Entrada',
        cards: [
          { tag: 'Novo', tagClass: 'bg-blue-50 text-[#086ce5]', sla: '2h', title: 'Contrato fornecedor TI', owner: 'Comercial → Jurídico', progress: '28%', progressClass: 'bg-[#086ce5]' },
          { tag: 'Renovação', tagClass: 'bg-amber-50 text-amber-700', sla: 'Hoje', title: 'Aditivo logístico sul', owner: 'Operações', progress: '40%', progressClass: 'bg-amber-500' }
        ]
      },
      {
        title: 'Validação',
        cards: [
          { tag: 'Em análise', tagClass: 'bg-blue-50 text-blue-700', sla: '1d', title: 'Conferência cadastral e CNPJ', owner: 'Financeiro', progress: '54%', progressClass: 'bg-blue-500' }
        ]
      },
      {
        title: 'Aprovação',
        cards: [
          { tag: 'Atenção', tagClass: 'bg-red-50 text-red-700', sla: 'Vence hoje', title: 'Revisão de cláusula crítica', owner: 'Diretoria', progress: '76%', progressClass: 'bg-red-500' }
        ]
      },
      {
        title: 'Concluído',
        cards: [
          { tag: 'Assinado', tagClass: 'bg-emerald-50 text-emerald-700', sla: 'No prazo', title: 'Renovação de manutenção', owner: 'Jurídico', progress: '100%', progressClass: 'bg-emerald-500' }
        ]
      }
    ]
  },
  rh: {
    title: 'Admissões e rotinas de pessoas',
    slaBadge: 'SLA 97%',
    alertBadge: '1 pendência de doc',
    automation: 'Automação ativa: notificar TI e Facilities após validação de documentos',
    columns: [
      {
        title: 'Entrada',
        cards: [
          { tag: 'Admissão', tagClass: 'bg-blue-50 text-[#086ce5]', sla: '4h', title: 'Analista Fiscal Pleno', owner: 'Recrutamento → DP', progress: '25%', progressClass: 'bg-[#086ce5]' }
        ]
      },
      {
        title: 'Validação',
        cards: [
          { tag: 'Documentos', tagClass: 'bg-amber-50 text-amber-700', sla: '1d', title: 'Exame admissional e ASO', owner: 'Departamento Pessoal', progress: '58%', progressClass: 'bg-amber-500' },
          { tag: 'Acessos', tagClass: 'bg-violet-50 text-violet-700', sla: '2d', title: 'Provisionamento de e-mail e ERP', owner: 'TI Interna', progress: '65%', progressClass: 'bg-violet-500' }
        ]
      },
      {
        title: 'Aprovação',
        cards: [
          { tag: 'Benefícios', tagClass: 'bg-blue-50 text-blue-700', sla: '6h', title: 'Liberação de VT e plano', owner: 'Gestão de Pessoas', progress: '84%', progressClass: 'bg-blue-500' }
        ]
      },
      {
        title: 'Concluído',
        cards: [
          { tag: 'Integrado', tagClass: 'bg-emerald-50 text-emerald-700', sla: 'No prazo', title: 'Onboarding Supervisor Logística', owner: 'RH + Liderança', progress: '100%', progressClass: 'bg-emerald-500' }
        ]
      }
    ]
  },
  compras: {
    title: 'Requisições e alçadas de compra',
    slaBadge: 'SLA 92%',
    alertBadge: '3 cotações em curso',
    automation: 'Automação ativa: exigir aprovação da Diretoria acima da alçada definida',
    columns: [
      {
        title: 'Entrada',
        cards: [
          { tag: 'Urgente', tagClass: 'bg-red-50 text-red-700', sla: 'Hoje', title: 'Reposição de insumo linha B', owner: 'Produção → Compras', progress: '30%', progressClass: 'bg-red-500' }
        ]
      },
      {
        title: 'Validação',
        cards: [
          { tag: 'Cotação', tagClass: 'bg-blue-50 text-[#086ce5]', sla: '1d', title: 'Comparativo de 3 fornecedores', owner: 'Comprador', progress: '55%', progressClass: 'bg-[#086ce5]' }
        ]
      },
      {
        title: 'Aprovação',
        cards: [
          { tag: 'Alçada', tagClass: 'bg-amber-50 text-amber-700', sla: '8h', title: 'Pedido de compra #4821', owner: 'Financeiro → Diretoria', progress: '80%', progressClass: 'bg-amber-500' }
        ]
      },
      {
        title: 'Concluído',
        cards: [
          { tag: 'OC Emitida', tagClass: 'bg-emerald-50 text-emerald-700', sla: 'No prazo', title: 'Equipamento de bancada', owner: 'Compras → Recebimento', progress: '100%', progressClass: 'bg-emerald-500' }
        ]
      }
    ]
  }
}

const activeBoard = computed(() => boardFlows[selectedFlow.value])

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

const dataLayers = [
  {
    step: '01 · Dados de entrada',
    title: 'Formulários e origem',
    description: 'Campos obrigatórios, anexos, centro de custo, solicitante e prioridade garantem que nenhuma demanda entre incompleta.',
    outputs: 'Padronização desde a abertura'
  },
  {
    step: '02 · Regras e SLA',
    title: 'Prazos e alçadas',
    description: 'Cada etapa define tempo máximo, responsável automático, critérios de passagem e alertas preventivos de vencimento.',
    outputs: 'Menos cobrança manual no time'
  },
  {
    step: '03 · Indicadores',
    title: 'Lead time e gargalos',
    description: 'Métricas mostram taxa de cumprimento de SLA, tempo médio por etapa, volume em aberto e carga por responsável.',
    outputs: 'Gestão orientada por dados reais'
  },
  {
    step: '04 · Trilha de auditoria',
    title: 'Histórico completo',
    description: 'Todas as movimentações, comentários, aprovações e documentos trocados permanecem registrados em linha do tempo.',
    outputs: 'Rastreabilidade para auditoria'
  }
]

const differentials = [
  { title: 'Fluxo adaptado à operação', description: 'Cada área pode ter etapas, campos e regras próprias.' },
  { title: 'Automação com controle', description: 'Repasses e alertas automáticos mantêm responsabilidade e histórico.' },
  { title: 'Indicadores de execução', description: 'A gestão enxerga gargalos sem consolidar planilhas manualmente.' },
  { title: 'Integração com sistemas', description: 'O Kanban se conecta a dados e ferramentas já usadas pela empresa.' }
]

const ecosystemCompanions = [
  {
    label: 'Gestão integrada',
    title: 'X-ERP',
    description: 'Centralize pedidos, estoque, compras, financeiro, produção e indicadores gerenciais conectados aos fluxos de aprovação.',
    cta: 'Conhecer X-ERP',
    to: '/x-erp'
  },
  {
    label: 'Automação fiscal + IA',
    title: 'X-ERP Notas',
    description: 'Automatize captura de NF-e, CT-e e NFS-e, leitura por IA/OCR e validação fiscal antes da entrada definitiva no ERP.',
    cta: 'Conhecer X-ERP Notas',
    to: '/xerp-notas'
  }
]

const faqs = [
  {
    question: 'Qual a diferença do X-ERP Kanban para Trello ou planilhas?',
    answer: 'Diferente de quadros genéricos ou planilhas, o X-ERP Kanban impõe campos obrigatórios, regras de passagem entre etapas, alçadas de aprovação, controle de SLA com alertas e integração direta com dados do ERP e histórico auditável.'
  },
  {
    question: 'Preciso usar o X-ERP para contratar o X-ERP Kanban?',
    answer: 'Não. O X-ERP Kanban funciona integrado nativamente ao X-ERP, mas também pode ser adotado de forma independente ou conectado a outros sistemas já utilizados pela empresa.'
  },
  {
    question: 'Como funciona o controle de SLA e alertas de atraso?',
    answer: 'Cada etapa do fluxo pode ter um prazo máximo definido. Quando uma demanda se aproxima do vencimento ou ultrapassa o SLA, o sistema destaca o alerta no quadro e dispara avisos para os responsáveis antes que vire urgência.'
  },
  {
    question: 'Quais áreas da empresa podem usar o X-ERP Kanban?',
    answer: 'É amplamente usado por Jurídico e Comercial (gestão de contratos), RH (admissão, desligamento e férias), Compras (requisições e cotações), Financeiro (reembolsos e aprovações), Projetos e Atendimento interno.'
  },
  {
    question: 'O sistema registra histórico de aprovações para auditoria?',
    answer: 'Sim. Toda mudança de etapa, aprovação, comentário, anexo e alteração de responsável fica registrada em linha do tempo com usuário, data e hora.'
  }
]

useProductSeo({
  title: 'X-ERP Kanban | Processos, SLA e Aprovações | Rentatec',
  description: 'Organize processos entre áreas, controle SLAs, automatize aprovações e acompanhe indicadores de gargalo com o X-ERP Kanban.',
  path: '/xerp-kanban',
  productName: 'X-ERP Kanban',
  applicationCategory: 'BusinessApplication',
  featureList: [
    'Quadros Kanban com etapas, campos obrigatórios e responsáveis',
    'Controle de SLA por etapa e alertas automáticos de vencimento',
    'Alçadas de aprovação e repasses automáticos entre áreas',
    'Indicadores de lead time, gargalos e carga por responsável',
    'Histórico completo e trilha de auditoria'
  ],
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'X-ERP Kanban', path: '/xerp-kanban' }
  ],
  faqs
})
</script>
