<template>
  <div class="min-h-screen bg-white">
    <NavBar />

    <main>
      <section class="bg-[#f3f7fc] pt-20">
        <div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-24 lg:px-8 lg:py-28">
          <div class="max-w-5xl">
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">X-ERP Kanban</p>
            <h1 class="mt-7 max-w-5xl text-5xl font-medium leading-[0.98] tracking-[-0.055em] text-[#101b2d] sm:text-6xl lg:text-[4.65rem]">
              Processos governados, <span class="text-[#086ce5]">automações com IA</span><br>e controle real de SLA.
            </h1>
            <p class="mt-7 max-w-2xl text-base leading-7 text-slate-600">
              Uma plataforma no-code que une Kanbans com regras por etapa, Databases relacionais, motor de automações sem código, geração de documentos por template, análise por IA e dashboards operacionais.
            </p>
            <div class="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contato"
                class="inline-flex items-center justify-center rounded-lg bg-[#086ce5] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#075cc0]"
              >
                Quero ver no meu processo ↗
              </a>
              <a
                href="#preview"
                class="inline-flex items-center justify-center px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:text-blue-700"
              >
                Explorar quadro e automações →
              </a>
            </div>
            <p class="mt-4 text-xs font-semibold text-slate-500">
              Mapeamento inicial gratuito • Galeria de modelos prontos • Sem depender de TI para ajustar fluxos
            </p>
          </div>

          <div class="mt-16 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-3">
            <div v-for="signal in signals" :key="signal.label" class="bg-white p-6">
              <span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ signal.label }}</span>
              <p class="mt-3 text-sm leading-6 text-slate-600">{{ signal.text }}</p>
            </div>
          </div>
        </div>
      </section>

      <KanbanInteractiveDemo @select-process="selectProcess" />

      <section id="pilares" class="bg-[#f3f7fc] py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl">
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Arquitetura da plataforma</p>
            <h2 class="mt-5 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
              Tudo o que o time precisa para executar sem planilhas paralelas.
            </h2>
            <p class="mt-5 text-base leading-7 text-slate-600">
              Muito além de mover cartões em colunas: uma estrutura completa para padronizar dados, automatizar rotinas com IA e auditar cada entrega.
            </p>
          </div>

          <div class="mt-12 grid gap-4 lg:grid-cols-2">
            <article class="flex h-full flex-col justify-between rounded-2xl border border-[#086ce5] bg-[#086ce5] p-7 text-white shadow-xl shadow-blue-900/15">
              <div>
                <div class="flex items-center justify-between gap-3">
                  <span class="text-xs font-black uppercase tracking-[0.16em] text-blue-100">Automações sem código</span>
                  <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 text-white">
                    <BoltIcon class="h-5 w-5" />
                  </span>
                </div>
                <h3 class="mt-5 text-2xl font-medium leading-tight text-white" style="color: #fff">
                  Menos retrabalho com regras, IA e documentos automáticos
                </h3>
                <p class="mt-3 text-sm leading-6 text-blue-50">
                  Combine 7 gatilhos, condicionais e 9 ações para mover etapas, calcular campos, acionar análise de IA, gerar minutas por template e disparar e-mails sem escrever código.
                </p>
              </div>

              <div class="mt-6 rounded-xl border border-white/15 bg-[#07172f]/40 p-4">
                <div class="space-y-2.5 text-xs">
                  <div class="flex items-center justify-between gap-3 rounded-lg bg-white/10 px-3 py-2">
                    <span class="font-black uppercase tracking-wide text-blue-200">01 Gatilho</span>
                    <span class="font-semibold text-white">Cartão movido p/ Aprovação</span>
                  </div>
                  <div class="flex items-center justify-between gap-3 rounded-lg bg-white/10 px-3 py-2">
                    <span class="font-black uppercase tracking-wide text-blue-200">02 Condicional</span>
                    <span class="font-semibold text-white">Alçada validada ✓</span>
                  </div>
                  <div class="flex items-center justify-between gap-3 rounded-lg bg-emerald-500/20 px-3 py-2">
                    <span class="font-black uppercase tracking-wide text-emerald-200">03 Ação automática</span>
                    <span class="font-semibold text-white">Minuta gerada + E-mail enviado</span>
                  </div>
                </div>
              </div>
            </article>

            <article class="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7">
              <div>
                <div class="flex items-center justify-between gap-3">
                  <span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">Databases relacionais</span>
                  <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-[#edf4fc] text-[#086ce5]">
                    <CircleStackIcon class="h-5 w-5" />
                  </span>
                </div>
                <h3 class="mt-5 text-2xl font-medium leading-tight text-[#101b2d]">
                  Cadastros vivos sincronizados com cada cartão
                </h3>
                <p class="mt-3 text-sm leading-6 text-slate-500">
                  Estruture tabelas de clientes, contratos, colaboradores ou fornecedores e conecte aos fluxos para preencher campos e atualizar dados automaticamente.
                </p>
              </div>

              <div class="mt-6 rounded-xl border border-slate-200 bg-[#f3f7fc] p-4">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                  <div>
                    <p class="text-xs font-bold text-[#101b2d]">Norte Cloud Ltda.</p>
                    <p class="text-[11px] font-medium text-slate-500">CNPJ 12.345.678/0001-90</p>
                  </div>
                  <span class="rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">Sincronizado ✓</span>
                </div>
                <div class="mt-3 grid gap-2 sm:grid-cols-2">
                  <div class="rounded-lg border border-slate-200 bg-white px-3 py-2">
                    <span class="block text-[10px] font-black uppercase tracking-wide text-[#086ce5]">Em execução</span>
                    <span class="mt-0.5 block text-xs font-bold text-[#101b2d]">Contrato TI · Validação</span>
                  </div>
                  <div class="rounded-lg border border-slate-200 bg-white px-3 py-2">
                    <span class="block text-[10px] font-black uppercase tracking-wide text-emerald-700">Histórico</span>
                    <span class="mt-0.5 block text-xs font-bold text-[#101b2d]">Aditivo anual · Concluído</span>
                  </div>
                </div>
              </div>
            </article>
          </div>

          <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <article
              v-for="pillar in compactPillars"
              :key="pillar.title"
              class="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6"
            >
              <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf4fc] text-[#086ce5]">
                <component :is="pillar.icon" class="h-5 w-5" />
              </span>
              <h3 class="mt-5 text-lg font-medium leading-snug text-[#101b2d]">{{ pillar.title }}</h3>
              <p class="mt-2.5 text-sm leading-6 text-slate-500">{{ pillar.description }}</p>
              <div class="mt-auto flex flex-wrap gap-1.5 border-t border-slate-200 pt-4">
                <span
                  v-for="tag in pillar.tags"
                  :key="tag"
                  class="rounded-md bg-[#f3f7fc] px-2.5 py-1 text-[11px] font-bold text-[#086ce5]"
                >
                  {{ tag }}
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="automacoes" class="bg-slate-950 py-24 text-white md:py-28" style="background-color:#07172f;color:#fff">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-blue-300">Motor de automações</p>
              <h2 class="mt-6 max-w-md text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-white md:text-5xl" style="color:#fff">
                Gatilho, condição e ação trabalhando pelo seu time.
              </h2>
              <p class="mt-5 max-w-md text-sm leading-6 text-slate-300">
                Monte regras visuais sem código ou teste uma das receitas abaixo para ver como o X-ERP Kanban elimina cobrança manual e integra áreas.
              </p>

              <div class="mt-8">
                <p class="text-[11px] font-black uppercase tracking-[0.16em] text-blue-300">Receitas prontas (clique para testar)</p>
                <div class="mt-3 grid gap-2 sm:grid-cols-2">
                  <button
                    v-for="preset in automationPresets"
                    :key="preset.key"
                    type="button"
                    :class="[
                      'rounded-xl border px-4 py-3 text-left transition',
                      activePresetKey === preset.key
                        ? 'border-[#086ce5] bg-[#086ce5] text-white'
                        : 'border-white/15 bg-white/5 text-slate-200 hover:border-blue-400/50 hover:bg-white/10'
                    ]"
                    @click="applyAutomationPreset(preset)"
                  >
                    <span class="block text-xs font-bold text-white">{{ preset.label }}</span>
                    <span class="mt-1 block text-[11px] text-blue-100/90">{{ preset.hint }}</span>
                  </button>
                </div>
              </div>
            </div>

            <div class="rounded-2xl border border-white/15 bg-white/[0.04] p-5 md:p-6">
              <div>
                <p class="text-[11px] font-black uppercase tracking-[0.16em] text-blue-300">01 · Quando (7 gatilhos)</p>
                <div class="mt-2.5 flex flex-wrap gap-2">
                  <button
                    v-for="trigger in triggerOptions"
                    :key="trigger"
                    type="button"
                    :class="[
                      'rounded-lg border px-3 py-1.5 text-xs font-bold transition',
                      selectedTrigger === trigger
                        ? 'border-[#086ce5] bg-[#086ce5] text-white'
                        : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30 hover:text-white'
                    ]"
                    @click="selectCustomTrigger(trigger)"
                  >
                    {{ trigger }}
                  </button>
                </div>
              </div>

              <div class="mt-5 border-t border-white/10 pt-5">
                <p class="text-[11px] font-black uppercase tracking-[0.16em] text-blue-300">02 · Se (Condicional)</p>
                <div class="mt-2.5 flex flex-wrap gap-2">
                  <button
                    v-for="condition in conditionOptions"
                    :key="condition"
                    type="button"
                    :class="[
                      'rounded-lg border px-3 py-1.5 text-xs font-bold transition',
                      selectedCondition === condition
                        ? 'border-[#086ce5] bg-[#086ce5] text-white'
                        : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30 hover:text-white'
                    ]"
                    @click="selectCustomCondition(condition)"
                  >
                    {{ condition }}
                  </button>
                </div>
              </div>

              <div class="mt-5 border-t border-white/10 pt-5">
                <p class="text-[11px] font-black uppercase tracking-[0.16em] text-blue-300">03 · Então (9 ações combináveis)</p>
                <div class="mt-2.5 flex flex-wrap gap-2">
                  <button
                    v-for="action in actionOptions"
                    :key="action"
                    type="button"
                    :class="[
                      'rounded-lg border px-3 py-1.5 text-xs font-bold transition',
                      selectedAction.split(' + ').includes(action)
                        ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                        : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30 hover:text-white'
                    ]"
                    @click="selectCustomAction(action)"
                  >
                    {{ action }}
                  </button>
                </div>
              </div>

              <div class="mt-6 rounded-xl border border-blue-400/30 bg-[#086ce5]/20 p-4">
                <p class="text-[10px] font-black uppercase tracking-[0.18em] text-blue-200">Regra configurada</p>
                <p class="mt-2 text-sm leading-6 text-white">
                  Quando <strong class="font-bold text-blue-200">{{ selectedTrigger }}</strong> e
                  <strong class="font-bold text-blue-200">{{ selectedCondition }}</strong>, o X-ERP Kanban executa
                  <strong class="font-bold text-emerald-200">{{ selectedAction }}</strong> automaticamente.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="fluxos" class="bg-white py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl">
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Fluxos reais etapa por etapa</p>
            <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
              Processos prontos para adaptar à rotina de cada área.
            </h2>
            <p class="mt-5 text-sm leading-6 text-slate-500">
              Escolha um cenário abaixo e percorra cada etapa do processo, com Database vinculada e automação ativa.
            </p>
          </div>

          <div class="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Fluxos prontos por área">
            <button
              v-for="(flow, index) in realFlows"
              :key="flow.tab"
              type="button"
              role="tab"
              :aria-selected="activeFlowIndex === index"
              :class="[
                'rounded-xl border px-4 py-3 text-left transition',
                activeFlowIndex === index
                  ? 'border-[#086ce5] bg-[#086ce5] text-white shadow-sm'
                  : 'border-slate-200 bg-white text-[#101b2d] hover:border-blue-300 hover:bg-[#f3f7fc]'
              ]"
              @click="selectFlowTab(index)"
            >
              <span :class="['block text-[10px] font-black uppercase tracking-[0.14em]', activeFlowIndex === index ? 'text-blue-100' : 'text-[#086ce5]']">
                {{ flow.area }}
              </span>
              <span class="mt-0.5 block text-sm font-bold">{{ flow.tab }}</span>
            </button>
          </div>

          <div class="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-[#f3f7fc]">
            <div class="flex flex-col gap-5 border-b border-slate-200 bg-white px-6 py-6 md:px-8 lg:flex-row lg:items-center lg:justify-between">
              <div class="max-w-3xl">
                <div class="flex flex-wrap items-center gap-3">
                  <span class="text-xs font-black uppercase tracking-[0.18em] text-[#086ce5]">{{ activeFlow.area }}</span>
                  <span class="rounded-md border border-slate-200 bg-[#f3f7fc] px-2.5 py-1 text-xs font-bold text-[#101b2d]">
                    Database: {{ activeFlow.database }}
                  </span>
                </div>
                <h3 class="mt-3 text-2xl font-medium leading-tight text-[#101b2d] md:text-3xl">
                  {{ activeFlow.title }}
                </h3>
                <p class="mt-2.5 text-sm leading-6 text-slate-600">{{ activeFlow.description }}</p>
              </div>

              <button
                type="button"
                class="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#086ce5] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#075cc0]"
                @click="selectProcess(activeFlow.tab)"
              >
                Quero modelar este fluxo →
              </button>
            </div>

            <div class="p-6 md:p-8">
              <div class="grid gap-3 md:grid-cols-5">
                <button
                  v-for="(step, sIdx) in activeFlow.steps"
                  :key="step.stage"
                  type="button"
                  :class="[
                    'flex h-full flex-col rounded-xl border p-4 text-left transition',
                    selectedStepIndex === sIdx
                      ? 'border-[#086ce5] bg-white shadow-sm ring-2 ring-[#086ce5]/15'
                      : 'border-slate-200 bg-white/90 hover:border-blue-300 hover:bg-white'
                  ]"
                  @click="selectedStepIndex = sIdx"
                >
                  <div class="flex items-center justify-between gap-2">
                    <span
                      :class="[
                        'inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-black',
                        selectedStepIndex === sIdx ? 'bg-[#086ce5] text-white' : 'bg-[#edf4fc] text-[#086ce5]'
                      ]"
                    >
                      0{{ sIdx + 1 }}
                    </span>
                    <span v-if="sIdx < activeFlow.steps.length - 1" class="hidden text-xs font-bold text-slate-300 md:inline">→</span>
                  </div>
                  <span class="mt-3 block text-sm font-bold text-[#101b2d]">{{ step.stage }}</span>
                  <span class="mt-2 block text-xs leading-5 text-slate-600">{{ step.description }}</span>
                </button>
              </div>
            </div>

            <div class="grid gap-px border-t border-slate-200 bg-slate-200 md:grid-cols-3">
              <div class="bg-white p-6">
                <p class="text-xs font-black uppercase tracking-[0.14em] text-[#086ce5]">Automação configurada</p>
                <p class="mt-2 text-sm leading-6 text-slate-600">{{ activeFlow.automation }}</p>
              </div>
              <div class="bg-white p-6">
                <p class="text-xs font-black uppercase tracking-[0.14em] text-[#086ce5]">Responsáveis e dados capturados</p>
                <p class="mt-2 text-sm font-semibold text-[#101b2d]">{{ activeFlow.details[0].value }}</p>
                <p class="mt-1 text-xs leading-5 text-slate-500">{{ activeFlow.details[1].value }}</p>
              </div>
              <div class="bg-white p-6">
                <p class="text-xs font-black uppercase tracking-[0.14em] text-[#086ce5]">{{ activeFlow.details[2].label }}</p>
                <p class="mt-2 text-sm font-semibold leading-6 text-[#101b2d]">{{ activeFlow.details[2].value }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="comparativo" class="bg-[#f3f7fc] py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl">
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Comparativo técnico</p>
            <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
              Por que sair de planilhas e quadros genéricos para o X-ERP Kanban.
            </h2>
          </div>

          <div class="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div class="overflow-x-auto">
              <table class="min-w-[720px] w-full text-left text-sm">
                <thead>
                  <tr class="border-b border-slate-200 bg-[#07172f] text-xs font-black uppercase tracking-wider text-white">
                    <th class="px-6 py-4 text-white">Critério operacional</th>
                    <th class="px-6 py-4 text-slate-300">Planilhas e e-mail</th>
                    <th class="px-6 py-4 text-slate-300">Quadros genéricos</th>
                    <th class="bg-[#086ce5] px-6 py-4 text-white">
                      <span>X-ERP Kanban</span>
                      <span class="ml-2 rounded bg-white/20 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-white">Recomendado</span>
                    </th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200">
                  <tr v-for="row in comparisonRows" :key="row.feature">
                    <td class="px-6 py-4 font-bold text-[#101b2d]">{{ row.feature }}</td>
                    <td class="px-6 py-4 text-slate-500">
                      <div class="flex items-start gap-2.5">
                        <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-50 text-[11px] font-black text-rose-600">✕</span>
                        <span>{{ row.spreadsheets }}</span>
                      </div>
                    </td>
                    <td class="px-6 py-4 text-slate-500">
                      <div class="flex items-start gap-2.5">
                        <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-50 text-[11px] font-black text-amber-700">—</span>
                        <span>{{ row.generic }}</span>
                      </div>
                    </td>
                    <td class="border-x border-[#086ce5]/20 bg-[#edf4fc]/70 px-6 py-4 font-semibold text-[#101b2d]">
                      <div class="flex items-start gap-2.5">
                        <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#086ce5] text-[11px] font-black text-white">✓</span>
                        <span>{{ row.xerpKanban }}</span>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="flex flex-col gap-3 border-t border-slate-200 bg-white px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p class="text-sm font-semibold text-[#101b2d]">
                Quer ver esse comparativo aplicado ao processo real da sua empresa?
              </p>
              <a
                href="#contato"
                class="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#086ce5] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#075cc0]"
              >
                Agendar demonstração gratuita ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-white py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl">
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Ecossistema X-ERP</p>
            <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
              Opera integrado ao X-ERP, ao X-ERP Notas ou ao ERP que você já usa.
            </h2>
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
              <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
                Dúvidas sobre Databases, automações, IA e implantação.
              </h2>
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

      <section id="contato" class="bg-[#edf4fc] py-24 md:py-28">
        <div class="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:px-8">
          <div>
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Diagnóstico gratuito</p>
            <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
              Vamos modelar seu primeiro processo ao vivo.
            </h2>
            <p class="mt-5 text-sm leading-6 text-slate-600">
              Conte qual rotina hoje trava entre áreas ou depende de cobrança manual. Montamos uma demonstração guiada com as etapas, Databases e automações do seu cenário.
            </p>
            <ul class="mt-8 space-y-3 border-t border-slate-300/70 pt-6 text-sm font-semibold text-[#101b2d]">
              <li>1. Mapeamento de etapas, campos obrigatórios e SLA</li>
              <li>2. Desenho de automações, documentos e integrações</li>
              <li>3. Proposta sob consulta adequada ao porte da equipe</li>
            </ul>
          </div>

          <div class="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
            <form class="space-y-5" @submit.prevent="submitLeadForm">
              <div class="grid gap-4 md:grid-cols-2">
                <div>
                  <label for="kanban-lead-name" class="block text-sm font-bold text-[#101b2d]">Nome completo *</label>
                  <input
                    id="kanban-lead-name"
                    ref="leadNameInput"
                    v-model="leadForm.name"
                    type="text"
                    required
                    class="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-[#101b2d] outline-none transition placeholder:text-slate-400 focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label for="kanban-lead-email" class="block text-sm font-bold text-[#101b2d]">E-mail corporativo *</label>
                  <input
                    id="kanban-lead-email"
                    v-model="leadForm.email"
                    type="email"
                    required
                    class="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-[#101b2d] outline-none transition placeholder:text-slate-400 focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
                    placeholder="seu@empresa.com.br"
                  />
                </div>
              </div>

              <div class="grid gap-4 md:grid-cols-2">
                <div>
                  <label for="kanban-lead-phone" class="block text-sm font-bold text-[#101b2d]">Telefone / WhatsApp</label>
                  <input
                    id="kanban-lead-phone"
                    v-model="leadForm.phone"
                    type="tel"
                    class="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-[#101b2d] outline-none transition placeholder:text-slate-400 focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
                    placeholder="(00) 00000-0000"
                  />
                </div>
                <div>
                  <label for="kanban-lead-company" class="block text-sm font-bold text-[#101b2d]">Empresa</label>
                  <input
                    id="kanban-lead-company"
                    v-model="leadForm.company_name"
                    type="text"
                    class="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-[#101b2d] outline-none transition placeholder:text-slate-400 focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
                    placeholder="Nome da empresa"
                  />
                </div>
              </div>

              <div>
                <label for="kanban-lead-process" class="block text-sm font-bold text-[#101b2d]">Qual processo você quer organizar primeiro?</label>
                <select
                  id="kanban-lead-process"
                  v-model="leadForm.processType"
                  class="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-[#101b2d] outline-none transition focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">Selecione um processo</option>
                  <option v-for="option in processOptions" :key="option" :value="option">{{ option }}</option>
                </select>
              </div>

              <div>
                <label for="kanban-lead-notes" class="block text-sm font-bold text-[#101b2d]">Detalhes do cenário (opcional)</label>
                <textarea
                  id="kanban-lead-notes"
                  v-model="leadForm.notes"
                  rows="4"
                  class="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-[#101b2d] outline-none transition placeholder:text-slate-400 focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
                  placeholder="Ex.: contratos param entre comercial e jurídico, precisamos de alertas de SLA e integração com ERP."
                ></textarea>
              </div>

              <div
                v-if="leadMessage"
                class="rounded-lg border px-4 py-3 text-sm font-semibold"
                :class="leadMessageType === 'success' ? 'border-green-200 bg-green-50 text-green-800' : 'border-red-200 bg-red-50 text-red-800'"
              >
                {{ leadMessage }}
              </div>

              <button
                type="submit"
                :disabled="isSubmitting"
                class="w-full rounded-lg bg-[#086ce5] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#075cc0] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {{ isSubmitting ? 'Enviando...' : 'Quero receber uma demonstração' }}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
</template>

<script setup>
import {
  ArrowsRightLeftIcon,
  BoltIcon,
  ChartBarIcon,
  CircleStackIcon,
  ShieldCheckIcon,
  Squares2X2Icon
} from '@heroicons/vue/24/outline'

const leadFormKey = '80d73f07-24ef-411c-bafd-16fe938a466c'
const leadsApiEndpoint = 'https://suporte.rentatec.com.br/api/leads/capture'

const isSubmitting = ref(false)
const leadMessage = ref('')
const leadMessageType = ref('success')
const leadNameInput = ref(null)

const leadForm = reactive({
  name: '',
  email: '',
  phone: '',
  company_name: '',
  processType: '',
  notes: ''
})

const processOptions = [
  'Gestão de Contratos',
  'Admissão & Onboarding (RH)',
  'Requisições & Alçadas de Compras',
  'Solicitações & Prestação de Contas',
  'Renovações & Alertas de Vencimento',
  'Outro processo operacional'
]

const activeFlowIndex = ref(0)
const selectedStepIndex = ref(0)

const selectFlowTab = (index) => {
  activeFlowIndex.value = index
  selectedStepIndex.value = 0
}

const triggerOptions = [
  'Cartão Criado',
  'Cartão Movido',
  'Campo Alterado',
  'Comentário Adicionado',
  'Anexo Adicionado/Removido',
  'Responsável Atribuído',
  'Data Atingida'
]

const conditionOptions = [
  'Alçada ou valor atingido',
  'Etapa obrigatória validada',
  'Anexo obrigatório completo',
  'Faltam 90 dias para vencer'
]

const actionOptions = [
  'Mover Cartão',
  'Atualizar Campo',
  'Calcular Campo',
  'Atribuir Responsável',
  'Comentar no Cartão',
  'Enviar E-mail',
  'Gerar Documento',
  'Análise de IA',
  'Consulta AJAX'
]

const automationPresets = [
  {
    key: 'renovacao',
    label: 'Renovação de contrato',
    hint: 'Aviso prévio de vencimento',
    trigger: 'Data Atingida',
    condition: 'Faltam 90 dias para vencer',
    action: 'Mover Cartão + Enviar E-mail'
  },
  {
    key: 'alcada',
    label: 'Compra acima da alçada',
    hint: 'Aprovação e envio ao ERP',
    trigger: 'Campo Alterado',
    condition: 'Alçada ou valor atingido',
    action: 'Atribuir Responsável + Consulta AJAX'
  },
  {
    key: 'ia',
    label: 'Revisão jurídica com IA',
    hint: 'Resumo automático de risco',
    trigger: 'Cartão Movido',
    condition: 'Etapa obrigatória validada',
    action: 'Análise de IA + Comentar no Cartão'
  },
  {
    key: 'rh',
    label: 'Checklist admissional',
    hint: 'Geração de termos do RH',
    trigger: 'Anexo Adicionado/Removido',
    condition: 'Anexo obrigatório completo',
    action: 'Gerar Documento + Mover Cartão'
  }
]

const activePresetKey = ref('renovacao')
const selectedTrigger = ref(automationPresets[0].trigger)
const selectedCondition = ref(automationPresets[0].condition)
const selectedAction = ref(automationPresets[0].action)

const applyAutomationPreset = (preset) => {
  activePresetKey.value = preset.key
  selectedTrigger.value = preset.trigger
  selectedCondition.value = preset.condition
  selectedAction.value = preset.action
}

const selectCustomTrigger = (trigger) => {
  activePresetKey.value = ''
  selectedTrigger.value = trigger
}

const selectCustomCondition = (condition) => {
  activePresetKey.value = ''
  selectedCondition.value = condition
}

const selectCustomAction = (action) => {
  activePresetKey.value = ''
  selectedAction.value = action
}

const signals = [
  { label: 'Kanbans + Databases', text: 'Fluxos visuais ligados a cadastros relacionais de clientes, contratos e pessoas.' },
  { label: 'Automações + IA', text: '7 gatilhos, condicionais, geração de documentos, análise de IA e consultas AJAX.' },
  { label: 'Dashboards e SLA', text: 'Prazos por etapa, alertas preventivos e histórico completo para auditoria.' }
]

const compactPillars = [
  {
    icon: ShieldCheckIcon,
    title: 'Governança e permissões por área',
    description: 'Separe fluxos em ambientes por nível organizacional, com campos obrigatórios e histórico de cada decisão.',
    tags: ['Ambientes', 'Auditoria']
  },
  {
    icon: ArrowsRightLeftIcon,
    title: 'Integração em tempo real com seu ERP',
    description: 'Busque ou grave pedidos, aprovações e cadastros direto do cartão sem depender de exportações manuais.',
    tags: ['Consulta AJAX', 'APIs / X-ERP']
  },
  {
    icon: ChartBarIcon,
    title: 'Indicadores de SLA sem planilhas',
    description: 'Acompanhe prazos vencendo, gargalos por etapa e carga da equipe em painéis prontos para decisão.',
    tags: ['Dashboards', 'Relatórios']
  },
  {
    icon: Squares2X2Icon,
    title: 'Implantação rápida com modelos',
    description: 'Comece com fluxos prontos para Contratos, RH, Compras e Financeiro e adapte tudo sem depender de TI.',
    tags: ['Galeria de Modelos', 'No-Code']
  }
]

const realFlows = [
  {
    area: 'Jurídico e Comercial',
    tab: 'Gestão de Contratos',
    title: 'Do pedido comercial à assinatura e renovação',
    description: 'Padronize elaboração, revisão jurídica, aprovação por alçada, coleta de assinaturas e alertas prévios de vencimento em uma trilha única.',
    database: 'Contratos, Clientes & Vigências',
    automation: 'Gatilho "Data Atingida" 90 dias antes do vencimento cria card de renovação e notifica Comercial e Jurídico.',
    steps: [
      { stage: 'Solicitação', description: 'Comercial preenche CNPJ, escopo, valor, vigência e anexos obrigatórios.' },
      { stage: 'Revisão', description: 'Jurídico analisa cláusulas críticas (ou aciona Análise de IA) e registra versão.' },
      { stage: 'Alçada', description: 'Condicional verifica descontos ou multas especiais e roteia para Diretoria.' },
      { stage: 'Assinatura', description: 'Ação gera minuta final via template e monitora pendências de assinatura.' },
      { stage: 'Vigência', description: 'Database atualiza data de renovação e agenda próximo alerta automático.' }
    ],
    details: [
      { label: 'Responsáveis', value: 'Comercial, Jurídico, Financeiro e Diretoria.' },
      { label: 'Campos e dados capturados', value: 'CNPJ, valor, vigência, índice de reajuste, cláusulas de risco e anexos.' },
      { label: 'Resultado operacional', value: 'Zero contrato vencido sem aviso e revisão auditável entre versões.' }
    ]
  },
  {
    area: 'Recursos Humanos',
    tab: 'Admissão & Onboarding (RH)',
    title: 'Checklist admissional e acessos sem atrasos',
    description: 'Conecte gestor, RH, Departamento Pessoal e TI desde a aprovação da vaga até a entrega de equipamentos e acessos no primeiro dia.',
    database: 'Colaboradores, Cargos & Centros de Custo',
    automation: 'Gatilho "Anexo Adicionado" valida documentos obrigatórios e dispara e-mail + tarefas para TI e clínica.',
    steps: [
      { stage: 'Requisição', description: 'Gestor abre solicitação com cargo, faixa, centro de custo e data prevista.' },
      { stage: 'Aprovação', description: 'RH e liderança validam orçamento e liberam abertura do checklist.' },
      { stage: 'Documentos', description: 'Candidato envia documentos; pendências notificam automaticamente.' },
      { stage: 'Formalização', description: 'Geração de termos admissionais, exame ocupacional e cadastro via Consulta AJAX.' },
      { stage: 'Onboarding', description: 'TI provisiona acessos e gestor recebe agenda preparada para o primeiro dia.' }
    ],
    details: [
      { label: 'Responsáveis', value: 'RH, Departamento Pessoal, Gestor, TI Interna e Clínica.' },
      { label: 'Campos e dados capturados', value: 'Cargo, data de início, ASO, checklist documental e status de acessos.' },
      { label: 'Resultado operacional', value: 'Colaborador integrado no prazo e auditoria completa de compliance.' }
    ]
  },
  {
    area: 'Suprimentos',
    tab: 'Requisições & Alçadas de Compras',
    title: 'Cotações, alçadas e emissão de ordem de compra',
    description: 'Substitua pedidos por WhatsApp e e-mail por um fluxo com comparativo de fornecedores, cálculo de total e aprovação por alçada.',
    database: 'Fornecedores, Itens & Ordens de Compra',
    automation: 'Condicional compara valor calculado com alçada e atribui Diretoria automaticamente acima do limite.',
    steps: [
      { stage: 'Demanda', description: 'Área solicitante informa item, quantidade, justificativa e prazo necessário.' },
      { stage: 'Cotação', description: 'Comprador registra propostas e compara condições na Database de fornecedores.' },
      { stage: 'Validação', description: 'Ação "Calcular Campo" consolida valor total com frete e impostos.' },
      { stage: 'Alçada', description: 'Aprovação automática ou roteada para Financeiro e Diretoria conforme valor.' },
      { stage: 'Integração', description: 'Consulta AJAX registra pedido aprovado no ERP e notifica o solicitante.' }
    ],
    details: [
      { label: 'Responsáveis', value: 'Solicitante, Comprador, Financeiro e Diretoria.' },
      { label: 'Campos e dados capturados', value: 'Centro de custo, cotações, fornecedor vencedor, valor e número da OC.' },
      { label: 'Resultado operacional', value: 'Compras dentro da política e histórico de cotações preservado.' }
    ]
  },
  {
    area: 'Financeiro',
    tab: 'Solicitações & Prestação de Contas',
    title: 'Reembolsos, pagamentos e aprovações internas',
    description: 'Centralize pedidos de reembolso, adiantamentos e despesas pontuais com conferência de comprovantes e classificação contábil.',
    database: 'Centros de Custo & Contas Financeiras',
    automation: 'Gatilho "Cartão Criado" valida comprovantes e envia e-mail para o gestor aprovador.',
    steps: [
      { stage: 'Abertura', description: 'Colaborador informa despesas, centro de custo e anexa comprovantes.' },
      { stage: 'Conferência', description: 'Financeiro verifica elegibilidade, notas fiscais e calcula saldo líquido.' },
      { stage: 'Aprovação', description: 'Gestor da área aprova ou devolve com comentário registrado no cartão.' },
      { stage: 'Programação', description: 'Título segue para lote de pagamento com data de liquidação definida.' },
      { stage: 'Baixa', description: 'Comprovante anexado encerra o fluxo e atualiza o registro financeiro.' }
    ],
    details: [
      { label: 'Responsáveis', value: 'Colaborador, Gestor de área, Financeiro e Controladoria.' },
      { label: 'Campos e dados capturados', value: 'Valor, centro de custo, categoria, anexos fiscais e data de pagamento.' },
      { label: 'Resultado operacional', value: 'Fechamento mais rápido e zero despesa sem aprovação registrada.' }
    ]
  },
  {
    area: 'Operações e CS',
    tab: 'Renovações & Alertas de Vencimento',
    title: 'Antecipe prazos críticos antes que virem urgência',
    description: 'Controle vencimentos de contratos, licenças, certidões ou manutenções preventivas com gatilhos baseados em data.',
    database: 'Ativos, Licenças & Vencimentos',
    automation: 'Gatilho "Data Atingida" move o cartão para fila de atenção e envia e-mail escalonado se não houver tratativa.',
    steps: [
      { stage: 'Cadastro', description: 'Registro entra na Database com data de vencimento, responsável e prazo de aviso.' },
      { stage: 'Alerta prévio', description: 'No marco definido, cartão entra automaticamente em andamento.' },
      { stage: 'Avaliação', description: 'Responsável analisa necessidade de renovação, reajuste ou encerramento.' },
      { stage: 'Execução', description: 'Documentos são gerados e aprovações coletadas dentro do SLA.' },
      { stage: 'Atualização', description: 'Nova data de vigência é gravada na Database reiniciando o ciclo.' }
    ],
    details: [
      { label: 'Responsáveis', value: 'Operações, Jurídico, Compras, CS e Gestor do ativo.' },
      { label: 'Campos e dados capturados', value: 'Data de vencimento, dias de antecedência, SLA e próximo marco.' },
      { label: 'Resultado operacional', value: 'Previsibilidade contínua sobre obrigações e renovações recorrentes.' }
    ]
  }
]

const activeFlow = computed(() => realFlows[activeFlowIndex.value] || realFlows[0])

const comparisonRows = [
  {
    feature: 'Campos obrigatórios por etapa',
    spreadsheets: 'Depende de disciplina manual',
    generic: 'Limitado ou sem bloqueio de etapa',
    xerpKanban: 'Sim — impede avanço sem dados e anexos'
  },
  {
    feature: 'Cadastros conectados aos cartões',
    spreadsheets: 'Abas desconectadas e duplicadas',
    generic: 'Não possui ou exige plano extra',
    xerpKanban: 'Databases nativas — atualiza cadastros direto do fluxo'
  },
  {
    feature: 'Automações sem código',
    spreadsheets: 'Fórmulas frágeis ou macros',
    generic: 'Regras simples sem condicionais complexas',
    xerpKanban: '7 gatilhos, condicionais e 9 ações combináveis'
  },
  {
    feature: 'IA e geração de documentos',
    spreadsheets: 'Manual (copiar e colar)',
    generic: 'Exige integrações de terceiros',
    xerpKanban: 'Nativo nas ações do fluxo por template e IA'
  },
  {
    feature: 'Controle de SLA e vencimentos',
    spreadsheets: 'Formatação condicional manual',
    generic: 'Apenas data de entrega visual',
    xerpKanban: 'Gatilho Data Atingida + alertas por e-mail'
  },
  {
    feature: 'Integração em tempo real com ERP',
    spreadsheets: 'Exportação e importação manual',
    generic: 'Depende de conectores externos pagos',
    xerpKanban: 'Consulta AJAX nativa para X-ERP e APIs'
  },
  {
    feature: 'Permissões por área e auditoria',
    spreadsheets: 'Histórico frágil por arquivo',
    generic: 'Permissão básica por quadro',
    xerpKanban: 'Ambientes, níveis organizacionais e log completo'
  }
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
    answer: 'Diferente de quadros genéricos ou planilhas, o X-ERP Kanban une fluxos visuais a Databases relacionais, campos obrigatórios por etapa, controle de SLA com alertas, geração de documentos por template, análise por IA e integração via Consulta AJAX com ERP e sistemas externos.'
  },
  {
    question: 'O que são Databases no X-ERP Kanban e como elas se conectam aos cartões?',
    answer: 'Databases são tabelas estruturadas (como Contratos, Clientes, Colaboradores ou Fornecedores) vinculadas aos quadros. Um cartão lê informações da Database na abertura e atualiza esses registros automaticamente conforme avança no processo.'
  },
  {
    question: 'Quais automações, recursos de IA e geração de documentos a plataforma oferece?',
    answer: 'O motor de automações combina 7 gatilhos (incluindo Data Atingida, Cartão Movido e Campo Alterado), condicionais de negócio e 9 ações: mover cartão, atualizar ou calcular campo, atribuir responsável, comentar, enviar e-mail com template, gerar documento por template, executar análise de IA e rodar consulta AJAX.'
  },
  {
    question: 'O X-ERP Kanban funciona integrado ao X-ERP ou também com outros sistemas?',
    answer: 'Funciona integrado nativamente ao ecossistema X-ERP e também se conecta a APIs e outros sistemas corporativos através de Consultas AJAX e webhooks, podendo operar de forma independente.'
  },
  {
    question: 'Como funciona o controle de SLA, permissões por área e trilha de auditoria?',
    answer: 'Os ambientes respeitam níveis de acesso da organização. Cada etapa define SLA e responsáveis, dispara lembretes antes do vencimento e registra em histórico toda mudança de campo, anexo, aprovação e decisão para auditoria.'
  },
  {
    question: 'É difícil implantar ou já existem modelos prontos?',
    answer: 'A plataforma conta com uma Galeria de Modelos prontos para áreas como Contratos, RH, Compras e Financeiro, além de implantação assistida pela equipe Rentatec para adaptar campos e automações sem depender de código.'
  }
]

const selectProcess = (processName) => {
  leadForm.processType = processName
  const contactEl = document.getElementById('contato')
  if (contactEl) {
    contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  nextTick(() => {
    leadNameInput.value?.focus({ preventScroll: true })
  })
}

const submitLeadForm = async () => {
  if (isSubmitting.value) return

  isSubmitting.value = true
  leadMessage.value = ''

  try {
    const processPrefix = leadForm.processType
      ? `[Processo de interesse: ${leadForm.processType}]`
      : ''
    const notesToSend = [processPrefix, leadForm.notes.trim()].filter(Boolean).join('\n\n')

    const response = await fetch(leadsApiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        name: leadForm.name,
        email: leadForm.email,
        phone: leadForm.phone,
        company_name: leadForm.company_name,
        notes: notesToSend,
        form_key: leadFormKey
      })
    })

    const data = await response.json()

    if (!response.ok || !data.success) {
      throw new Error(data.message || 'Não foi possível enviar o formulário.')
    }

    leadMessageType.value = 'success'
    leadMessage.value = data.message || 'Formulário enviado com sucesso!'
    leadForm.name = ''
    leadForm.email = ''
    leadForm.phone = ''
    leadForm.company_name = ''
    leadForm.processType = ''
    leadForm.notes = ''
  } catch (error) {
    leadMessageType.value = 'error'
    leadMessage.value = error instanceof Error ? error.message : 'Ocorreu um erro ao enviar.'
  } finally {
    isSubmitting.value = false
  }
}

useProductSeo({
  title: 'X-ERP Kanban | Processos, Databases, Automações com IA e SLA | Rentatec',
  description: 'Plataforma no-code com Kanbans governados, Databases relacionais, 7 gatilhos de automação, análise de IA, geração de documentos, consulta AJAX e dashboards de SLA.',
  path: '/xerp-kanban',
  productName: 'X-ERP Kanban',
  applicationCategory: 'BusinessApplication',
  featureList: [
    'Kanbans e Ambientes com níveis de permissão organizacional',
    'Databases relacionais e campos customizados com cálculo automático',
    'Motor de automações no-code com 7 gatilhos, condicionais e 9 ações',
    'Análise de IA e geração automática de documentos por template',
    'Consultas AJAX para integração com X-ERP e APIs externas',
    'Dashboards, relatórios de SLA, galeria de modelos e alertas por e-mail'
  ],
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'X-ERP Kanban', path: '/xerp-kanban' }
  ],
  faqs
})
</script>
