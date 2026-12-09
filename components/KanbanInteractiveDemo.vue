<template>
  <section id="preview" class="bg-white py-24 md:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div class="max-w-2xl">
          <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Visão do quadro na prática</p>
          <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
            Experimente a interface real com Database, SLA e automações.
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
            @click="switchFlow(tab.key)"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <div class="mt-10 overflow-hidden rounded-xl border border-slate-200 bg-[#faf9f6] shadow-xl shadow-slate-900/5">
        <!-- Barra superior azul-marinho fiel ao produto -->
        <div
          class="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 text-white"
          style="background-color: #07172f; color: #ffffff;"
        >
          <div class="flex flex-wrap items-center gap-4">
            <div class="border-r border-white/15 pr-4">
              <p class="text-sm font-black tracking-wider text-white" style="color: #ffffff;">RENTATEC</p>
              <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-200">X-ERP Kanban · Modelos de processos</p>
            </div>
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="text-sm font-bold text-white" style="color: #ffffff;">{{ activeBoard.title }}</span>
              <span class="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-blue-100">
                <CircleStackIcon class="h-3.5 w-3.5" />
                {{ activeBoard.database }}
              </span>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <span class="rounded-md bg-emerald-500/20 px-2.5 py-1 text-xs font-bold text-emerald-200">
              {{ activeBoard.slaBadge }}
            </span>
            <span class="rounded-md bg-white/10 px-2.5 py-1 text-xs font-bold text-white">
              {{ completedCount }}/{{ totalCount }} concluídos
            </span>
            <span
              :class="[
                'rounded-md px-2.5 py-1 text-xs font-bold transition',
                automationCount > 0 ? 'bg-[#086ce5] text-white' : 'bg-white/10 text-blue-100'
              ]"
            >
              Automações: {{ automationCount }}
            </span>
          </div>
        </div>

        <!-- Barra de ferramentas -->
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2.5">
          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-lg bg-[#086ce5] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#075cc0]"
              @click="showNewCardForm = !showNewCardForm"
            >
              {{ showNewCardForm ? 'Cancelar' : '+ Novo cartão' }}
            </button>

            <div class="inline-flex rounded-lg border border-slate-200 bg-[#f8fafc] p-0.5">
              <button
                type="button"
                :class="[
                  'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition',
                  viewMode === 'kanban' ? 'bg-white text-[#086ce5] shadow-sm' : 'text-slate-600 hover:text-[#101b2d]'
                ]"
                @click="viewMode = 'kanban'"
              >
                <ViewColumnsIcon class="h-3.5 w-3.5" />
                Kanban
              </button>
              <button
                type="button"
                :class="[
                  'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition',
                  viewMode === 'list' ? 'bg-white text-[#086ce5] shadow-sm' : 'text-slate-600 hover:text-[#101b2d]'
                ]"
                @click="viewMode = 'list'"
              >
                <ListBulletIcon class="h-3.5 w-3.5" />
                Lista
              </button>
            </div>

            <button
              type="button"
              :class="[
                'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition',
                showDashboardPanel
                  ? 'border-[#086ce5] bg-[#edf4fc] text-[#086ce5]'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-[#101b2d]'
              ]"
              @click="showDashboardPanel = !showDashboardPanel"
            >
              <ChartBarIcon class="h-3.5 w-3.5" />
              Dashboard
            </button>

            <button
              type="button"
              :disabled="isSimulating"
              :class="[
                'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition',
                isSimulating
                  ? 'border-[#086ce5] bg-[#086ce5] text-white'
                  : 'border-[#086ce5]/30 bg-[#edf4fc] text-[#086ce5] hover:bg-[#086ce5] hover:text-white'
              ]"
              @click="runDemoSimulation"
            >
              <span>▶</span>
              <span>{{ isSimulating ? 'Simulando...' : 'Simular fluxo' }}</span>
            </button>

            <span class="hidden items-center gap-1 px-2 text-xs font-semibold text-slate-400 xl:inline-flex">
              Relatórios · Documentos · Mapa do Processo
            </span>
          </div>

          <div class="flex items-center gap-2">
            <span class="hidden text-xs font-medium text-slate-500 md:inline">
              Arraste um cartão entre colunas ou clique para abrir
            </span>
            <button
              v-if="hasModified"
              type="button"
              class="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 transition hover:border-slate-300 hover:text-[#101b2d]"
              @click="resetFlow"
            >
              Resetar
            </button>
          </div>
        </div>

        <!-- Painel compacto de Dashboard ao vivo -->
        <div v-if="showDashboardPanel" class="border-b border-slate-200 bg-[#f3f7fc] px-4 py-4">
          <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div class="rounded-lg border border-slate-200 bg-white p-3.5">
              <span class="text-[11px] font-black uppercase tracking-wide text-[#086ce5]">Total no fluxo</span>
              <p class="mt-1 text-2xl font-bold text-[#101b2d]">{{ totalCount }} cartões</p>
            </div>
            <div class="rounded-lg border border-slate-200 bg-white p-3.5">
              <span class="text-[11px] font-black uppercase tracking-wide text-emerald-700">Concluídos no prazo</span>
              <p class="mt-1 text-2xl font-bold text-[#101b2d]">{{ completedCount }} de {{ totalCount }}</p>
            </div>
            <div class="rounded-lg border border-slate-200 bg-white p-3.5">
              <span class="text-[11px] font-black uppercase tracking-wide text-red-600">Em alerta / prioridade</span>
              <p class="mt-1 text-2xl font-bold text-[#101b2d]">{{ urgentCount }} cartões</p>
            </div>
            <div class="rounded-lg border border-slate-200 bg-white p-3.5">
              <span class="text-[11px] font-black uppercase tracking-wide text-[#086ce5]">Automações nesta sessão</span>
              <p class="mt-1 text-2xl font-bold text-[#101b2d]">{{ automationCount }} execuções</p>
            </div>
          </div>
        </div>

        <!-- Formulário inline para criação rápida -->
        <form
          v-if="showNewCardForm"
          class="flex flex-col gap-3 border-b border-slate-200 bg-white px-4 py-4 sm:flex-row sm:items-end"
          @submit.prevent="createCard"
        >
          <div class="flex-1">
            <label for="demo-new-card-title" class="block text-xs font-bold text-[#101b2d]">Assunto / Título do cartão *</label>
            <input
              id="demo-new-card-title"
              v-model="newCardTitle"
              type="text"
              required
              class="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#101b2d] outline-none transition focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
              placeholder="Ex.: Revisão de contrato de parceria"
            />
          </div>
          <div class="sm:w-44">
            <label for="demo-new-card-priority" class="block text-xs font-bold text-[#101b2d]">Etiqueta inicial</label>
            <select
              id="demo-new-card-priority"
              v-model="newCardPriority"
              class="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#101b2d] outline-none transition focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
            >
              <option value="Normal">Acompanhar</option>
              <option value="Urgente">Prioridade alta</option>
            </select>
          </div>
          <button
            type="submit"
            class="rounded-lg bg-[#086ce5] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#075cc0]"
          >
            Criar na Entrada
          </button>
        </form>

        <!-- Barra de pesquisa e filtros funcionais -->
        <div class="flex flex-col gap-3 border-b border-slate-200 bg-[#faf9f6] px-4 py-2.5 lg:flex-row lg:items-center lg:justify-between">
          <div class="relative flex-1 lg:max-w-md">
            <MagnifyingGlassIcon class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              v-model="searchQuery"
              type="search"
              class="w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-9 pr-3 text-xs text-[#101b2d] outline-none transition placeholder:text-slate-400 focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
              placeholder="Pesquisar cartões por título, tipo ou etiqueta..."
              aria-label="Pesquisar cartões"
            />
          </div>

          <div class="flex flex-wrap items-center gap-1.5">
            <button
              v-for="filterOption in filterOptions"
              :key="filterOption.key"
              type="button"
              :class="[
                'rounded-md px-2.5 py-1 text-xs font-bold transition',
                activeFilter === filterOption.key
                  ? 'bg-[#086ce5] text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-[#101b2d]'
              ]"
              @click="activeFilter = filterOption.key"
            >
              {{ filterOption.label }}
            </button>
          </div>
        </div>

        <!-- Visão Kanban (4 colunas com cabeçalho colorido fiel ao produto) -->
        <div v-if="viewMode === 'kanban'" class="grid gap-3 bg-[#f3f7fc] p-4 sm:grid-cols-2 lg:grid-cols-4">
          <section
            v-for="(column, colIndex) in filteredColumns"
            :key="column.title"
            :class="[
              'flex min-h-[320px] flex-col overflow-hidden rounded-xl border transition',
              dragOverColIndex === colIndex
                ? 'border-[#086ce5] bg-blue-50/70 ring-2 ring-[#086ce5]/25'
                : 'border-slate-200 bg-[#eef2f6]'
            ]"
            @dragover.prevent="onDragOver(colIndex)"
            @dragleave="onDragLeave(colIndex)"
            @drop="onDrop(colIndex)"
          >
            <div
              :class="[
                'flex items-center justify-between px-3.5 py-2.5 text-white',
                colIndex === activeBoard.columns.length - 1 ? 'bg-emerald-600' : 'bg-[#086ce5]'
              ]"
            >
              <div class="flex items-center gap-1.5">
                <FlagIcon v-if="colIndex === activeBoard.columns.length - 1" class="h-3.5 w-3.5 text-white" />
                <h3 class="text-xs font-bold text-white" style="color: #ffffff;">{{ column.title }}</h3>
              </div>
              <span class="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white/20 px-1.5 text-[11px] font-bold text-white">
                {{ column.cards.length }}
              </span>
            </div>

            <div class="flex-1 space-y-2.5 p-2.5">
              <article
                v-for="card in column.cards"
                :key="card.id"
                draggable="true"
                :class="[
                  'group cursor-pointer rounded-lg border bg-white p-3.5 shadow-sm transition-all duration-300',
                  simulatingCardId === card.id
                    ? 'scale-[1.02] border-[#086ce5] shadow-lg ring-2 ring-[#086ce5]'
                    : 'border-slate-200 hover:border-[#086ce5] hover:shadow-md'
                ]"
                @dragstart="onDragStart(card.id, colIndex)"
                @dragend="onDragEnd"
                @click="openCard(colIndex, card.id)"
              >
                <div
                  v-if="simulatingCardId === card.id && simulatingStepLabel"
                  class="mb-2 inline-flex items-center gap-1.5 rounded-md bg-[#edf4fc] px-2.5 py-1 text-[11px] font-bold text-[#086ce5]"
                >
                  {{ simulatingStepLabel }}
                </div>

                <div class="flex items-start justify-between gap-2">
                  <h4 class="text-sm font-bold leading-5 text-[#101b2d]">
                    {{ card.title }} · {{ card.cardNumber.slice(-3) }}
                  </h4>
                  <span
                    :class="[
                      'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full',
                      card.slaStatus === 'danger'
                        ? 'bg-red-100 text-red-600'
                        : card.slaStatus === 'done'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-700'
                    ]"
                    :title="`SLA: ${card.sla}`"
                  >
                    <ClockIcon class="h-3.5 w-3.5" />
                  </span>
                </div>

                <div class="mt-2">
                  <span
                    class="inline-flex rounded px-2 py-0.5 text-[11px] font-bold"
                    :class="card.tagSolidClass"
                  >
                    {{ card.tag }}
                  </span>
                </div>

                <div class="mt-3 space-y-1 text-xs leading-5 text-slate-600">
                  <p><span class="text-slate-400">Tipo de solicitação:</span> {{ card.requestType }}</p>
                  <p><span class="text-slate-400">Prazo previsto:</span> {{ card.dueDate }}</p>
                </div>

                <div class="mt-3 border-t border-slate-100 pt-2.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                  <div class="grid grid-cols-[44px_1fr] gap-x-2 gap-y-0.5">
                    <span class="text-slate-400">CRIADO</span>
                    <span>{{ card.createdShort }}</span>
                    <span class="text-slate-400">VENCE</span>
                    <span>{{ card.dueShort }}</span>
                  </div>
                </div>
              </article>

              <p
                v-if="column.cards.length === 0"
                class="rounded-lg border border-dashed border-slate-300 bg-white/60 px-3 py-6 text-center text-xs text-slate-400"
              >
                Nenhum cartão nesta etapa
              </p>
            </div>
          </section>
        </div>

        <!-- Visão Lista (alternativa real da toolbar) -->
        <div v-else class="overflow-x-auto bg-white">
          <table class="min-w-[680px] w-full text-left text-xs">
            <thead>
              <tr class="border-b border-slate-200 bg-[#f3f7fc] text-[11px] font-black uppercase tracking-wider text-slate-500">
                <th class="px-4 py-3">Cartão</th>
                <th class="px-4 py-3">Fase</th>
                <th class="px-4 py-3">Etiqueta</th>
                <th class="px-4 py-3">Tipo</th>
                <th class="px-4 py-3">Responsável</th>
                <th class="px-4 py-3">Prazo previsto</th>
                <th class="px-4 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              <tr
                v-for="row in flattenedCards"
                :key="row.card.id"
                class="cursor-pointer transition hover:bg-[#f3f7fc]/60"
                @click="openCard(row.colIndex, row.card.id)"
              >
                <td class="px-4 py-3 font-bold text-[#101b2d]">
                  {{ row.card.title }}
                  <span class="ml-1 font-normal text-slate-400">#{{ row.card.cardNumber }}</span>
                </td>
                <td class="px-4 py-3 font-semibold text-slate-700">{{ row.colTitle }}</td>
                <td class="px-4 py-3">
                  <span class="inline-flex rounded px-2 py-0.5 text-[11px] font-bold" :class="row.card.tagSolidClass">
                    {{ row.card.tag }}
                  </span>
                </td>
                <td class="px-4 py-3 text-slate-600">{{ row.card.requestType }}</td>
                <td class="px-4 py-3 text-slate-600">{{ row.card.owner }}</td>
                <td class="px-4 py-3 text-slate-600">{{ row.card.dueDate }}</td>
                <td class="px-4 py-3 text-right">
                  <button
                    type="button"
                    class="font-bold text-[#086ce5] hover:text-[#075cc0]"
                    @click.stop="openCard(row.colIndex, row.card.id)"
                  >
                    Abrir
                  </button>
                </td>
              </tr>
              <tr v-if="flattenedCards.length === 0">
                <td colspan="7" class="px-4 py-8 text-center text-slate-500">
                  Nenhum cartão corresponde ao filtro selecionado.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Barra inferior do motor de automação -->
        <div class="flex flex-col gap-3 border-t border-slate-200 bg-white px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div class="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#101b2d]">
            <span
              :class="[
                'rounded px-2.5 py-1 font-black uppercase tracking-wide',
                lastRule.executed ? 'bg-emerald-50 text-emerald-700' : 'bg-[#edf4fc] text-[#086ce5]'
              ]"
            >
              {{ lastRule.executed ? '⚡ Automação executada' : 'Gatilho' }}
            </span>
            <span class="font-bold text-[#101b2d]">{{ lastRule.trigger }}</span>
            <span class="text-slate-400">→</span>
            <span class="rounded bg-slate-100 px-2.5 py-1 font-black uppercase tracking-wide text-slate-700">Condição</span>
            <span>{{ lastRule.condition }}</span>
            <span class="text-slate-400">→</span>
            <span class="rounded bg-emerald-50 px-2.5 py-1 font-black uppercase tracking-wide text-emerald-700">Ação</span>
            <span>{{ lastRule.action }}</span>
          </div>

          <button
            type="button"
            class="inline-flex w-fit shrink-0 items-center justify-center text-xs font-black text-[#086ce5] transition hover:text-[#075cc0]"
            @click="emit('select-process', activeBoard.processName)"
          >
            Usar este modelo no meu fluxo →
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Amplo de 3 Colunas (estilo fiel ao registro real do X-ERP Kanban) -->
    <div
      v-if="activeCard"
      class="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/55 p-2 backdrop-blur-[1px] sm:p-5"
      role="dialog"
      aria-modal="true"
      :aria-label="`Registro ${activeCard.title}`"
      @click="closeCard"
    >
      <div
        class="flex h-[90vh] w-full max-w-[1220px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#faf9f6] shadow-2xl"
        @click.stop
      >
        <!-- Cabeçalho azul-marinho do modal -->
        <div
          class="flex items-start justify-between gap-4 px-5 py-4 text-white"
          style="background-color: #07172f; color: #ffffff;"
        >
          <div>
            <h3 class="text-lg font-bold leading-snug text-white" style="color: #ffffff;">
              {{ activeCard.title }} · {{ activeCard.cardNumber.slice(-3) }}
            </h3>
            <div class="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-200">
              <span>Cartão {{ activeCard.cardNumber }}</span>
              <span class="text-white/30">•</span>
              <span>Fase {{ activeColumnTitle }}</span>
              <span class="inline-flex items-center gap-1.5 rounded bg-white/15 px-2 py-0.5 text-[11px] font-semibold text-white">
                <span class="h-2 w-2 rounded-full bg-[#38bdf8]"></span>
                {{ activeColumnTitle }}
              </span>
            </div>
            <div class="mt-2.5 flex flex-wrap items-center gap-2">
              <span class="inline-flex items-center gap-1.5 rounded border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-slate-100">
                E-mail de contato: {{ activeCard.contactEmail }}
              </span>
              <span class="inline-flex items-center gap-1.5 rounded border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-slate-100">
                SLA: {{ activeCard.sla }}
              </span>
            </div>
          </div>

          <button
            type="button"
            class="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-sm font-bold text-white transition hover:bg-white/20"
            aria-label="Fechar detalhes do cartão"
            @click="closeCard"
          >
            ✕
          </button>
        </div>

        <!-- Corpo em 3 colunas -->
        <div class="grid min-h-0 flex-1 overflow-y-auto lg:grid-cols-[360px_1fr_250px] lg:overflow-hidden">
          <!-- Coluna Esquerda: Data, Etiquetas, Abas e Histórico de Fases + Database -->
          <div class="flex flex-col border-b border-slate-200 bg-[#faf9f6] lg:overflow-y-auto lg:border-b-0 lg:border-r">
            <div class="border-b border-slate-200 px-4 py-3.5">
              <div class="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                <CalendarIcon class="h-4 w-4 text-slate-400" />
                <span>{{ activeCard.createdAt }}</span>
              </div>

              <div class="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                <span class="inline-flex rounded px-2.5 py-1 text-xs font-bold" :class="activeCard.tagSolidClass">
                  {{ activeCard.tag }}
                </span>

                <div class="relative">
                  <button
                    type="button"
                    class="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-[#101b2d] transition hover:border-[#086ce5]"
                    @click="showLabelPicker = !showLabelPicker"
                  >
                    <TagIcon class="h-3.5 w-3.5 text-slate-500" />
                    Etiquetas
                    <span class="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-black text-slate-700">{{ activeCard.labels.length }}</span>
                  </button>

                  <div
                    v-if="showLabelPicker"
                    class="absolute right-0 top-9 z-20 w-52 rounded-lg border border-slate-200 bg-white p-2 shadow-xl"
                  >
                    <p class="px-2 py-1 text-[10px] font-black uppercase tracking-wider text-slate-400">Alternar etiquetas</p>
                    <button
                      v-for="labelOption in availableLabels"
                      :key="labelOption.name"
                      type="button"
                      class="flex w-full items-center justify-between rounded px-2 py-1.5 text-left text-xs font-semibold text-[#101b2d] hover:bg-[#f3f7fc]"
                      @click="toggleCardLabel(labelOption)"
                    >
                      <span>{{ labelOption.name }}</span>
                      <span v-if="activeCard.labels.includes(labelOption.name)" class="font-black text-[#086ce5]">✓</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Barra de abas com ícones igual ao sistema real -->
            <div class="flex items-center gap-1 border-b border-slate-200 bg-white px-3">
              <button
                type="button"
                :class="[
                  'inline-flex items-center gap-1.5 border-b-2 px-2 py-2.5 text-xs font-bold transition',
                  activeModalTab === 'history' ? 'border-[#086ce5] text-[#101b2d]' : 'border-transparent text-slate-500 hover:text-[#101b2d]'
                ]"
                title="Histórico de Fases"
                @click="activeModalTab = 'history'"
              >
                <RectangleStackIcon class="h-4 w-4 text-[#086ce5]" />
                <span>Histórico de Fases</span>
              </button>

              <button
                type="button"
                :class="[
                  'inline-flex items-center border-b-2 p-2.5 transition',
                  activeModalTab === 'timeline' ? 'border-[#086ce5] text-[#086ce5]' : 'border-transparent text-slate-500 hover:text-[#101b2d]'
                ]"
                title="Trilha de Auditoria"
                aria-label="Trilha de Auditoria"
                @click="activeModalTab = 'timeline'"
              >
                <ClockIcon class="h-4 w-4" />
              </button>

              <button
                type="button"
                :class="[
                  'inline-flex items-center gap-1 border-b-2 px-2 py-2.5 text-xs font-bold transition',
                  activeModalTab === 'comments' ? 'border-[#086ce5] text-[#086ce5]' : 'border-transparent text-slate-500 hover:text-[#101b2d]'
                ]"
                title="Comentários"
                aria-label="Comentários"
                @click="activeModalTab = 'comments'"
              >
                <ChatBubbleLeftIcon class="h-4 w-4" />
                <span v-if="activeCard.comments.length" class="text-[10px]">{{ activeCard.comments.length }}</span>
              </button>

              <button
                type="button"
                :class="[
                  'inline-flex items-center border-b-2 p-2.5 transition',
                  activeModalTab === 'docs' ? 'border-[#086ce5] text-[#086ce5]' : 'border-transparent text-slate-500 hover:text-[#101b2d]'
                ]"
                title="Documentos"
                aria-label="Documentos"
                @click="activeModalTab = 'docs'"
              >
                <PaperClipIcon class="h-4 w-4" />
              </button>

              <button
                type="button"
                :class="[
                  'inline-flex items-center gap-1 border-b-2 px-2 py-2.5 text-xs font-bold transition',
                  activeModalTab === 'database' ? 'border-[#086ce5] text-[#086ce5]' : 'border-transparent text-slate-500 hover:text-[#101b2d]'
                ]"
                title="Database vinculada"
                aria-label="Database vinculada"
                @click="activeModalTab = 'database'"
              >
                <CircleStackIcon class="h-4 w-4" />
                <span class="text-[10px]">1</span>
              </button>
            </div>

            <!-- Conteúdo da aba selecionada -->
            <div class="flex-1 space-y-3 p-3.5">
              <!-- Aba 1: Histórico de Fases (padrão igual ao print real) -->
              <template v-if="activeModalTab === 'history'">
                <div
                  v-for="(phase, pIdx) in activeCard.phaseHistory"
                  :key="phase.phaseName + pIdx"
                  class="overflow-hidden rounded-lg border border-slate-200 bg-white"
                >
                  <button
                    type="button"
                    class="flex w-full items-center justify-between gap-2 bg-[#f8fafc] px-3.5 py-2.5 text-left"
                    @click="phase.expanded = !phase.expanded"
                  >
                    <div>
                      <div class="flex items-center gap-2">
                        <span class="h-2 w-2 rounded-full bg-[#086ce5]"></span>
                        <span class="text-xs font-bold text-[#101b2d]">{{ phase.phaseName }}</span>
                      </div>
                      <p class="mt-0.5 pl-4 text-[11px] text-slate-500">{{ phase.timestamp }}</p>
                    </div>
                    <div class="flex items-center gap-2">
                      <span class="text-[11px] font-semibold text-slate-500">{{ phase.elapsed }}</span>
                      <ChevronUpIcon :class="['h-4 w-4 text-slate-500 transition', !phase.expanded && 'rotate-180']" />
                    </div>
                  </button>

                  <div v-if="phase.expanded" class="space-y-3 border-t border-slate-200 p-3.5">
                    <template v-if="phase.isInitial">
                      <div>
                        <label class="block text-[11px] font-bold text-slate-700">
                          Assunto do atendimento <span class="text-red-500">*</span>
                        </label>
                        <div class="mt-1 rounded border border-slate-200 bg-[#f8fafc] px-2.5 py-1.5 text-xs text-[#101b2d]">
                          {{ activeCard.title }} · {{ activeCard.cardNumber.slice(-3) }}
                        </div>
                      </div>

                      <div>
                        <label class="block text-[11px] font-bold text-slate-700">
                          Tipo de solicitação <span class="text-red-500">*</span>
                        </label>
                        <div class="mt-1 rounded border border-slate-200 bg-[#f8fafc] px-2.5 py-1.5 text-xs text-[#101b2d]">
                          {{ activeCard.requestType }}
                        </div>
                      </div>

                      <div>
                        <label class="block text-[11px] font-bold text-slate-700">
                          Pessoa de contato <span class="text-red-500">*</span>
                        </label>
                        <div class="mt-1 rounded border border-slate-200 bg-[#f8fafc] px-2.5 py-1.5 text-xs text-[#101b2d]">
                          {{ activeCard.contactName }}
                        </div>
                      </div>

                      <div>
                        <label class="block text-[11px] font-bold text-slate-700">E-mail de contato</label>
                        <div class="mt-1 rounded border border-slate-200 bg-[#f8fafc] px-2.5 py-1.5 text-xs text-[#101b2d]">
                          {{ activeCard.contactEmail }}
                        </div>
                      </div>

                      <!-- Card de Database vinculada dentro do histórico igual ao print real -->
                      <div>
                        <label class="block text-[11px] font-bold text-slate-700">Registro vinculado na Database</label>
                        <div class="mt-1 rounded-lg border border-slate-200 bg-[#f8fafc] p-2.5">
                          <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-1.5 text-xs font-bold text-[#101b2d]">
                              <CircleStackIcon class="h-3.5 w-3.5 text-slate-500" />
                              <span>{{ activeCard.databaseRecord.title }}</span>
                            </div>
                            <ArrowTopRightOnSquareIcon class="h-3.5 w-3.5 text-slate-400" />
                          </div>
                          <div class="mt-2 grid grid-cols-2 gap-2 border-t border-slate-200 pt-2 text-[11px]">
                            <div>
                              <span class="block text-slate-400">{{ activeCard.databaseRecord.col1Label }}</span>
                              <span class="font-semibold text-[#101b2d]">{{ activeCard.databaseRecord.col1Value }}</span>
                            </div>
                            <div>
                              <span class="block text-slate-400">{{ activeCard.databaseRecord.col2Label }}</span>
                              <span class="font-semibold text-[#101b2d]">{{ activeCard.databaseRecord.col2Value }}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label class="block text-[11px] font-bold text-slate-700">
                          Contexto e objetivo <span class="text-red-500">*</span>
                        </label>
                        <div class="mt-1 rounded border border-slate-200 bg-[#f8fafc] px-2.5 py-2 text-xs leading-5 text-slate-600">
                          {{ activeCard.context }}
                        </div>
                      </div>
                    </template>

                    <template v-else>
                      <div>
                        <span class="block text-[11px] font-bold text-slate-500">Diagnóstico registrado</span>
                        <p class="mt-1 text-xs leading-5 text-[#101b2d]">{{ phase.diagnosis || 'Sem diagnóstico informado' }}</p>
                      </div>
                      <div>
                        <span class="block text-[11px] font-bold text-slate-500">Tratativa aplicada</span>
                        <p class="mt-1 text-xs leading-5 text-[#101b2d]">{{ phase.actionTaken || 'Sem tratativa informada' }}</p>
                      </div>
                      <div>
                        <span class="block text-[11px] font-bold text-slate-500">Escalonamento</span>
                        <p class="mt-1 text-xs font-semibold text-[#101b2d]">{{ phase.escalated }}</p>
                      </div>
                    </template>
                  </div>
                </div>
              </template>

              <!-- Aba 2: Auditoria / Timeline -->
              <template v-else-if="activeModalTab === 'timeline'">
                <div class="rounded-lg border border-slate-200 bg-white p-3.5">
                  <p class="text-xs font-black uppercase tracking-wider text-[#086ce5]">Linha do tempo completa</p>
                  <ol class="mt-3 space-y-2.5 border-l-2 border-slate-200 pl-3.5">
                    <li v-for="(entry, idx) in activeCard.timeline" :key="idx" class="text-xs leading-5">
                      <span class="font-bold text-slate-400">{{ entry.time }}</span>
                      <span class="mx-1 text-slate-300">•</span>
                      <span class="font-medium text-[#101b2d]">{{ entry.event }}</span>
                    </li>
                  </ol>
                </div>
              </template>

              <!-- Aba 3: Comentários -->
              <template v-else-if="activeModalTab === 'comments'">
                <div class="space-y-3 rounded-lg border border-slate-200 bg-white p-3.5">
                  <p class="text-xs font-black uppercase tracking-wider text-[#086ce5]">Comentários no cartão</p>
                  <div v-for="(comment, idx) in activeCard.comments" :key="idx" class="rounded-lg bg-[#f3f7fc] p-2.5 text-xs">
                    <div class="flex items-center justify-between text-[11px]">
                      <strong class="font-bold text-[#101b2d]">{{ comment.author }}</strong>
                      <span class="text-slate-400">{{ comment.time }}</span>
                    </div>
                    <p class="mt-1 leading-5 text-slate-700">{{ comment.text }}</p>
                  </div>

                  <form class="space-y-2 pt-2" @submit.prevent="addComment">
                    <textarea
                      v-model="newCommentText"
                      rows="2"
                      required
                      class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-[#101b2d] outline-none focus:border-[#086ce5]"
                      placeholder="Escreva um comentário (dispara gatilho Comentário Adicionado)..."
                    ></textarea>
                    <button
                      type="submit"
                      class="w-full rounded-lg bg-[#086ce5] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#075cc0]"
                    >
                      Publicar comentário
                    </button>
                  </form>
                </div>
              </template>

              <!-- Aba 4: Documentos -->
              <template v-else-if="activeModalTab === 'docs'">
                <div class="space-y-3 rounded-lg border border-slate-200 bg-white p-3.5">
                  <p class="text-xs font-black uppercase tracking-wider text-[#086ce5]">Documentos do cartão</p>
                  <div v-if="activeCard.generatedDoc" class="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs">
                    <p class="font-bold text-emerald-800">{{ activeCard.generatedDoc }}</p>
                    <p class="mt-0.5 text-emerald-700">Gerado automaticamente via template da etapa.</p>
                  </div>
                  <p v-else class="text-xs leading-5 text-slate-500">
                    Documentos gerados por automação da etapa aparecem aqui.
                  </p>
                </div>
              </template>

              <!-- Aba 6: Database completa -->
              <template v-else-if="activeModalTab === 'database'">
                <div class="space-y-2.5 rounded-lg border border-slate-200 bg-white p-3.5">
                  <p class="text-xs font-black uppercase tracking-wider text-[#086ce5]">{{ activeBoard.database }}</p>
                  <div
                    v-for="field in activeCard.databaseFields"
                    :key="field.label"
                    class="rounded-lg border border-slate-200 bg-[#f8fafc] p-2.5 text-xs"
                  >
                    <span class="block text-[10px] font-bold uppercase tracking-wide text-slate-400">{{ field.label }}</span>
                    <span class="mt-0.5 block font-semibold text-[#101b2d]">{{ field.value }}</span>
                  </div>
                  <div class="rounded-lg border border-slate-200 bg-[#f8fafc] p-2.5 text-xs">
                    <span class="block text-[10px] font-bold uppercase tracking-wide text-slate-400">Status na Database</span>
                    <span
                      :class="[
                        'mt-0.5 block font-bold',
                        activeCardColIndex === activeBoard.columns.length - 1 ? 'text-emerald-700' : 'text-[#086ce5]'
                      ]"
                    >
                      {{ activeCardColIndex === activeBoard.columns.length - 1 ? 'Sincronizado ✓' : 'Vinculado em execução' }}
                    </span>
                  </div>
                </div>
              </template>
            </div>
          </div>

          <!-- Coluna Central: Formulário editável da fase atual -->
          <div class="space-y-4 bg-[#faf9f6] p-5 lg:overflow-y-auto">
            <div
              v-if="modalToast"
              class="flex items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-bold text-emerald-800"
            >
              <span>⚡ {{ modalToast }}</span>
              <button type="button" class="text-emerald-700 hover:text-emerald-950" @click="modalToast = ''">✕</button>
            </div>

            <div class="rounded-lg border border-slate-200 bg-white p-4">
              <div class="flex items-center justify-between gap-2">
                <label for="phase-diagnosis" class="text-xs font-bold text-[#101b2d]">
                  Diagnóstico / Análise da etapa <span class="text-red-500">*</span>
                </label>
                <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                  <CloudArrowUpIcon class="h-4 w-4" />
                </span>
              </div>
              <textarea
                id="phase-diagnosis"
                v-model="activeCard.phaseForm.diagnosis"
                rows="3"
                class="mt-2.5 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs leading-5 text-[#101b2d] outline-none transition focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
                @change="onPhaseFieldChanged('Diagnóstico')"
              ></textarea>
            </div>

            <div class="rounded-lg border border-slate-200 bg-white p-4">
              <div class="flex items-center justify-between gap-2">
                <label for="phase-action-taken" class="text-xs font-bold text-[#101b2d]">
                  Tratativa aplicada <span class="text-red-500">*</span>
                </label>
                <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                  <CloudArrowUpIcon class="h-4 w-4" />
                </span>
              </div>
              <textarea
                id="phase-action-taken"
                v-model="activeCard.phaseForm.actionTaken"
                rows="3"
                class="mt-2.5 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs leading-5 text-[#101b2d] outline-none transition focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
                @change="onPhaseFieldChanged('Tratativa aplicada')"
              ></textarea>
            </div>

            <div class="rounded-lg border border-slate-200 bg-white p-4">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold text-[#101b2d]">
                  Precisou escalonar ou acionar alçada? <span class="text-red-500">*</span>
                </span>
                <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                  <CloudArrowUpIcon class="h-4 w-4" />
                </span>
              </div>

              <div class="mt-2.5 divide-y divide-slate-100 overflow-hidden rounded-md border border-slate-200">
                <label
                  v-for="option in ['Não', 'Sim']"
                  :key="option"
                  :class="[
                    'flex cursor-pointer items-center gap-3 px-3.5 py-2.5 text-xs font-semibold transition',
                    activeCard.phaseForm.escalated === option ? 'bg-[#eef2f6] text-[#101b2d]' : 'bg-white text-slate-600 hover:bg-slate-50'
                  ]"
                >
                  <input
                    v-model="activeCard.phaseForm.escalated"
                    type="radio"
                    name="phase-escalated"
                    :value="option"
                    class="h-4 w-4 border-slate-300 text-[#086ce5] focus:ring-[#086ce5]"
                    @change="onEscalationChange(option)"
                  />
                  <span>{{ option }}</span>
                </label>
              </div>
            </div>

            <div class="rounded-lg border border-slate-200 bg-white p-4">
              <p class="text-xs font-bold text-[#101b2d]">Checklist obrigatório da etapa</p>
              <div class="mt-2.5 space-y-1.5">
                <label
                  v-for="item in activeCard.checklist"
                  :key="item.id"
                  class="flex cursor-pointer items-center gap-2.5 rounded-md border border-slate-200 px-3 py-2 text-xs transition hover:border-blue-300"
                >
                  <input
                    type="checkbox"
                    :checked="item.done"
                    class="h-4 w-4 rounded border-slate-300 text-[#086ce5] focus:ring-[#086ce5]"
                    @change="toggleChecklistItem(item.id)"
                  />
                  <span :class="item.done ? 'text-slate-400 line-through' : 'font-medium text-[#101b2d]'">
                    {{ item.label }}
                  </span>
                </label>
              </div>
            </div>
          </div>

          <!-- Coluna Direita: Mover card para fase (estilo idêntico ao print real) -->
          <div class="flex flex-col justify-between border-t border-slate-200 bg-[#faf9f6] p-4 lg:overflow-y-auto lg:border-l lg:border-t-0">
            <div>
              <div class="flex items-center gap-1.5 text-xs font-bold text-[#101b2d]">
                <ArrowsUpDownIcon class="h-4 w-4 text-slate-500" />
                <span>Mover card para fase</span>
              </div>

              <p class="mt-4 text-[11px] font-semibold text-slate-500">Próximas fases</p>

              <div class="mt-2 space-y-2">
                <button
                  v-for="target in forwardPhases"
                  :key="target.index"
                  type="button"
                  class="w-full rounded-r-md border-l-4 border-[#086ce5] bg-[#edf4fc] px-3.5 py-2.5 text-left text-xs font-bold text-[#07172f] transition hover:bg-blue-100"
                  @click="moveCardFromModal(target.index)"
                >
                  → {{ target.title }}
                </button>

                <p
                  v-if="forwardPhases.length === 0"
                  class="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-bold text-emerald-800"
                >
                  ✓ Fluxo finalizado
                </p>
              </div>

              <div v-if="previousPhases.length > 0" class="mt-5 border-t border-slate-200 pt-4">
                <p class="text-[11px] font-semibold text-slate-500">Retornar fase</p>
                <div class="mt-2 space-y-1.5">
                  <button
                    v-for="target in previousPhases"
                    :key="target.index"
                    type="button"
                    class="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-left text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:text-[#101b2d]"
                    @click="moveCardFromModal(target.index)"
                  >
                    ← {{ target.title }}
                  </button>
                </div>
              </div>
            </div>

            <div class="mt-6 border-t border-slate-200 pt-4">
              <button
                type="button"
                class="w-full rounded-lg bg-[#086ce5] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#075cc0]"
                @click="applyCurrentProcess"
              >
                Usar este fluxo na empresa ↗
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import {
  ArrowTopRightOnSquareIcon,
  ArrowsUpDownIcon,
  CalendarIcon,
  ChartBarIcon,
  ChatBubbleLeftIcon,
  ChevronUpIcon,
  CircleStackIcon,
  ClockIcon,
  CloudArrowUpIcon,
  FlagIcon,
  ListBulletIcon,
  MagnifyingGlassIcon,
  PaperClipIcon,
  RectangleStackIcon,
  TagIcon,
  ViewColumnsIcon
} from '@heroicons/vue/24/outline'

const emit = defineEmits(['select-process'])

const flowTabs = [
  { key: 'contratos', label: 'Contratos' },
  { key: 'rh', label: 'RH' },
  { key: 'compras', label: 'Compras' },
  { key: 'financeiro', label: 'Financeiro' }
]

const filterOptions = [
  { key: 'all', label: 'Todos' },
  { key: 'urgent', label: 'Prioridade alta' },
  { key: 'due', label: 'Vencendo hoje' },
  { key: 'done', label: 'Concluídos' }
]

const availableLabels = [
  { name: 'Prioridade alta', solidClass: 'bg-red-600 text-white' },
  { name: 'Aguardando retorno', solidClass: 'bg-orange-500 text-white' },
  { name: 'Acompanhar', solidClass: 'bg-[#086ce5] text-white' },
  { name: 'Análise IA', solidClass: 'bg-violet-600 text-white' },
  { name: 'Concluído', solidClass: 'bg-slate-600 text-white' }
]

const initialFlowData = {
  contratos: {
    title: 'Operação de contratos',
    database: 'Database: Contratos & Fornecedores',
    slaBadge: 'SLA 94%',
    processName: 'Gestão de Contratos',
    defaultRule: {
      trigger: 'Cartão Movido para Assinatura',
      condition: 'Cláusulas validadas',
      action: 'Gerar Documento por template + Enviar Email',
      executed: false
    },
    columns: [
      {
        title: 'Entrada',
        cards: [
          {
            id: 'ctr-1',
            cardNumber: '129428',
            tag: 'Prioridade alta',
            tagSolidClass: 'bg-red-600 text-white',
            labels: ['Prioridade alta'],
            sla: '2h',
            slaStatus: 'warn',
            title: 'Contrato fornecedor TI',
            requestType: 'Novo contrato',
            dueDate: '09/12/2026',
            createdShort: '09/12/2026 09:15',
            dueShort: '09/12/2026 18:00',
            createdAt: '09/12/2026 09:15',
            owner: 'Comercial → Jurídico',
            contactName: 'Helena Campos',
            contactEmail: 'juridico@nortecloud.com.br',
            context: 'Solicitação comercial de minuta para fornecimento de nuvem corporativa com cláusulas de disponibilidade e LGPD.',
            databaseRecord: {
              title: 'Norte Cloud Ltda.',
              col1Label: 'Razão social',
              col1Value: 'Norte Cloud Ltda.',
              col2Label: 'CNPJ',
              col2Value: '12.345.678/0001-90'
            },
            databaseFields: [
              { label: 'Contraparte', value: 'Norte Cloud Ltda.' },
              { label: 'Vigência', value: '24 meses • Renovação auto' },
              { label: 'Alçada', value: 'Aprovação Jurídico + Diretoria' }
            ],
            phaseForm: {
              diagnosis: 'Minuta padrão selecionada; falta validar teto de multa por rescisão antecipada.',
              actionTaken: 'Encaminhado comparativo de cláusula para revisão do Jurídico.',
              escalated: 'Não'
            },
            phaseHistory: [
              {
                phaseName: 'Entrada / Recebido',
                timestamp: '09/12/2026 09:15',
                elapsed: '2 horas',
                isInitial: true,
                expanded: true
              }
            ],
            comments: [
              { author: 'Comercial', time: '09:20', text: 'Cliente pediu prioridade para assinatura ainda nesta semana.' }
            ],
            checklist: [
              { id: 'c1', label: 'CNPJ e contrato social anexados', done: true },
              { id: 'c2', label: 'Escopo e SLA de atendimento definidos', done: false },
              { id: 'c3', label: 'Minuta padrão selecionada', done: false }
            ],
            aiAnalysis: 'IA identificou ausência de teto de multa por rescisão antecipada na cláusula 8 e sugeriu limitar a 10% do saldo restante.',
            aiExecuted: false,
            generatedDoc: null,
            docTemplate: 'Minuta_Contrato_TI_v2.pdf',
            timeline: [
              { time: 'Hoje 09:15', event: 'Cartão criado por Comercial via formulário padrão.' },
              { time: 'Hoje 09:16', event: 'Gatilho Cartão Criado vinculou registro na Database Contratos.' }
            ]
          },
          {
            id: 'ctr-2',
            cardNumber: '129415',
            tag: 'Aguardando retorno',
            tagSolidClass: 'bg-orange-500 text-white',
            labels: ['Aguardando retorno'],
            sla: 'Hoje',
            slaStatus: 'warn',
            title: 'Aditivo logístico sul',
            requestType: 'Renovação contratual',
            dueDate: '10/12/2026',
            createdShort: '08/12/2026 16:40',
            dueShort: '10/12/2026 17:00',
            createdAt: '08/12/2026 16:40',
            owner: 'Operações',
            contactName: 'Marcos Oliveira',
            contactEmail: 'operacoes@transsul.com.br',
            context: 'Aditivo anual de reajuste pelo IPCA e ampliação da rota de entregas na região Sul.',
            databaseRecord: {
              title: 'TransSul Cargas S.A.',
              col1Label: 'Razão social',
              col1Value: 'TransSul Cargas S.A.',
              col2Label: 'CNPJ',
              col2Value: '98.765.432/0001-10'
            },
            databaseFields: [
              { label: 'Contraparte', value: 'TransSul Cargas S.A.' },
              { label: 'Vigência', value: 'Vence em 45 dias' },
              { label: 'Índice', value: 'IPCA anual' }
            ],
            phaseForm: {
              diagnosis: 'Proposta de reajuste recebida com índice acima da média acordada.',
              actionTaken: 'Solicitado retorno da transportadora com contraproposta de tabela.',
              escalated: 'Não'
            },
            phaseHistory: [
              {
                phaseName: 'Entrada / Recebido',
                timestamp: '08/12/2026 16:40',
                elapsed: '1 dia',
                isInitial: true,
                expanded: true
              }
            ],
            comments: [],
            checklist: [
              { id: 'c4', label: 'Comparativo de reajuste anexado', done: true },
              { id: 'c5', label: 'Aprovação operacional confirmada', done: false }
            ],
            aiAnalysis: 'IA comparou o reajuste proposto com o histórico do contrato anterior e apontou economia potencial na cláusula de cubagem.',
            aiExecuted: false,
            generatedDoc: null,
            docTemplate: 'Aditivo_Logistico_Sul.pdf',
            timeline: [
              { time: 'Ontem 16:40', event: 'Gatilho Data Atingida abriu renovação automática.' }
            ]
          }
        ]
      },
      {
        title: 'Validação',
        cards: [
          {
            id: 'ctr-3',
            cardNumber: '129392',
            tag: 'Análise IA',
            tagSolidClass: 'bg-violet-600 text-white',
            labels: ['Análise IA'],
            sla: '1d',
            slaStatus: 'warn',
            title: 'Resumo de cláusulas LGPD',
            requestType: 'Revisão jurídica',
            dueDate: '11/12/2026',
            createdShort: '07/12/2026 14:20',
            dueShort: '11/12/2026 18:00',
            createdAt: '07/12/2026 14:20',
            owner: 'Jurídico',
            contactName: 'Ana Paula Costa',
            contactEmail: 'dpo@datasync.com.br',
            context: 'Revisão de anexo de proteção de dados (DPA) e cláusulas de suboperadores antes da assinatura.',
            databaseRecord: {
              title: 'DataSync Serviços',
              col1Label: 'Razão social',
              col1Value: 'DataSync Tecnologia Ltda.',
              col2Label: 'CNPJ',
              col2Value: '45.112.890/0001-22'
            },
            databaseFields: [
              { label: 'Contraparte', value: 'DataSync Serviços' },
              { label: 'Risco LGPD', value: 'Médio — exige DPA' },
              { label: 'Responsável', value: 'Ana Paula (Jurídico)' }
            ],
            phaseForm: {
              diagnosis: 'Cláusula de suboperadores alinhada; pendente definir prazo de retenção de logs.',
              actionTaken: 'Incluída recomendação de 12 meses de retenção no anexo de segurança.',
              escalated: 'Não'
            },
            phaseHistory: [
              {
                phaseName: 'Entrada / Recebido',
                timestamp: '07/12/2026 14:20',
                elapsed: '2 dias',
                isInitial: true,
                expanded: true
              }
            ],
            comments: [
              { author: 'Ana Paula', time: 'Ontem 10:15', text: 'Análise de IA destacou o ponto de retenção com precisão.' }
            ],
            checklist: [
              { id: 'c6', label: 'Parecer de proteção de dados', done: true },
              { id: 'c7', label: 'Validação de foro e garantias', done: true },
              { id: 'c8', label: 'Liberar para aprovação executiva', done: false }
            ],
            aiAnalysis: 'Resumo IA: cláusula de suboperadores alinhada à LGPD; pendente apenas inclusão do prazo de retenção de logs de 12 meses.',
            aiExecuted: true,
            generatedDoc: null,
            docTemplate: 'Anexo_DPA_DataSync.pdf',
            timeline: [
              { time: 'Ontem 14:20', event: 'Movido para Validação.' },
              { time: 'Hoje 10:05', event: 'Ação Análise de IA resumiu cláusulas críticas.' }
            ]
          }
        ]
      },
      {
        title: 'Aprovação',
        cards: [
          {
            id: 'ctr-4',
            cardNumber: '129377',
            tag: 'Prioridade alta',
            tagSolidClass: 'bg-red-600 text-white',
            labels: ['Prioridade alta', 'Aguardando retorno'],
            sla: 'Vence hoje',
            slaStatus: 'danger',
            title: 'Alçada de multa especial',
            requestType: 'Exceção de alçada',
            dueDate: '09/12/2026',
            createdShort: '05/12/2026 08:30',
            dueShort: '09/12/2026 17:30',
            createdAt: '05/12/2026 08:30',
            owner: 'Diretoria',
            contactName: 'Roberto Silveira',
            contactEmail: 'financeiro@metalalfa.com.br',
            context: 'Condição especial de faturamento em 60 dias e redução de multa contratual solicitada pelo cliente.',
            databaseRecord: {
              title: 'Metalúrgica Alfa',
              col1Label: 'Razão social',
              col1Value: 'Metalúrgica Alfa Ind. Ltda.',
              col2Label: 'CNPJ',
              col2Value: '33.221.445/0001-55'
            },
            databaseFields: [
              { label: 'Contraparte', value: 'Metalúrgica Alfa' },
              { label: 'Exceção', value: 'Prazo de pagamento 60 dias' },
              { label: 'Aprovador', value: 'Diretoria Financeira' }
            ],
            phaseForm: {
              diagnosis: 'Condição comercial de 60 dias sai da política padrão de 30 dias.',
              actionTaken: 'Enviado parecer financeiro com impacto em fluxo de caixa para decisão.',
              escalated: 'Sim'
            },
            phaseHistory: [
              {
                phaseName: 'Entrada / Recebido',
                timestamp: '05/12/2026 08:30',
                elapsed: '4 dias',
                isInitial: true,
                expanded: true
              }
            ],
            comments: [],
            checklist: [
              { id: 'c9', label: 'Justificativa comercial registrada', done: true },
              { id: 'c10', label: 'Parecer financeiro anexado', done: true },
              { id: 'c11', label: 'Aprovação final da Diretoria', done: false }
            ],
            aiAnalysis: 'IA sinalizou que a condição de 60 dias foge do padrão comercial (30 dias) e exige registro de alçada.',
            aiExecuted: false,
            generatedDoc: null,
            docTemplate: 'Termo_Alcada_Especial.pdf',
            timeline: [
              { time: 'Hoje 08:30', event: 'Condicional detectou exceção e atribuiu à Diretoria.' }
            ]
          }
        ]
      },
      {
        title: 'Concluído',
        cards: [
          {
            id: 'ctr-5',
            cardNumber: '129310',
            tag: 'Concluído',
            tagSolidClass: 'bg-slate-600 text-white',
            labels: ['Concluído'],
            sla: 'No prazo',
            slaStatus: 'done',
            title: 'Renovação de manutenção',
            requestType: 'Renovação assinada',
            dueDate: '08/12/2026',
            createdShort: '01/12/2026 10:00',
            dueShort: '08/12/2026 18:00',
            createdAt: '01/12/2026 10:00',
            owner: 'Database atualizada',
            contactName: 'Juliana Rocha',
            contactEmail: 'contratos@techpredial.com.br',
            context: 'Renovação anual de manutenção preventiva de climatização e energia.',
            databaseRecord: {
              title: 'TechPredial Manutenção',
              col1Label: 'Razão social',
              col1Value: 'TechPredial Serviços Ltda.',
              col2Label: 'CNPJ',
              col2Value: '77.889.100/0001-09'
            },
            databaseFields: [
              { label: 'Contraparte', value: 'TechPredial Manutenção' },
              { label: 'Nova vigência', value: '12 meses a partir deste mês' },
              { label: 'Próximo alerta', value: 'Agendado para 90d antes' }
            ],
            phaseForm: {
              diagnosis: 'Instrumento revisado e validado sem ressalvas.',
              actionTaken: 'Assinaturas coletadas e vigência gravada na Database.',
              escalated: 'Não'
            },
            phaseHistory: [
              {
                phaseName: 'Entrada / Recebido',
                timestamp: '01/12/2026 10:00',
                elapsed: '7 dias',
                isInitial: true,
                expanded: true
              }
            ],
            comments: [],
            checklist: [
              { id: 'c12', label: 'Assinaturas coletadas', done: true },
              { id: 'c13', label: 'Database atualizada automaticamente', done: true }
            ],
            aiAnalysis: 'Contrato renovado dentro do SLA sem pendências de documentação.',
            aiExecuted: true,
            generatedDoc: 'Contrato_Manutencao_Assinado.pdf',
            docTemplate: 'Contrato_Manutencao_Assinado.pdf',
            timeline: [
              { time: 'Ontem 17:10', event: 'Documento final gerado por template e arquivado.' },
              { time: 'Ontem 17:12', event: 'Database Contratos atualizada automaticamente.' }
            ]
          }
        ]
      }
    ]
  },
  rh: {
    title: 'Admissões e rotinas de pessoas',
    database: 'Database: Colaboradores & Cargos',
    slaBadge: 'SLA 97%',
    processName: 'Admissão & Onboarding (RH)',
    defaultRule: {
      trigger: 'Anexo Adicionado',
      condition: 'Checklist obrigatório completo',
      action: 'Mover Cartão para Validação + Enviar Email para TI',
      executed: false
    },
    columns: [
      {
        title: 'Entrada',
        cards: [
          {
            id: 'rh-1',
            cardNumber: '204118',
            tag: 'Acompanhar',
            tagSolidClass: 'bg-[#086ce5] text-white',
            labels: ['Acompanhar'],
            sla: '4h',
            slaStatus: 'warn',
            title: 'Analista Fiscal Pleno',
            requestType: 'Admissão CLT',
            dueDate: '12/12/2026',
            createdShort: '09/12/2026 09:00',
            dueShort: '12/12/2026 18:00',
            createdAt: '09/12/2026 09:00',
            owner: 'Recrutamento → DP',
            contactName: 'Rafael Mendes',
            contactEmail: 'rafael.mendes@exemplo.com.br',
            context: 'Admissão aprovada para equipe de Controladoria & Fiscal com início previsto na próxima semana.',
            databaseRecord: {
              title: 'Rafael Mendes',
              col1Label: 'Cargo',
              col1Value: 'Analista Fiscal Pleno',
              col2Label: 'Centro de custo',
              col2Value: 'Controladoria'
            },
            databaseFields: [
              { label: 'Cargo', value: 'Analista Fiscal Pleno' },
              { label: 'Centro de custo', value: 'Controladoria & Fiscal' },
              { label: 'Início previsto', value: 'Próxima segunda-feira' }
            ],
            phaseForm: {
              diagnosis: 'Proposta aceita recebida; aguardando envio dos documentos pessoais.',
              actionTaken: 'Disparado link de checklist admissional automático para o candidato.',
              escalated: 'Não'
            },
            phaseHistory: [
              {
                phaseName: 'Entrada / Recebido',
                timestamp: '09/12/2026 09:00',
                elapsed: '3 horas',
                isInitial: true,
                expanded: true
              }
            ],
            comments: [],
            checklist: [
              { id: 'r1', label: 'Proposta aceita anexada', done: true },
              { id: 'r2', label: 'Documentos pessoais recebidos', done: false },
              { id: 'r3', label: 'Solicitar exame admissional', done: false }
            ],
            aiAnalysis: 'IA verificou que o cargo exige acesso ao X-ERP Notas e sugeriu incluir o perfil Fiscal no provisionamento da TI.',
            aiExecuted: false,
            generatedDoc: null,
            docTemplate: 'Checklist_Admissao_Fiscal.pdf',
            timeline: [
              { time: 'Hoje 09:00', event: 'Admissão aberta automaticamente após aceite da proposta.' }
            ]
          }
        ]
      },
      {
        title: 'Validação',
        cards: [
          {
            id: 'rh-2',
            cardNumber: '204095',
            tag: 'Aguardando retorno',
            tagSolidClass: 'bg-orange-500 text-white',
            labels: ['Aguardando retorno'],
            sla: '1d',
            slaStatus: 'warn',
            title: 'Exame admissional e ASO',
            requestType: 'Medicina do trabalho',
            dueDate: '10/12/2026',
            createdShort: '08/12/2026 15:00',
            dueShort: '10/12/2026 17:00',
            createdAt: '08/12/2026 15:00',
            owner: 'Departamento Pessoal',
            contactName: 'MedWork Ocupacional',
            contactEmail: 'agenda@medwork.com.br',
            context: 'Acompanhamento de guia admissional e recebimento do ASO digital antes do registro.',
            databaseRecord: {
              title: 'MedWork Curitiba',
              col1Label: 'Clínica',
              col1Value: 'MedWork Ocupacional',
              col2Label: 'Protocolo',
              col2Value: 'ASO-99812'
            },
            databaseFields: [
              { label: 'Colaborador', value: 'Rafael Mendes' },
              { label: 'Clínica', value: 'MedWork Curitiba' },
              { label: 'Status ASO', value: 'Aguardando laudo digital' }
            ],
            phaseForm: {
              diagnosis: 'Exame realizado na clínica; aguardando upload do ASO assinado.',
              actionTaken: 'Lembrete programado para notificar DP assim que o anexo entrar.',
              escalated: 'Não'
            },
            phaseHistory: [
              {
                phaseName: 'Entrada / Recebido',
                timestamp: '08/12/2026 15:00',
                elapsed: '1 dia',
                isInitial: true,
                expanded: true
              }
            ],
            comments: [],
            checklist: [
              { id: 'r4', label: 'Guia encaminhada ao candidato', done: true },
              { id: 'r5', label: 'ASO anexado e validado', done: false }
            ],
            aiAnalysis: 'Checklist dentro do prazo; lembrete automático configurado para 24h antes da data de início.',
            aiExecuted: false,
            generatedDoc: null,
            docTemplate: 'Guia_ASO_Admissional.pdf',
            timeline: [
              { time: 'Ontem 15:00', event: 'Notificação enviada ao candidato com guia do exame.' }
            ]
          },
          {
            id: 'rh-3',
            cardNumber: '204088',
            tag: 'Acompanhar',
            tagSolidClass: 'bg-[#086ce5] text-white',
            labels: ['Acompanhar'],
            sla: '2d',
            slaStatus: 'warn',
            title: 'Provisionamento de e-mail e ERP',
            requestType: 'Acessos e TI',
            dueDate: '11/12/2026',
            createdShort: '08/12/2026 11:10',
            dueShort: '11/12/2026 18:00',
            createdAt: '08/12/2026 11:10',
            owner: 'TI Interna',
            contactName: 'Lucas Ferreira',
            contactEmail: 'ti@rentatec.com.br',
            context: 'Criação de conta corporativa, estação de trabalho e liberação de perfil no X-ERP.',
            databaseRecord: {
              title: 'Ativos de TI',
              col1Label: 'Equipamento',
              col1Value: 'Notebook padrão',
              col2Label: 'Perfil',
              col2Value: 'Comercial + Kanban'
            },
            databaseFields: [
              { label: 'Equipamento', value: 'Notebook padrão corporativo' },
              { label: 'Perfil ERP', value: 'Comercial + Kanban' },
              { label: 'Responsável TI', value: 'Lucas Ferreira' }
            ],
            phaseForm: {
              diagnosis: 'E-mail criado; aguardando vinculação de licença no X-ERP.',
              actionTaken: 'Executada Consulta AJAX para confirmar disponibilidade de licença.',
              escalated: 'Não'
            },
            phaseHistory: [
              {
                phaseName: 'Entrada / Recebido',
                timestamp: '08/12/2026 11:10',
                elapsed: '1 dia',
                isInitial: true,
                expanded: true
              }
            ],
            comments: [],
            checklist: [
              { id: 'r6', label: 'E-mail corporativo criado', done: true },
              { id: 'r7', label: 'Usuário no X-ERP provisionado', done: false }
            ],
            aiAnalysis: 'Consulta AJAX validou que a licença do perfil Comercial está disponível na organização.',
            aiExecuted: true,
            generatedDoc: null,
            docTemplate: 'Termo_Responsabilidade_TI.pdf',
            timeline: [
              { time: 'Hoje 11:10', event: 'Atribuído à TI Interna após aprovação do gestor.' }
            ]
          }
        ]
      },
      {
        title: 'Aprovação',
        cards: [
          {
            id: 'rh-4',
            cardNumber: '204051',
            tag: 'Prioridade alta',
            tagSolidClass: 'bg-red-600 text-white',
            labels: ['Prioridade alta'],
            sla: 'Vence hoje',
            slaStatus: 'danger',
            title: 'Liberação de VT e plano',
            requestType: 'Benefícios',
            dueDate: '09/12/2026',
            createdShort: '06/12/2026 13:45',
            dueShort: '09/12/2026 17:00',
            createdAt: '06/12/2026 13:45',
            owner: 'Gestão de Pessoas',
            contactName: 'Mariana Souza',
            contactEmail: 'beneficios@empresa.com.br',
            context: 'Inclusão de vale-transporte e plano de saúde para ativação na data de admissão.',
            databaseRecord: {
              title: 'Pacote de Benefícios',
              col1Label: 'Benefícios',
              col1Value: 'VT + Saúde',
              col2Label: 'Vigência',
              col2Value: 'Imediata'
            },
            databaseFields: [
              { label: 'Pacote', value: 'Vale-transporte + Saúde' },
              { label: 'Dependentes', value: 'Sem dependentes' },
              { label: 'Vigência', value: 'Ativação na admissão' }
            ],
            phaseForm: {
              diagnosis: 'Elegibilidade conferida e arquivo enviado à operadora.',
              actionTaken: 'Aguardando confirmação da folha para concluir cadastro.',
              escalated: 'Não'
            },
            phaseHistory: [
              {
                phaseName: 'Entrada / Recebido',
                timestamp: '06/12/2026 13:45',
                elapsed: '3 dias',
                isInitial: true,
                expanded: true
              }
            ],
            comments: [],
            checklist: [
              { id: 'r8', label: 'Elegibilidade conferida', done: true },
              { id: 'r9', label: 'Lote enviado à operadora', done: true },
              { id: 'r10', label: 'Confirmar cadastro em folha', done: false }
            ],
            aiAnalysis: 'Todos os documentos de elegibilidade estão anexados e prontos para formalização.',
            aiExecuted: false,
            generatedDoc: null,
            docTemplate: 'Termo_Adesao_Beneficios.pdf',
            timeline: [
              { time: 'Hoje 13:45', event: 'Movido para Aprovação final de benefícios.' }
            ]
          }
        ]
      },
      {
        title: 'Concluído',
        cards: [
          {
            id: 'rh-5',
            cardNumber: '204002',
            tag: 'Concluído',
            tagSolidClass: 'bg-slate-600 text-white',
            labels: ['Concluído'],
            sla: 'No prazo',
            slaStatus: 'done',
            title: 'Onboarding Supervisor Logística',
            requestType: 'Admissão concluída',
            dueDate: '08/12/2026',
            createdShort: '01/12/2026 09:00',
            dueShort: '08/12/2026 18:00',
            createdAt: '01/12/2026 09:00',
            owner: 'Database atualizada',
            contactName: 'Camila Andrade',
            contactEmail: 'camila.andrade@empresa.com.br',
            context: 'Admissão concluída com documentos, exame ocupacional, acessos e agenda de primeiro dia.',
            databaseRecord: {
              title: 'Camila Andrade',
              col1Label: 'Lotação',
              col1Value: 'CD Curitiba',
              col2Label: 'Status ERP',
              col2Value: 'Ativo'
            },
            databaseFields: [
              { label: 'Colaborador', value: 'Camila Andrade' },
              { label: 'Lotação', value: 'CD Curitiba' },
              { label: 'Cadastro X-ERP', value: 'Ativo' }
            ],
            phaseForm: {
              diagnosis: 'Onboarding finalizado sem pendências.',
              actionTaken: 'Ficha completa gerada e Database atualizada.',
              escalated: 'Não'
            },
            phaseHistory: [
              {
                phaseName: 'Entrada / Recebido',
                timestamp: '01/12/2026 09:00',
                elapsed: '7 dias',
                isInitial: true,
                expanded: true
              }
            ],
            comments: [],
            checklist: [
              { id: 'r11', label: 'Termos assinados e arquivados', done: true },
              { id: 'r12', label: 'Agenda do 1º dia concluída', done: true }
            ],
            aiAnalysis: 'Processo concluído antes do prazo de início sem pendências de RH ou TI.',
            aiExecuted: true,
            generatedDoc: 'Ficha_Admissional_Completa.pdf',
            docTemplate: 'Ficha_Admissional_Completa.pdf',
            timeline: [
              { time: 'Ontem 18:00', event: 'Colaborador marcado como ativo na Database Colaboradores.' }
            ]
          }
        ]
      }
    ]
  },
  compras: {
    title: 'Requisições e alçadas de compra',
    database: 'Database: Fornecedores & OCs',
    slaBadge: 'SLA 92%',
    processName: 'Requisições & Alçadas de Compras',
    defaultRule: {
      trigger: 'Campo Alterado (Valor Total)',
      condition: 'Acima da alçada padrão',
      action: 'Atribuir Diretoria + Consulta AJAX no X-ERP',
      executed: false
    },
    columns: [
      {
        title: 'Entrada',
        cards: [
          {
            id: 'cmp-1',
            cardNumber: '308114',
            tag: 'Prioridade alta',
            tagSolidClass: 'bg-red-600 text-white',
            labels: ['Prioridade alta'],
            sla: 'Hoje',
            slaStatus: 'danger',
            title: 'Reposição de insumo linha B',
            requestType: 'Compra emergencial',
            dueDate: '09/12/2026',
            createdShort: '09/12/2026 08:10',
            dueShort: '09/12/2026 16:00',
            createdAt: '09/12/2026 08:10',
            owner: 'Produção → Compras',
            contactName: 'Fábio Tavares',
            contactEmail: 'pcp@industria.com.br',
            context: 'Reposição de rolamentos industriais para evitar parada programada da linha B.',
            databaseRecord: {
              title: 'PCP / Linha B',
              col1Label: 'Item',
              col1Value: 'Rolamento 6205',
              col2Label: 'Qtd',
              col2Value: '120 unid.'
            },
            databaseFields: [
              { label: 'Solicitante', value: 'PCP / Linha B' },
              { label: 'Item', value: 'Rolamento industrial 6205' },
              { label: 'Quantidade', value: '120 unidades' }
            ],
            phaseForm: {
              diagnosis: 'Especificação validada pelo PCP; estoque mínimo atingido.',
              actionTaken: 'Disparada solicitação de cotação para 3 fornecedores homologados.',
              escalated: 'Não'
            },
            phaseHistory: [
              {
                phaseName: 'Entrada / Recebido',
                timestamp: '09/12/2026 08:10',
                elapsed: '4 horas',
                isInitial: true,
                expanded: true
              }
            ],
            comments: [],
            checklist: [
              { id: 'm1', label: 'Especificação técnica validada', done: true },
              { id: 'm2', label: 'Coletar 3 cotações', done: false }
            ],
            aiAnalysis: 'IA cruzou o histórico da Database de Fornecedores e destacou 2 parceiros homologados com menor prazo de entrega.',
            aiExecuted: false,
            generatedDoc: null,
            docTemplate: 'Mapa_Cotacao_Insumo.pdf',
            timeline: [
              { time: 'Hoje 08:10', event: 'Requisição emergencial aberta pelo PCP.' }
            ]
          }
        ]
      },
      {
        title: 'Validação',
        cards: [
          {
            id: 'cmp-2',
            cardNumber: '308099',
            tag: 'Acompanhar',
            tagSolidClass: 'bg-[#086ce5] text-white',
            labels: ['Acompanhar'],
            sla: '1d',
            slaStatus: 'warn',
            title: 'Comparativo de 3 fornecedores',
            requestType: 'Mapa de cotação',
            dueDate: '10/12/2026',
            createdShort: '08/12/2026 10:40',
            dueShort: '10/12/2026 18:00',
            createdAt: '08/12/2026 10:40',
            owner: 'Comprador',
            contactName: 'Lucas Teixeira',
            contactEmail: 'compras@empresa.com.br',
            context: 'Comparativo técnico e comercial entre 3 fornecedores para reposição de componentes.',
            databaseRecord: {
              title: 'SulPeças Distribuidora',
              col1Label: 'Fornecedor líder',
              col1Value: 'SulPeças Ltda.',
              col2Label: 'Entrega',
              col2Value: '3 dias úteis'
            },
            databaseFields: [
              { label: 'Fornecedor líder', value: 'SulPeças Distribuidora' },
              { label: 'Prazo entrega', value: '3 dias úteis' },
              { label: 'Condição', value: '30/60 dias' }
            ],
            phaseForm: {
              diagnosis: 'Proposta vencedora com frete CIF e menor prazo de entrega.',
              actionTaken: 'Frete e impostos consolidados via ação Calcular Campo.',
              escalated: 'Não'
            },
            phaseHistory: [
              {
                phaseName: 'Entrada / Recebido',
                timestamp: '08/12/2026 10:40',
                elapsed: '1 dia',
                isInitial: true,
                expanded: true
              }
            ],
            comments: [],
            checklist: [
              { id: 'm3', label: 'Propostas anexadas', done: true },
              { id: 'm4', label: 'Frete e impostos calculados', done: true },
              { id: 'm5', label: 'Submeter para alçada', done: false }
            ],
            aiAnalysis: 'Ação Calcular Campo consolidou frete CIF e confirmou economia de 8% frente à média histórica.',
            aiExecuted: true,
            generatedDoc: null,
            docTemplate: 'Comparativo_Fornecedores.pdf',
            timeline: [
              { time: 'Hoje 10:40', event: 'Campo calculado automaticamente com frete e IPI.' }
            ]
          }
        ]
      },
      {
        title: 'Aprovação',
        cards: [
          {
            id: 'cmp-3',
            cardNumber: '308074',
            tag: 'Aguardando retorno',
            tagSolidClass: 'bg-orange-500 text-white',
            labels: ['Aguardando retorno'],
            sla: '8h',
            slaStatus: 'warn',
            title: 'Pedido de compra #4821',
            requestType: 'Aprovação de alçada',
            dueDate: '09/12/2026',
            createdShort: '07/12/2026 14:00',
            dueShort: '09/12/2026 18:00',
            createdAt: '07/12/2026 14:00',
            owner: 'Financeiro → Diretoria',
            contactName: 'Diretoria Industrial',
            contactEmail: 'diretoria@empresa.com.br',
            context: 'Liberação de pedido de compra acima da alçada operacional com saldo orçamentário validado.',
            databaseRecord: {
              title: 'Ordem de Compra #4821',
              col1Label: 'Centro de custo',
              col1Value: 'Manutenção',
              col2Label: 'Orçamento',
              col2Value: 'Aprovado'
            },
            databaseFields: [
              { label: 'Centro de custo', value: 'Manutenção Industrial' },
              { label: 'Orçamento', value: 'Dentro do previsto mensal' },
              { label: 'Alçada', value: 'Diretoria Industrial' }
            ],
            phaseForm: {
              diagnosis: 'Saldo orçamentário confirmado na Database Financeira.',
              actionTaken: 'Enviada notificação por e-mail para aprovação final da Diretoria.',
              escalated: 'Sim'
            },
            phaseHistory: [
              {
                phaseName: 'Entrada / Recebido',
                timestamp: '07/12/2026 14:00',
                elapsed: '2 dias',
                isInitial: true,
                expanded: true
              }
            ],
            comments: [],
            checklist: [
              { id: 'm6', label: 'Saldo orçamentário conferido', done: true },
              { id: 'm7', label: 'Aprovação da Diretoria', done: false }
            ],
            aiAnalysis: 'Centro de custo possui disponibilidade orçamentária; pronto para liberar emissão de OC no ERP.',
            aiExecuted: false,
            generatedDoc: null,
            docTemplate: 'Ordem_Compra_4821.pdf',
            timeline: [
              { time: 'Hoje 14:00', event: 'E-mail automático enviado ao aprovador da alçada.' }
            ]
          }
        ]
      },
      {
        title: 'Concluído',
        cards: [
          {
            id: 'cmp-4',
            cardNumber: '308012',
            tag: 'Concluído',
            tagSolidClass: 'bg-slate-600 text-white',
            labels: ['Concluído'],
            sla: 'No prazo',
            slaStatus: 'done',
            title: 'Equipamento de bancada',
            requestType: 'OC integrada ao ERP',
            dueDate: '08/12/2026',
            createdShort: '03/12/2026 09:20',
            dueShort: '08/12/2026 18:00',
            createdAt: '03/12/2026 09:20',
            owner: 'Sincronizado com ERP',
            contactName: 'Metrologia Brasil',
            contactEmail: 'vendas@metrologia.com.br',
            context: 'Pedido aprovado, integrado ao X-ERP e pronto para recebimento fiscal no X-ERP Notas.',
            databaseRecord: {
              title: 'Metrologia Brasil',
              col1Label: 'OC ERP',
              col1Value: 'OC #4810',
              col2Label: 'Status',
              col2Value: 'Integrada'
            },
            databaseFields: [
              { label: 'Ordem de Compra', value: 'OC #4810 integrada' },
              { label: 'Recebimento', value: 'Aguardando NF-e no X-ERP Notas' },
              { label: 'Fornecedor', value: 'Metrologia Brasil' }
            ],
            phaseForm: {
              diagnosis: 'OC emitida e confirmada pelo fornecedor.',
              actionTaken: 'Consulta AJAX gravou OC #4810 no X-ERP.',
              escalated: 'Não'
            },
            phaseHistory: [
              {
                phaseName: 'Entrada / Recebido',
                timestamp: '03/12/2026 09:20',
                elapsed: '5 dias',
                isInitial: true,
                expanded: true
              }
            ],
            comments: [],
            checklist: [
              { id: 'm8', label: 'OC emitida via Consulta AJAX', done: true },
              { id: 'm9', label: 'Fornecedor notificado por e-mail', done: true }
            ],
            aiAnalysis: 'Pedido integrado ao ERP e pronto para conciliação automática quando a NF-e chegar no X-ERP Notas.',
            aiExecuted: true,
            generatedDoc: 'OC_4810_Aprovada.pdf',
            docTemplate: 'OC_4810_Aprovada.pdf',
            timeline: [
              { time: 'Ontem 16:20', event: 'Consulta AJAX registrou OC #4810 no X-ERP.' }
            ]
          }
        ]
      }
    ]
  },
  financeiro: {
    title: 'Solicitações e prestação de contas',
    database: 'Database: Centros de Custo',
    slaBadge: 'SLA 96%',
    processName: 'Solicitações & Prestação de Contas',
    defaultRule: {
      trigger: 'Cartão Criado',
      condition: 'Centro de custo preenchido',
      action: 'Calcular Campo (Total Líquido) + Notificar Aprovador',
      executed: false
    },
    columns: [
      {
        title: 'Entrada',
        cards: [
          {
            id: 'fin-1',
            cardNumber: '401205',
            tag: 'Acompanhar',
            tagSolidClass: 'bg-[#086ce5] text-white',
            labels: ['Acompanhar'],
            sla: '3h',
            slaStatus: 'warn',
            title: 'Despesas viagem técnica SP',
            requestType: 'Reembolso de viagem',
            dueDate: '10/12/2026',
            createdShort: '09/12/2026 09:30',
            dueShort: '10/12/2026 18:00',
            createdAt: '09/12/2026 09:30',
            owner: 'Operações → Gestor',
            contactName: 'Bruno Almeida',
            contactEmail: 'bruno.almeida@empresa.com.br',
            context: 'Prestação de contas de deslocamento técnico e hospedagem para implantação em cliente.',
            databaseRecord: {
              title: 'CC Implantação & Campo',
              col1Label: 'Centro de custo',
              col1Value: 'Implantação',
              col2Label: 'Comprovantes',
              col2Value: '4 notas'
            },
            databaseFields: [
              { label: 'Centro de custo', value: 'Implantação & Campo' },
              { label: 'Comprovantes', value: '4 notas anexadas' },
              { label: 'Política', value: 'Dentro do limite diário' }
            ],
            phaseForm: {
              diagnosis: 'Todos os 4 comprovantes anexados legivelmente.',
              actionTaken: 'Enviado para validação do gestor imediato.',
              escalated: 'Não'
            },
            phaseHistory: [
              {
                phaseName: 'Entrada / Recebido',
                timestamp: '09/12/2026 09:30',
                elapsed: '2 horas',
                isInitial: true,
                expanded: true
              }
            ],
            comments: [],
            checklist: [
              { id: 'f1', label: 'Comprovantes fiscais legíveis', done: true },
              { id: 'f2', label: 'Aprovação do gestor imediato', done: false }
            ],
            aiAnalysis: 'IA conferiu os 4 anexos e validou que todas as despesas estão dentro da política de viagens.',
            aiExecuted: false,
            generatedDoc: null,
            docTemplate: 'Relatorio_Reembolso_SP.pdf',
            timeline: [
              { time: 'Hoje 09:30', event: 'Prestação de contas enviada pelo colaborador.' }
            ]
          }
        ]
      },
      {
        title: 'Validação',
        cards: [
          {
            id: 'fin-2',
            cardNumber: '401189',
            tag: 'Aguardando retorno',
            tagSolidClass: 'bg-orange-500 text-white',
            labels: ['Aguardando retorno'],
            sla: '1d',
            slaStatus: 'warn',
            title: 'Conferência de recibos e notas',
            requestType: 'Conferência fiscal',
            dueDate: '10/12/2026',
            createdShort: '08/12/2026 11:20',
            dueShort: '10/12/2026 17:00',
            createdAt: '08/12/2026 11:20',
            owner: 'Financeiro',
            contactName: 'Carla Ribeiro',
            contactEmail: 'financeiro@empresa.com.br',
            context: 'Classificação de natureza financeira e conferência de retenções antes do lote de pagamento.',
            databaseRecord: {
              title: 'CC Comercial Sul',
              col1Label: 'Natureza',
              col1Value: 'Desp. comerciais',
              col2Label: 'Conferente',
              col2Value: 'Contas a Pagar'
            },
            databaseFields: [
              { label: 'Centro de custo', value: 'Comercial Sul' },
              { label: 'Classificação', value: 'Despesas comerciais' },
              { label: 'Conferente', value: 'Contas a Pagar' }
            ],
            phaseForm: {
              diagnosis: 'Natureza financeira classificada; conferindo retenção de ISS.',
              actionTaken: 'Validando recibo complementar com o prestador.',
              escalated: 'Não'
            },
            phaseHistory: [
              {
                phaseName: 'Entrada / Recebido',
                timestamp: '08/12/2026 11:20',
                elapsed: '1 dia',
                isInitial: true,
                expanded: true
              }
            ],
            comments: [],
            checklist: [
              { id: 'f3', label: 'Natureza financeira classificada', done: true },
              { id: 'f4', label: 'Validar retenções fiscais', done: false }
            ],
            aiAnalysis: 'Natureza de despesa confirmada; sem divergências entre recibo e valor informado.',
            aiExecuted: false,
            generatedDoc: null,
            docTemplate: 'Conferencia_Despesas.pdf',
            timeline: [
              { time: 'Hoje 11:20', event: 'Gestor aprovou e encaminhou para conferência financeira.' }
            ]
          }
        ]
      },
      {
        title: 'Aprovação',
        cards: [
          {
            id: 'fin-3',
            cardNumber: '401140',
            tag: 'Acompanhar',
            tagSolidClass: 'bg-[#086ce5] text-white',
            labels: ['Acompanhar'],
            sla: '12h',
            slaStatus: 'warn',
            title: 'Lote de reembolso semanal',
            requestType: 'Programação de lote',
            dueDate: '11/12/2026',
            createdShort: '07/12/2026 15:00',
            dueShort: '11/12/2026 16:00',
            createdAt: '07/12/2026 15:00',
            owner: 'Controladoria',
            contactName: 'Controladoria',
            contactEmail: 'controladoria@empresa.com.br',
            context: 'Agrupamento de despesas aprovadas para liquidação no lote semanal de sexta-feira.',
            databaseRecord: {
              title: 'Lote Semanal #49',
              col1Label: 'Forma',
              col1Value: 'Transferência',
              col2Label: 'Fluxo',
              col2Value: 'Conciliado'
            },
            databaseFields: [
              { label: 'Data prevista', value: 'Sexta-feira • Lote semanal' },
              { label: 'Forma', value: 'Transferência programada' },
              { label: 'Aprovador', value: 'Controladoria' }
            ],
            phaseForm: {
              diagnosis: 'Lote conciliado com previsão de caixa semanal.',
              actionTaken: 'Aguardando autorização final para envio bancário.',
              escalated: 'Não'
            },
            phaseHistory: [
              {
                phaseName: 'Entrada / Recebido',
                timestamp: '07/12/2026 15:00',
                elapsed: '2 dias',
                isInitial: true,
                expanded: true
              }
            ],
            comments: [],
            checklist: [
              { id: 'f5', label: 'Lote conferido no caixa', done: true },
              { id: 'f6', label: 'Liberar pagamento no ERP', done: false }
            ],
            aiAnalysis: 'Lote conciliado com previsão de caixa da semana.',
            aiExecuted: true,
            generatedDoc: null,
            docTemplate: 'Bordero_Reembolso_Semanal.pdf',
            timeline: [
              { time: 'Hoje 15:00', event: 'Agrupado no lote semanal pela Controladoria.' }
            ]
          }
        ]
      },
      {
        title: 'Concluído',
        cards: [
          {
            id: 'fin-4',
            cardNumber: '401090',
            tag: 'Concluído',
            tagSolidClass: 'bg-slate-600 text-white',
            labels: ['Concluído'],
            sla: 'No prazo',
            slaStatus: 'done',
            title: 'Adiantamento manutenção',
            requestType: 'Prestação liquidada',
            dueDate: '08/12/2026',
            createdShort: '04/12/2026 10:15',
            dueShort: '08/12/2026 18:00',
            createdAt: '04/12/2026 10:15',
            owner: 'Lançado no Financeiro',
            contactName: 'Manutenção Predial',
            contactEmail: 'manutencao@empresa.com.br',
            context: 'Prestação de contas encerrada com comprovante anexado e centro de custo atualizado.',
            databaseRecord: {
              title: 'CC Manutenção Predial',
              col1Label: 'Título ERP',
              col1Value: 'Liquidado',
              col2Label: 'Recibo',
              col2Value: 'Arquivado'
            },
            databaseFields: [
              { label: 'Centro de custo', value: 'Manutenção Predial' },
              { label: 'Título ERP', value: 'Liquidado e conciliado' },
              { label: 'Comprovante', value: 'Arquivado no cartão' }
            ],
            phaseForm: {
              diagnosis: 'Prestação conferida e quitada sem diferenças.',
              actionTaken: 'Recibo gerado por template e enviado ao solicitante.',
              escalated: 'Não'
            },
            phaseHistory: [
              {
                phaseName: 'Entrada / Recebido',
                timestamp: '04/12/2026 10:15',
                elapsed: '4 dias',
                isInitial: true,
                expanded: true
              }
            ],
            comments: [],
            checklist: [
              { id: 'f7', label: 'Comprovante de pagamento anexado', done: true },
              { id: 'f8', label: 'Solicitante notificado', done: true }
            ],
            aiAnalysis: 'Prestação encerrada com comprovante anexado e centro de custo atualizado.',
            aiExecuted: true,
            generatedDoc: 'Recibo_Prestacao_Contas.pdf',
            docTemplate: 'Recibo_Prestacao_Contas.pdf',
            timeline: [
              { time: 'Ontem 16:50', event: 'E-mail automático enviado ao solicitante com recibo.' }
            ]
          }
        ]
      }
    ]
  }
}

function cloneFlowState(flowKey) {
  const source = initialFlowData[flowKey]
  return {
    title: source.title,
    database: source.database,
    slaBadge: source.slaBadge,
    processName: source.processName,
    defaultRule: { ...source.defaultRule },
    columns: source.columns.map((col) => ({
      title: col.title,
      cards: col.cards.map((card) => ({
        ...card,
        labels: [...card.labels],
        databaseRecord: { ...card.databaseRecord },
        databaseFields: card.databaseFields.map((field) => ({ ...field })),
        phaseForm: { ...card.phaseForm },
        phaseHistory: card.phaseHistory.map((phase) => ({ ...phase })),
        comments: card.comments.map((comment) => ({ ...comment })),
        checklist: card.checklist.map((item) => ({ ...item })),
        timeline: card.timeline.map((entry) => ({ ...entry }))
      }))
    }))
  }
}

const selectedFlow = ref('contratos')
const boardState = reactive({
  contratos: cloneFlowState('contratos'),
  rh: cloneFlowState('rh'),
  compras: cloneFlowState('compras'),
  financeiro: cloneFlowState('financeiro')
})

const viewMode = ref('kanban')
const showDashboardPanel = ref(false)
const searchQuery = ref('')
const activeFilter = ref('all')

const hasModified = ref(false)
const automationCount = ref(0)
const lastRule = ref({ ...initialFlowData.contratos.defaultRule })

const showNewCardForm = ref(false)
const newCardTitle = ref('')
const newCardPriority = ref('Normal')

const draggedCard = ref(null)
const dragOverColIndex = ref(null)
const activeCardRef = ref(null)
const activeModalTab = ref('history')
const showLabelPicker = ref(false)
const newCommentText = ref('')
const modalToast = ref('')
const isSimulating = ref(false)
const simulatingCardId = ref(null)
const simulatingStepLabel = ref('')
let simulationTimers = []

function clearSimulationTimers() {
  simulationTimers.forEach((timerId) => clearTimeout(timerId))
  simulationTimers = []
  isSimulating.value = false
  simulatingCardId.value = null
  simulatingStepLabel.value = ''
  dragOverColIndex.value = null
}

const activeBoard = computed(() => boardState[selectedFlow.value])

function matchesFilters(card, colIndex, totalCols) {
  const q = searchQuery.value.trim().toLowerCase()
  const matchesQuery =
    !q ||
    card.title.toLowerCase().includes(q) ||
    card.requestType.toLowerCase().includes(q) ||
    card.owner.toLowerCase().includes(q) ||
    card.tag.toLowerCase().includes(q)

  if (!matchesQuery) return false

  if (activeFilter.value === 'urgent') {
    return card.tag === 'Prioridade alta' || card.labels.includes('Prioridade alta')
  }
  if (activeFilter.value === 'due') {
    return card.slaStatus === 'danger' || card.dueDate === '09/12/2026'
  }
  if (activeFilter.value === 'done') {
    return colIndex === totalCols - 1
  }
  return true
}

const filteredColumns = computed(() => {
  const cols = activeBoard.value.columns
  return cols.map((col, colIndex) => ({
    title: col.title,
    cards: col.cards.filter((card) => matchesFilters(card, colIndex, cols.length))
  }))
})

const flattenedCards = computed(() => {
  const rows = []
  filteredColumns.value.forEach((col, colIndex) => {
    col.cards.forEach((card) => {
      rows.push({ colIndex, colTitle: col.title, card })
    })
  })
  return rows
})

const totalCount = computed(() => {
  return activeBoard.value.columns.reduce((sum, col) => sum + col.cards.length, 0)
})

const completedCount = computed(() => {
  const lastCol = activeBoard.value.columns[activeBoard.value.columns.length - 1]
  return lastCol ? lastCol.cards.length : 0
})

const urgentCount = computed(() => {
  let count = 0
  activeBoard.value.columns.forEach((col, idx) => {
    if (idx === activeBoard.value.columns.length - 1) return
    col.cards.forEach((card) => {
      if (card.slaStatus === 'danger' || card.labels.includes('Prioridade alta')) {
        count += 1
      }
    })
  })
  return count
})

const activeCard = computed(() => {
  if (!activeCardRef.value) return null
  const col = activeBoard.value.columns[activeCardRef.value.colIndex]
  if (!col) return null
  return col.cards.find((card) => card.id === activeCardRef.value.cardId) || null
})

const activeCardColIndex = computed(() => {
  return activeCardRef.value ? activeCardRef.value.colIndex : 0
})

const activeColumnTitle = computed(() => {
  const col = activeBoard.value.columns[activeCardColIndex.value]
  return col ? col.title : ''
})

const forwardPhases = computed(() => {
  if (!activeCard.value) return []
  return activeBoard.value.columns
    .map((col, index) => ({ title: col.title, index }))
    .filter((item) => item.index > activeCardColIndex.value)
})

const previousPhases = computed(() => {
  if (!activeCard.value) return []
  return activeBoard.value.columns
    .map((col, index) => ({ title: col.title, index }))
    .filter((item) => item.index < activeCardColIndex.value)
})

function triggerAutomation(trigger, condition, action) {
  automationCount.value += 1
  hasModified.value = true
  lastRule.value = { trigger, condition, action, executed: true }
  if (activeCardRef.value) {
    modalToast.value = `${trigger} → ${action}`
  }
}

function switchFlow(key) {
  clearSimulationTimers()
  selectedFlow.value = key
  activeCardRef.value = null
  showNewCardForm.value = false
  showLabelPicker.value = false
  modalToast.value = ''
  searchQuery.value = ''
  activeFilter.value = 'all'
  lastRule.value = { ...boardState[key].defaultRule }
}

function resetFlow() {
  clearSimulationTimers()
  boardState[selectedFlow.value] = cloneFlowState(selectedFlow.value)
  activeCardRef.value = null
  showNewCardForm.value = false
  showLabelPicker.value = false
  modalToast.value = ''
  searchQuery.value = ''
  activeFilter.value = 'all'
  hasModified.value = false
  automationCount.value = 0
  lastRule.value = { ...initialFlowData[selectedFlow.value].defaultRule }
}

function createCard() {
  clearSimulationTimers()
  const title = newCardTitle.value.trim()
  if (!title) return

  const isUrgent = newCardPriority.value === 'Urgente'
  const numberSuffix = String(Math.floor(100 + Math.random() * 899))
  const cardNumber = `129${numberSuffix}`

  const now = new Date()
  const due = new Date(now.getTime() + (isUrgent ? 0 : 2) * 24 * 60 * 60 * 1000)
  const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    return `${day}/${month}/${date.getFullYear()}`
  }
  const formatDateTime = (date) => {
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    return `${formatDate(date)} ${hours}:${minutes}`
  }

  const createdFormatted = formatDateTime(now)
  const dueFormatted = formatDate(due)
  const dueDateTimeFormatted = `${dueFormatted} 18:00`

  const newCard = {
    id: `custom-${Date.now()}`,
    cardNumber,
    tag: isUrgent ? 'Prioridade alta' : 'Acompanhar',
    tagSolidClass: isUrgent ? 'bg-red-600 text-white' : 'bg-[#086ce5] text-white',
    labels: [isUrgent ? 'Prioridade alta' : 'Acompanhar'],
    sla: isUrgent ? 'Hoje' : '2d',
    slaStatus: isUrgent ? 'danger' : 'warn',
    title,
    requestType: 'Nova solicitação',
    dueDate: dueFormatted,
    createdShort: createdFormatted,
    dueShort: dueDateTimeFormatted,
    createdAt: createdFormatted,
    owner: 'Solicitante → Triagem',
    contactName: 'Solicitante interno',
    contactEmail: 'contato@empresa.com.br',
    context: `Demanda criada manualmente no quadro interativo: "${title}".`,
    databaseRecord: {
      title: 'Registro vinculado automaticamente',
      col1Label: 'Origem',
      col1Value: 'Formulário do quadro',
      col2Label: 'Prioridade',
      col2Value: newCardPriority.value
    },
    databaseFields: [
      { label: 'Origem', value: 'Formulário do quadro' },
      { label: 'Prioridade', value: newCardPriority.value },
      { label: 'SLA definido', value: isUrgent ? 'Atendimento hoje' : '48 horas' }
    ],
    phaseForm: {
      diagnosis: 'Demanda recebida na Entrada; aguardando validação inicial.',
      actionTaken: 'Registro aberto com SLA e Database vinculados.',
      escalated: 'Não'
    },
    phaseHistory: [
      {
        phaseName: 'Entrada / Recebido',
        timestamp: 'Agora',
        elapsed: 'Recente',
        isInitial: true,
        expanded: true
      }
    ],
    comments: [],
    checklist: [
      { id: `${Date.now()}-1`, label: 'Validar dados obrigatórios de entrada', done: false },
      { id: `${Date.now()}-2`, label: 'Aprovar próxima etapa', done: false }
    ],
    aiAnalysis: 'IA classificou a demanda, preencheu prioridade sugerida e verificou que não há duplicidade na Database.',
    aiExecuted: false,
    generatedDoc: null,
    docTemplate: 'Resumo_Demanda_Template.pdf',
    timeline: [
      { time: 'Agora', event: 'Cartão criado na coluna Entrada.' },
      { time: 'Agora', event: 'Gatilho Cartão Criado vinculou registro na Database e atribuiu SLA.' }
    ]
  }

  activeBoard.value.columns[0].cards.unshift(newCard)
  newCardTitle.value = ''
  newCardPriority.value = 'Normal'
  showNewCardForm.value = false

  triggerAutomation(
    `Cartão Criado (${title})`,
    `Prioridade ${newCardPriority.value}`,
    'Atribuir SLA + Vincular Database automaticamente'
  )

  openCard(0, newCard.id)
}

function moveCardToColumn(cardId, fromColIndex, toColIndex) {
  if (fromColIndex === toColIndex) return
  const cols = activeBoard.value.columns
  const fromCol = cols[fromColIndex]
  const toCol = cols[toColIndex]
  if (!fromCol || !toCol) return

  const cardIdx = fromCol.cards.findIndex((c) => c.id === cardId)
  if (cardIdx === -1) return

  const [card] = fromCol.cards.splice(cardIdx, 1)

  if (fromColIndex > 0) {
    card.phaseHistory.unshift({
      phaseName: fromCol.title,
      timestamp: 'Registrado nesta sessão',
      elapsed: 'Concluída',
      isInitial: false,
      expanded: false,
      diagnosis: card.phaseForm.diagnosis,
      actionTaken: card.phaseForm.actionTaken,
      escalated: card.phaseForm.escalated
    })
  }

  if (toColIndex === cols.length - 1) {
    card.tag = 'Concluído'
    card.tagSolidClass = 'bg-slate-600 text-white'
    card.sla = 'No prazo'
    card.slaStatus = 'done'
    card.checklist.forEach((item) => {
      item.done = true
    })
  }

  card.timeline.push({
    time: 'Agora',
    event: `Movido de ${fromCol.title} para ${toCol.title}.`
  })

  toCol.cards.unshift(card)

  if (activeCardRef.value?.cardId === cardId) {
    activeCardRef.value = { colIndex: toColIndex, cardId }
  }

  triggerAutomation(
    `Cartão Movido para ${toCol.title}`,
    toColIndex === cols.length - 1 ? 'Etapa final concluída' : 'Checklist validado',
    toColIndex === cols.length - 1
      ? 'Atualizar Database + Enviar Email de conclusão'
      : 'Enviar Email para o próximo responsável'
  )
}

function moveCardFromModal(targetColIndex) {
  if (!activeCard.value) return
  moveCardToColumn(activeCard.value.id, activeCardColIndex.value, targetColIndex)
}

function onDragStart(cardId, fromColIndex) {
  clearSimulationTimers()
  draggedCard.value = { cardId, fromColIndex }
}

function onDragOver(colIndex) {
  dragOverColIndex.value = colIndex
}

function onDragLeave(colIndex) {
  if (dragOverColIndex.value === colIndex) {
    dragOverColIndex.value = null
  }
}

function onDrop(toColIndex) {
  dragOverColIndex.value = null
  if (!draggedCard.value) return
  const { cardId, fromColIndex } = draggedCard.value
  draggedCard.value = null
  moveCardToColumn(cardId, fromColIndex, toColIndex)
}

function onDragEnd() {
  draggedCard.value = null
  dragOverColIndex.value = null
}

function openCard(colIndex, cardId, preserveToast = false) {
  if (!preserveToast) {
    clearSimulationTimers()
    modalToast.value = ''
  }
  activeCardRef.value = { colIndex, cardId }
  activeModalTab.value = 'history'
  showLabelPicker.value = false
}

function runDemoSimulation() {
  if (isSimulating.value) return
  clearSimulationTimers()

  viewMode.value = 'kanban'
  activeFilter.value = 'all'
  searchQuery.value = ''
  activeCardRef.value = null
  showNewCardForm.value = false
  modalToast.value = ''

  let cols = activeBoard.value.columns
  let sourceColIdx = cols.findIndex((col, idx) => idx < cols.length - 1 && col.cards.length > 0)

  if (sourceColIdx === -1) {
    resetFlow()
    cols = activeBoard.value.columns
    sourceColIdx = cols.findIndex((col, idx) => idx < cols.length - 1 && col.cards.length > 0)
  }

  if (sourceColIdx === -1) return

  const targetColIdx = sourceColIdx + 1
  const targetCard = cols[sourceColIdx].cards[0]
  const targetColTitle = cols[targetColIdx].title

  isSimulating.value = true
  simulatingCardId.value = targetCard.id
  simulatingStepLabel.value = `Simulando arraste → ${targetColTitle}`
  dragOverColIndex.value = targetColIdx

  simulationTimers.push(
    setTimeout(() => {
      dragOverColIndex.value = null
      moveCardToColumn(targetCard.id, sourceColIdx, targetColIdx)
      simulatingStepLabel.value = 'Simulando clique no cartão...'
    }, 1100)
  )

  simulationTimers.push(
    setTimeout(() => {
      const ruleSnapshot = `${lastRule.value.trigger} → ${lastRule.value.action}`
      simulatingCardId.value = null
      simulatingStepLabel.value = ''
      isSimulating.value = false
      openCard(targetColIdx, targetCard.id, true)
      modalToast.value = ruleSnapshot
    }, 2200)
  )
}

function closeCard() {
  activeCardRef.value = null
  showLabelPicker.value = false
  modalToast.value = ''
}

function toggleCardLabel(labelOption) {
  const card = activeCard.value
  if (!card) return
  const idx = card.labels.indexOf(labelOption.name)
  if (idx === -1) {
    card.labels.push(labelOption.name)
  } else if (card.labels.length > 1) {
    card.labels.splice(idx, 1)
  }
  card.tag = card.labels[0]
  const found = availableLabels.find((item) => item.name === card.tag)
  if (found) {
    card.tagSolidClass = found.solidClass
  }
  hasModified.value = true
  card.timeline.push({
    time: 'Agora',
    event: `Etiqueta "${labelOption.name}" atualizada no cartão.`
  })
}

function onPhaseFieldChanged(fieldName) {
  const card = activeCard.value
  if (!card) return
  hasModified.value = true
  card.timeline.push({
    time: 'Agora',
    event: `Campo "${fieldName}" salvo na fase ${activeColumnTitle.value}.`
  })
}

function onEscalationChange(option) {
  const card = activeCard.value
  if (!card) return
  hasModified.value = true
  card.timeline.push({
    time: 'Agora',
    event: `Escalonamento marcado como "${option}".`
  })
  if (option === 'Sim') {
    triggerAutomation(
      'Campo Alterado (Escalonamento = Sim)',
      'Solicitada alçada especial',
      'Atribuir Diretoria + Enviar Email de urgência'
    )
  }
}

function toggleChecklistItem(itemId) {
  const card = activeCard.value
  if (!card) return
  const item = card.checklist.find((entry) => entry.id === itemId)
  if (!item) return

  item.done = !item.done
  const doneCount = card.checklist.filter((entry) => entry.done).length

  card.timeline.push({
    time: 'Agora',
    event: `${item.done ? 'Concluiu' : 'Reabriu'} item: "${item.label}".`
  })

  hasModified.value = true

  if (doneCount === card.checklist.length) {
    triggerAutomation(
      'Campo Alterado (Checklist 100%)',
      'Todos os itens obrigatórios marcados',
      'Liberar avanço de etapa + Notificar aprovador'
    )
  }
}

function addComment() {
  const card = activeCard.value
  const text = newCommentText.value.trim()
  if (!card || !text) return

  card.comments.push({
    author: 'Você (Demo)',
    time: 'Agora',
    text
  })
  card.timeline.push({
    time: 'Agora',
    event: `Comentário adicionado: "${text}".`
  })
  newCommentText.value = ''

  triggerAutomation(
    'Comentário Adicionado',
    'Novo comentário publicado',
    'Notificar envolvidos no cartão por e-mail'
  )
}

function applyCurrentProcess() {
  const processName = activeBoard.value.processName
  closeCard()
  emit('select-process', processName)
}

function handleKeydown(event) {
  if (event.key === 'Escape' && activeCardRef.value) {
    closeCard()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  clearSimulationTimers()
  window.removeEventListener('keydown', handleKeydown)
})
</script>
