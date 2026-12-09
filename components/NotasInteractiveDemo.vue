<template>
  <section id="preview" class="bg-white py-24 md:py-28">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header editorial -->
      <div class="max-w-3xl mb-12">
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-[#086ce5] mb-3">
          DEMONSTRAÇÃO INTERATIVA · PORTAL FISCAL
        </p>
        <h2 class="text-3xl md:text-5xl font-medium tracking-[-0.02em] leading-[1.08] text-[#101b2d]">
          Experimente o fluxo real do X-ERP Notas antes de agendar uma demo.
        </h2>
        <p class="mt-4 text-lg text-[#4a5568] leading-relaxed">
          Teste a busca de notas na SEFAZ, acompanhe o desbloqueio sequencial das 4 áreas aprovadoras (Compras, Fiscal,
          Financeiro e Recebimento) e navegue entre o painel gerencial e as capturas reais do sistema.
        </p>
      </div>

      <!-- Shell da aplicacao -->
      <div class="rounded-2xl border border-[#e2e8f0] bg-white shadow-xl overflow-hidden">
        <!-- App bar navy -->
        <div
          class="px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
          style="background-color:#07172f;color:#fff"
        >
          <div class="flex flex-wrap items-center gap-3">
            <span class="inline-flex items-center gap-2 rounded-md bg-white/10 px-2.5 py-1 text-xs font-semibold tracking-wide text-white">
              <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
              X-ERP NOTAS · MATRIZ &amp; FILIAIS
            </span>
            <div class="flex flex-wrap items-center gap-4 text-xs text-slate-300">
              <span>
                Total de notas:
                <strong class="text-white font-semibold">{{ notes.length }}</strong>
              </span>
              <span>
                Integradas no ERP:
                <strong class="text-emerald-300 font-semibold">{{ integratedCount }}</strong>
              </span>
              <span>
                Pendências:
                <strong class="text-amber-300 font-semibold">{{ pendingCount }}</strong>
              </span>
            </div>
          </div>

          <!-- View Switcher -->
          <div class="inline-flex rounded-lg bg-white/10 p-1 self-start lg:self-auto" role="tablist" aria-label="Visões do portal">
            <button
              type="button"
              role="tab"
              :aria-selected="activeView === 'listagem'"
              @click="activeView = 'listagem'"
              class="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors"
              :class="activeView === 'listagem' ? 'bg-[#086ce5] text-white shadow-sm' : 'text-slate-300 hover:text-white'"
            >
              <TableCellsIcon class="h-4 w-4" />
              Listagem e Aprovações
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="activeView === 'painel'"
              @click="activeView = 'painel'"
              class="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors"
              :class="activeView === 'painel' ? 'bg-[#086ce5] text-white shadow-sm' : 'text-slate-300 hover:text-white'"
            >
              <ChartBarIcon class="h-4 w-4" />
              Painel Fiscal
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="activeView === 'telas'"
              @click="activeView = 'telas'"
              class="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors"
              :class="activeView === 'telas' ? 'bg-[#086ce5] text-white shadow-sm' : 'text-slate-300 hover:text-white'"
            >
              <PhotoIcon class="h-4 w-4" />
              Telas Reais
            </button>
          </div>
        </div>

        <!-- Toast / status bar -->
        <div
          v-if="toastMessage"
          class="px-4 sm:px-6 py-2.5 bg-[#edf4fc] border-b border-[#dbeafe] flex items-center justify-between gap-3 text-xs sm:text-sm text-[#101b2d]"
        >
          <div class="flex items-center gap-2">
            <CheckCircleIcon class="h-4 w-4 text-[#086ce5] shrink-0" />
            <span>{{ toastMessage }}</span>
          </div>
          <button
            type="button"
            @click="toastMessage = ''"
            class="text-xs font-medium text-[#4a5568] hover:text-[#101b2d]"
          >
            Fechar
          </button>
        </div>

        <!-- TAB 1: LISTAGEM E APROVAÇÕES -->
        <div v-if="activeView === 'listagem'" class="p-4 sm:p-6 space-y-5">
          <!-- Toolbar principal -->
          <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div class="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                @click="triggerSefazQuery"
                :disabled="isSimulating"
                class="inline-flex items-center gap-2 rounded-lg bg-[#086ce5] hover:bg-[#075cc0] disabled:opacity-60 px-4 py-2 text-xs sm:text-sm font-medium text-white transition-colors shadow-sm"
              >
                <ArrowPathIcon class="h-4 w-4" :class="sefazLoading ? 'animate-spin' : ''" />
                Nova Consulta Sefaz
              </button>

              <button
                type="button"
                @click="runGuidedSimulation"
                :disabled="isSimulating"
                class="inline-flex items-center gap-2 rounded-lg border border-[#086ce5]/30 bg-[#f3f7fc] hover:bg-[#edf4fc] disabled:opacity-60 px-4 py-2 text-xs sm:text-sm font-medium text-[#086ce5] transition-colors"
              >
                <span>▶</span>
                {{ isSimulating ? 'Simulando validação...' : 'Simular validação' }}
              </button>

              <button
                type="button"
                @click="resetDemo"
                class="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-white hover:bg-[#f3f7fc] px-3 py-2 text-xs sm:text-sm font-medium text-[#4a5568] transition-colors"
              >
                Resetar
              </button>
            </div>

            <!-- Busca e filtros de modelo -->
            <div class="flex flex-col sm:flex-row sm:items-center gap-3">
              <div class="relative flex-1 sm:w-64">
                <MagnifyingGlassIcon class="h-4 w-4 text-[#4a5568] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  v-model="searchQuery"
                  type="text"
                  placeholder="Buscar chave, número, emitente ou OC..."
                  class="w-full rounded-lg border border-[#e2e8f0] bg-[#f8fafc] pl-9 pr-3 py-2 text-xs sm:text-sm text-[#101b2d] placeholder:text-[#64748b] focus:border-[#086ce5] focus:bg-white focus:outline-none"
                />
              </div>

              <div class="flex flex-wrap items-center gap-1.5">
                <button
                  v-for="modelOption in modelFilters"
                  :key="modelOption"
                  type="button"
                  @click="activeModelFilter = modelOption"
                  class="rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors border"
                  :class="
                    activeModelFilter === modelOption
                      ? 'bg-[#086ce5] text-white border-[#086ce5]'
                      : 'bg-white text-[#4a5568] border-[#e2e8f0] hover:border-[#086ce5]/40'
                  "
                >
                  {{ modelOption }}
                </button>
              </div>
            </div>
          </div>

          <!-- Legenda SEFAZ & Areas -->
          <div class="rounded-xl bg-[#f3f7fc] border border-[#e2e8f0] px-4 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] sm:text-xs text-[#4a5568]">
              <span class="font-semibold text-[#101b2d] uppercase tracking-wider">Legenda SEFAZ:</span>
              <span class="inline-flex items-center gap-1.5">
                <span class="h-2.5 w-2.5 rounded-full bg-rose-500"></span>
                NFe Canceladas
              </span>
              <span class="inline-flex items-center gap-1.5">
                <span class="h-2.5 w-2.5 rounded-full bg-slate-400"></span>
                NFe não Manifestadas
              </span>
              <span class="inline-flex items-center gap-1.5">
                <span class="h-2.5 w-2.5 rounded-full bg-amber-500"></span>
                NFe com Ciência
              </span>
              <span class="inline-flex items-center gap-1.5">
                <span class="h-2.5 w-2.5 rounded-full bg-[#086ce5]"></span>
                Confirmação da Operação
              </span>
              <span class="inline-flex items-center gap-1.5">
                <span class="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                Notas Processadas no ERP
              </span>
            </div>
            <p class="text-[11px] text-[#4a5568]">
              Dica: clique em qualquer selo de área (<strong class="text-[#101b2d]">OK / Não / NEG / Bloq</strong>) para alternar a aprovação ou clique na linha para inspecionar.
            </p>
          </div>

          <!-- Tabela fiel a listagem.png -->
          <div class="overflow-x-auto rounded-xl border border-[#e2e8f0]">
            <table class="min-w-full divide-y divide-[#e2e8f0] text-left">
              <thead class="bg-[#f8fafc]">
                <tr class="text-[11px] font-semibold uppercase tracking-wider text-[#4a5568]">
                  <th class="px-3 py-3 whitespace-nowrap">SEFAZ / ERP</th>
                  <th class="px-3 py-3 whitespace-nowrap">Chave do Documento</th>
                  <th class="px-3 py-3 whitespace-nowrap">Série / Número</th>
                  <th class="px-3 py-3 whitespace-nowrap">Modelo</th>
                  <th class="px-3 py-3 whitespace-nowrap">Emissão</th>
                  <th class="px-3 py-3 whitespace-nowrap">Núm.OC</th>
                  <th class="px-3 py-3 whitespace-nowrap">CFOP</th>
                  <th class="px-3 py-3 whitespace-nowrap">Vencimento</th>
                  <th class="px-3 py-3 whitespace-nowrap">Emitente</th>
                  <th class="px-2.5 py-3 text-center whitespace-nowrap">Compras</th>
                  <th class="px-2.5 py-3 text-center whitespace-nowrap">Fiscal</th>
                  <th class="px-2.5 py-3 text-center whitespace-nowrap">Financeiro</th>
                  <th class="px-2.5 py-3 text-center whitespace-nowrap">Recebimento</th>
                  <th class="px-3 py-3 text-right whitespace-nowrap">Ação</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#e2e8f0] bg-white text-xs">
                <tr
                  v-for="note in filteredNotes"
                  :key="note.id"
                  @click="openNoteModal(note)"
                  class="cursor-pointer transition-colors hover:bg-[#f3f7fc]/80"
                  :class="highlightedNoteId === note.id ? 'bg-[#edf4fc]' : ''"
                >
                  <td class="px-3 py-3 whitespace-nowrap">
                    <span class="inline-flex items-center gap-1.5">
                      <span class="h-2.5 w-2.5 rounded-full shrink-0" :class="sefazDotClass(note)"></span>
                      <span class="font-medium text-[#101b2d]">{{ sefazShortLabel(note) }}</span>
                    </span>
                  </td>
                  <td class="px-3 py-3 font-mono text-[11px] text-[#4a5568] whitespace-nowrap">
                    {{ note.accessKeyShort }}
                  </td>
                  <td class="px-3 py-3 whitespace-nowrap text-[#101b2d] font-medium">
                    {{ note.series }} / {{ note.number }}
                  </td>
                  <td class="px-3 py-3 whitespace-nowrap">
                    <span class="inline-flex items-center rounded-md bg-[#f3f7fc] border border-[#e2e8f0] px-2 py-0.5 text-[11px] font-medium text-[#101b2d]">
                      {{ note.model }}
                    </span>
                  </td>
                  <td class="px-3 py-3 whitespace-nowrap text-[#4a5568]">{{ note.issueDate }}</td>
                  <td class="px-3 py-3 whitespace-nowrap font-medium text-[#101b2d]">{{ note.ocNumber || '—' }}</td>
                  <td class="px-3 py-3 whitespace-nowrap font-mono text-[#4a5568]">{{ note.cfop }}</td>
                  <td class="px-3 py-3 whitespace-nowrap text-[#4a5568]">{{ note.dueDate }}</td>
                  <td class="px-3 py-3 min-w-[180px]">
                    <div class="font-medium text-[#101b2d] truncate max-w-[200px]">{{ note.issuer }}</div>
                    <div class="text-[11px] text-[#64748b] truncate max-w-[200px]">{{ note.issuerCnpj }}</div>
                  </td>
                  <td class="px-2 py-3 text-center whitespace-nowrap" @click.stop>
                    <button
                      type="button"
                      @click="cycleApproval(note, 'compras')"
                      :title="`Alterar status Compras (${note.approvals.compras})`"
                      class="inline-flex items-center justify-center min-w-[44px] rounded px-2 py-1 text-[11px] font-semibold transition-transform active:scale-95"
                      :class="approvalBadgeClass(note.approvals.compras)"
                    >
                      {{ note.approvals.compras }}
                    </button>
                  </td>
                  <td class="px-2 py-3 text-center whitespace-nowrap" @click.stop>
                    <button
                      type="button"
                      @click="cycleApproval(note, 'fiscal')"
                      :title="`Alterar status Fiscal (${note.approvals.fiscal})`"
                      class="inline-flex items-center justify-center min-w-[44px] rounded px-2 py-1 text-[11px] font-semibold transition-transform active:scale-95"
                      :class="approvalBadgeClass(note.approvals.fiscal)"
                    >
                      {{ note.approvals.fiscal }}
                    </button>
                  </td>
                  <td class="px-2 py-3 text-center whitespace-nowrap" @click.stop>
                    <button
                      type="button"
                      @click="cycleApproval(note, 'financeiro')"
                      :title="`Alterar status Financeiro (${note.approvals.financeiro})`"
                      class="inline-flex items-center justify-center min-w-[44px] rounded px-2 py-1 text-[11px] font-semibold transition-transform active:scale-95"
                      :class="approvalBadgeClass(note.approvals.financeiro)"
                    >
                      {{ note.approvals.financeiro }}
                    </button>
                  </td>
                  <td class="px-2 py-3 text-center whitespace-nowrap" @click.stop>
                    <button
                      type="button"
                      @click="cycleApproval(note, 'recebimento')"
                      :title="`Alterar status Recebimento (${note.approvals.recebimento})`"
                      class="inline-flex items-center justify-center min-w-[44px] rounded px-2 py-1 text-[11px] font-semibold transition-transform active:scale-95"
                      :class="approvalBadgeClass(note.approvals.recebimento)"
                    >
                      {{ note.approvals.recebimento }}
                    </button>
                  </td>
                  <td class="px-3 py-3 text-right whitespace-nowrap">
                    <button
                      type="button"
                      @click.stop="openNoteModal(note)"
                      class="text-xs font-medium text-[#086ce5] hover:text-[#075cc0]"
                    >
                      Inspecionar
                    </button>
                  </td>
                </tr>

                <tr v-if="filteredNotes.length === 0">
                  <td colspan="14" class="px-6 py-10 text-center text-sm text-[#4a5568]">
                    Nenhum documento encontrado para o filtro selecionado.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- TAB 2: PAINEL FISCAL (dashinicial.png) -->
        <div v-else-if="activeView === 'painel'" class="p-4 sm:p-6 space-y-6 bg-[#f8fafc]">
          <!-- Certificados digitais & Empresas -->
          <div>
            <div class="flex items-center justify-between mb-3">
              <h3 class="text-sm font-semibold uppercase tracking-wider text-[#101b2d]">
                Monitoramento de Certificados Digitais e Empresas
              </h3>
              <span class="text-xs text-[#4a5568]">Atualizado em tempo real com a fila</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div class="rounded-xl border border-[#e2e8f0] bg-white p-4">
                <p class="text-xs font-medium text-[#4a5568]">Empresas</p>
                <p class="mt-2 text-2xl font-medium text-[#101b2d]">4 CNPJs</p>
                <p class="mt-1 text-xs text-emerald-700 font-medium">Matriz + 3 filiais ativas</p>
              </div>
              <div class="rounded-xl border border-[#e2e8f0] bg-white p-4">
                <p class="text-xs font-medium text-[#4a5568]">Certificados: vencem em 30 dias</p>
                <p class="mt-2 text-2xl font-medium text-amber-600">1</p>
                <p class="mt-1 text-xs text-[#4a5568]">Filial Campinas · renovação agendada</p>
              </div>
              <div class="rounded-xl border border-[#e2e8f0] bg-white p-4">
                <p class="text-xs font-medium text-[#4a5568]">Certificados vencidos</p>
                <p class="mt-2 text-2xl font-medium text-[#101b2d]">0</p>
                <p class="mt-1 text-xs text-emerald-700 font-medium">Nenhuma coleta interrompida</p>
              </div>
              <div class="rounded-xl border border-[#e2e8f0] bg-white p-4">
                <p class="text-xs font-medium text-[#4a5568]">Certificados faltantes</p>
                <p class="mt-2 text-2xl font-medium text-[#101b2d]">0</p>
                <p class="mt-1 text-xs text-emerald-700 font-medium">Cobertura A1/A3 completa</p>
              </div>
            </div>
          </div>

          <!-- Contadores por tipo de documento -->
          <div>
            <div class="flex items-center justify-between mb-3">
              <h3 class="text-sm font-semibold uppercase tracking-wider text-[#101b2d]">
                Totais de Notas por Modelo Fiscal
              </h3>
              <button
                type="button"
                @click="activeView = 'listagem'"
                class="text-xs font-medium text-[#086ce5] hover:text-[#075cc0]"
              >
                Voltar para listagem →
              </button>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              <div
                v-for="counter in fiscalPanelCounters"
                :key="counter.label"
                class="rounded-xl border bg-white p-4 transition-colors"
                :class="counter.highlight ? 'border-[#086ce5]/40 bg-[#edf4fc]/60' : 'border-[#e2e8f0]'"
              >
                <p class="text-xs font-medium text-[#4a5568]">{{ counter.label }}</p>
                <p class="mt-2 text-2xl font-medium text-[#101b2d]">{{ counter.value }}</p>
                <p class="mt-1 text-[11px] text-[#64748b]">{{ counter.note }}</p>
              </div>
            </div>
          </div>

          <!-- Aprovações por area -->
          <div class="rounded-xl border border-[#e2e8f0] bg-white p-5">
            <h3 class="text-sm font-semibold uppercase tracking-wider text-[#101b2d] mb-4">
              Progresso das Aprovações na Sessão Atual
            </h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div v-for="area in areaSummary" :key="area.key" class="rounded-lg border border-[#e2e8f0] p-4 bg-[#f8fafc]">
                <div class="flex items-center justify-between text-xs font-semibold text-[#101b2d]">
                  <span>{{ area.label }}</span>
                  <span class="text-[#086ce5]">{{ area.okCount }}/{{ notes.length }} OK</span>
                </div>
                <div class="mt-2.5 h-2 rounded-full bg-[#e2e8f0] overflow-hidden">
                  <div
                    class="h-full rounded-full bg-[#086ce5] transition-all duration-300"
                    :style="{ width: `${notes.length ? Math.round((area.okCount / notes.length) * 100) : 0}%` }"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB 3: TELAS REAIS -->
        <div v-else class="p-4 sm:p-6 bg-[#f8fafc] space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-medium text-[#101b2d]">Telas reais em produção do X-ERP Notas</h3>
              <p class="text-xs text-[#4a5568]">
                Capturas originais do portal fiscal com painel de certificados, contadores por modelo e listagem das 4 áreas aprovadoras.
              </p>
            </div>
            <button
              type="button"
              @click="activeView = 'listagem'"
              class="self-start sm:self-auto rounded-lg bg-[#086ce5] hover:bg-[#075cc0] px-3.5 py-2 text-xs font-medium text-white transition-colors"
            >
              Testar listagem interativa
            </button>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <figure class="rounded-xl border border-[#e2e8f0] bg-white overflow-hidden shadow-sm">
              <div class="px-4 py-3 border-b border-[#e2e8f0] flex items-center justify-between">
                <span class="text-xs font-semibold text-[#101b2d]">01 · Dashboard Inicial (Certificados &amp; Totais)</span>
                <span class="text-[11px] text-[#086ce5] font-medium">Tela real</span>
              </div>
              <img
                src="/assets/images/dashinicial.png"
                alt="Painel inicial real do X-ERP Notas com certificados digitais e totais de notas por modelo fiscal"
                class="w-full h-auto object-cover"
              />
              <figcaption class="px-4 py-3 text-xs text-[#4a5568] border-t border-[#e2e8f0]">
                Visão executiva de empresas, certificados vencendo em 30 dias/vencidos/faltantes e contadores de NF-e, CT-e, CT-OS, NFS-e, Notas de Débito/Crédito, NF3e e NFeCom.
              </figcaption>
            </figure>

            <figure class="rounded-xl border border-[#e2e8f0] bg-white overflow-hidden shadow-sm">
              <div class="px-4 py-3 border-b border-[#e2e8f0] flex items-center justify-between">
                <span class="text-xs font-semibold text-[#101b2d]">02 · Listagem Fiscal e Matriz das 4 Áreas</span>
                <span class="text-[11px] text-[#086ce5] font-medium">Tela real</span>
              </div>
              <img
                src="/assets/images/listagem.png"
                alt="Listagem real do X-ERP Notas com Chave do Documento, OC, CFOP, Emitente e status de Compras, Fiscal, Financeiro e Recebimento"
                class="w-full h-auto object-cover"
              />
              <figcaption class="px-4 py-3 text-xs text-[#4a5568] border-t border-[#e2e8f0]">
                Grid operacional com Nova Consulta Sefaz, status SEFAZ por cor, vinculação de OC, CFOP, vencimento e aprovações individuais por departamento.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </div>

    <!-- MODAL DE INSPEÇÃO DO DOCUMENTO (2 colunas) -->
    <div
      v-if="selectedNote"
      class="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#07172f]/70 backdrop-blur-sm"
      @click.self="closeModal"
    >
      <div
        class="w-full max-w-4xl rounded-2xl bg-white shadow-2xl border border-[#e2e8f0] overflow-hidden max-h-[90vh] flex flex-col"
        role="dialog"
        aria-modal="true"
        :aria-label="`Detalhes da nota ${selectedNote.number}`"
      >
        <!-- Header modal -->
        <div
          class="px-6 py-4 flex items-center justify-between gap-4 shrink-0"
          style="background-color:#07172f;color:#fff"
        >
          <div>
            <p class="text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-300">
              {{ selectedNote.model }} · Série {{ selectedNote.series }} · Número {{ selectedNote.number }}
            </p>
            <h3 class="text-lg font-medium mt-0.5" style="color:#fff">
              {{ selectedNote.issuer }}
            </h3>
          </div>
          <button
            type="button"
            @click="closeModal"
            class="rounded-lg bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-medium text-white transition-colors"
          >
            Fechar (Esc)
          </button>
        </div>

        <!-- Corpo 2 colunas -->
        <div class="p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
          <!-- Coluna Esquerda: Metadados fiscais e ERP -->
          <div class="lg:col-span-7 space-y-5">
            <div class="rounded-xl bg-[#f3f7fc] border border-[#e2e8f0] p-4 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-xs font-semibold uppercase tracking-wider text-[#4a5568]">Chave do Documento</span>
                <span class="inline-flex items-center gap-1.5 text-xs font-medium text-[#101b2d]">
                  <span class="h-2.5 w-2.5 rounded-full" :class="sefazDotClass(selectedNote)"></span>
                  {{ sefazFullLabel(selectedNote) }}
                </span>
              </div>
              <p class="font-mono text-xs break-all text-[#101b2d] bg-white rounded-lg border border-[#e2e8f0] px-3 py-2">
                {{ selectedNote.accessKeyFull }}
              </p>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div class="rounded-lg border border-[#e2e8f0] p-3">
                <p class="text-[11px] text-[#4a5568]">Emitente CNPJ</p>
                <p class="mt-1 text-xs font-semibold text-[#101b2d]">{{ selectedNote.issuerCnpj }}</p>
              </div>
              <div class="rounded-lg border border-[#e2e8f0] p-3">
                <p class="text-[11px] text-[#4a5568]">Emissão</p>
                <p class="mt-1 text-xs font-semibold text-[#101b2d]">{{ selectedNote.issueDate }}</p>
              </div>
              <div class="rounded-lg border border-[#e2e8f0] p-3">
                <p class="text-[11px] text-[#4a5568]">Vencimento</p>
                <p class="mt-1 text-xs font-semibold text-[#101b2d]">{{ selectedNote.dueDate }}</p>
              </div>
              <div class="rounded-lg border border-[#e2e8f0] p-3">
                <p class="text-[11px] text-[#4a5568]">Núm. OC vinculada</p>
                <p class="mt-1 text-xs font-semibold text-[#086ce5]">{{ selectedNote.ocNumber || 'Sem OC vinculada' }}</p>
              </div>
              <div class="rounded-lg border border-[#e2e8f0] p-3">
                <p class="text-[11px] text-[#4a5568]">CFOP principal</p>
                <p class="mt-1 text-xs font-semibold text-[#101b2d]">{{ selectedNote.cfop }}</p>
              </div>
              <div class="rounded-lg border border-[#e2e8f0] p-3">
                <p class="text-[11px] text-[#4a5568]">Origem de entrada</p>
                <p class="mt-1 text-xs font-semibold text-[#101b2d]">{{ selectedNote.origin }}</p>
              </div>
            </div>

            <div class="rounded-xl border border-[#e2e8f0] p-4 space-y-2">
              <p class="text-xs font-semibold uppercase tracking-wider text-[#101b2d]">
                Trilha de Auditoria e Manifestação
              </p>
              <ul class="space-y-1.5 text-xs text-[#4a5568]">
                <li v-for="log in selectedNote.auditTrail" :key="log" class="flex items-start gap-2">
                  <span class="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#086ce5] shrink-0"></span>
                  <span>{{ log }}</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Coluna Direita: Matriz de aprovacoes interativa -->
          <div class="lg:col-span-5 space-y-4">
            <div class="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4 space-y-3">
              <div class="flex items-center justify-between">
                <p class="text-xs font-semibold uppercase tracking-wider text-[#101b2d]">
                  Matriz de Aprovação (4 Áreas)
                </p>
                <span class="text-[11px] text-[#4a5568]">Clique para alterar</span>
              </div>

              <div
                v-for="area in areaDefinitions"
                :key="area.key"
                class="rounded-lg border border-[#e2e8f0] bg-white p-3 flex items-center justify-between gap-3"
              >
                <div>
                  <p class="text-xs font-semibold text-[#101b2d]">{{ area.label }}</p>
                  <p class="text-[11px] text-[#64748b]">{{ area.rule }}</p>
                </div>
                <button
                  type="button"
                  @click="cycleApproval(selectedNote, area.key)"
                  class="rounded px-3 py-1.5 text-xs font-semibold transition-transform active:scale-95"
                  :class="approvalBadgeClass(selectedNote.approvals[area.key])"
                >
                  {{ selectedNote.approvals[area.key] }}
                </button>
              </div>

              <button
                type="button"
                @click="approveAllAreas(selectedNote)"
                class="w-full rounded-lg bg-[#086ce5] hover:bg-[#075cc0] px-4 py-2.5 text-xs font-medium text-white transition-colors"
              >
                Aprovar todas as áreas e liberar para o ERP
              </button>
            </div>

            <div class="rounded-xl border border-[#dbeafe] bg-[#edf4fc] p-4 space-y-2.5">
              <p class="text-xs font-semibold text-[#101b2d]">
                Quer validar essa matriz com as regras da sua operação?
              </p>
              <p class="text-xs text-[#4a5568]">
                Nossa equipe mostra como o X-ERP Notas replica suas alçadas de Compras, Fiscal, Financeiro e Recebimento.
              </p>
              <button
                type="button"
                @click="requestDemoFromModal"
                class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#086ce5] hover:text-[#075cc0]"
              >
                Solicitar demonstração com meu cenário →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  ArrowPathIcon,
  ChartBarIcon,
  CheckCircleIcon,
  MagnifyingGlassIcon,
  PhotoIcon,
  TableCellsIcon
} from '@heroicons/vue/24/outline'

const emit = defineEmits(['focus-contact'])

const activeView = ref('listagem')
const searchQuery = ref('')
const activeModelFilter = ref('Todos')
const sefazLoading = ref(false)
const isSimulating = ref(false)
const highlightedNoteId = ref(null)
const selectedNote = ref(null)
const toastMessage = ref('')

let activeTimers = []

const clearSimulationTimers = () => {
  activeTimers.forEach((timerId) => clearTimeout(timerId))
  activeTimers = []
}

const handleKeyDown = (event) => {
  if (event.key === 'Escape' && selectedNote.value) {
    closeModal()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
})

onBeforeUnmount(() => {
  clearSimulationTimers()
  window.removeEventListener('keydown', handleKeyDown)
})

const modelFilters = ['Todos', 'NF-e', 'NFS-e', 'CT-e', 'IA/OCR']

const areaDefinitions = [
  { key: 'compras', label: 'Compras', rule: 'Pedido de compra (OC) e itens' },
  { key: 'fiscal', label: 'Fiscal', rule: 'CFOP, NCM e tributação XML' },
  { key: 'financeiro', label: 'Financeiro', rule: 'Vencimento e condição de pagamento' },
  { key: 'recebimento', label: 'Recebimento', rule: 'Conferência física e entrada' }
]

const createInitialNotes = () => [
  {
    id: 1,
    sefazState: 'integrated',
    accessKeyFull: '35261214289710000188550010000482911004982112',
    accessKeyShort: '3526...48291-12',
    series: '001',
    number: '000048291',
    model: 'NF-e',
    issueDate: '08/12/2026',
    ocNumber: 'OC-88412',
    cfop: '5102',
    dueDate: '22/12/2026',
    issuer: 'Distribuidora Paulista de Insumos Ltda.',
    issuerCnpj: '14.289.710/0001-88',
    origin: 'SEFAZ Automática (NSU)',
    approvals: { compras: 'OK', fiscal: 'OK', financeiro: 'OK', recebimento: 'OK' },
    auditTrail: [
      '08/12/2026 08:14 — XML capturado via Manifesto SEFAZ (NSU 0009481).',
      '08/12/2026 08:16 — Ciência da Operação registrada automaticamente.',
      '08/12/2026 09:02 — 4 áreas aprovadas e documento integrado no ERP.'
    ]
  },
  {
    id: 2,
    sefazState: 'science',
    accessKeyFull: '35261209876543000110550020000193041882710045',
    accessKeyShort: '3526...19304-45',
    series: '002',
    number: '000019304',
    model: 'NF-e',
    issueDate: '09/12/2026',
    ocNumber: 'OC-88459',
    cfop: '5405',
    dueDate: '28/12/2026',
    issuer: 'Metalúrgica Horizonte Industrial S.A.',
    issuerCnpj: '09.876.543/0001-10',
    origin: 'SEFAZ Automática (NSU)',
    approvals: { compras: 'OK', fiscal: 'Não', financeiro: 'Não', recebimento: 'Bloq' },
    auditTrail: [
      '09/12/2026 07:45 — XML capturado na consulta SEFAZ em lote.',
      '09/12/2026 07:46 — OC-88459 localizada e vinculada.',
      '09/12/2026 08:10 — Aguardando validação Fiscal (CFOP 5405) para liberar Recebimento.'
    ]
  },
  {
    id: 3,
    sefazState: 'confirmed',
    accessKeyFull: 'NFS-e-SP-2026-0008421-90128374',
    accessKeyShort: 'NFSE-SP...8421',
    series: 'E',
    number: '000008421',
    model: 'NFS-e',
    issueDate: '07/12/2026',
    ocNumber: 'OC-88390',
    cfop: '5933',
    dueDate: '20/12/2026',
    issuer: 'Norte Tecnologia & Infraestrutura Ltda.',
    issuerCnpj: '27.410.520/0001-32',
    origin: 'E-mail + Leitura IA/OCR',
    approvals: { compras: 'OK', fiscal: 'OK', financeiro: 'Não', recebimento: 'OK' },
    auditTrail: [
      '07/12/2026 14:22 — PDF recebido na caixa fiscal dedicada.',
      '07/12/2026 14:23 — Leitura por IA extraiu CNPJ, competência e código de serviço.',
      '07/12/2026 16:05 — Pendente apenas conferência do Financeiro.'
    ]
  },
  {
    id: 4,
    sefazState: 'unmanifested',
    accessKeyFull: '35261251200419000177570010000741201441209831',
    accessKeyShort: '3526...74120-31',
    series: '001',
    number: '000074120',
    model: 'CT-e',
    issueDate: '09/12/2026',
    ocNumber: 'FR-2041',
    cfop: '5353',
    dueDate: '24/12/2026',
    issuer: 'Expresso Sul Logística Rodoviária Ltda.',
    issuerCnpj: '51.200.419/0001-77',
    origin: 'SEFAZ Automática (NSU)',
    approvals: { compras: 'NEG', fiscal: 'Não', financeiro: 'Não', recebimento: 'Bloq' },
    auditTrail: [
      '09/12/2026 09:12 — CT-e capturado automaticamente via certificado A1.',
      '09/12/2026 09:20 — Divergência sinalizada por Compras (NEG) para revisão de frete.'
    ]
  },
  {
    id: 5,
    sefazState: 'science',
    accessKeyFull: 'OCR-IA-2026-009128-SERVICOS',
    accessKeyShort: 'IA-OCR...09128',
    series: 'UN',
    number: '000009128',
    model: 'IA/OCR',
    issueDate: '06/12/2026',
    ocNumber: 'OC-88311',
    cfop: '5933',
    dueDate: '19/12/2026',
    issuer: 'Consultoria Operacional Atlas ME',
    issuerCnpj: '38.114.902/0001-09',
    origin: 'Importação PDF por IA',
    approvals: { compras: 'OK', fiscal: 'Não', financeiro: 'Não', recebimento: 'Não' },
    auditTrail: [
      '06/12/2026 11:05 — PDF importado pela rotina de IA.',
      '06/12/2026 11:06 — Dados estruturados prontos para validação Fiscal e Financeira.'
    ]
  },
  {
    id: 6,
    sefazState: 'canceled',
    accessKeyFull: '35261262100988000154550010000311091220194418',
    accessKeyShort: '3526...31109-18',
    series: '001',
    number: '000031109',
    model: 'NF-e',
    issueDate: '05/12/2026',
    ocNumber: 'OC-88240',
    cfop: '5102',
    dueDate: '18/12/2026',
    issuer: 'Suprimentos Brasil Comércio Ltda.',
    issuerCnpj: '62.100.988/0001-54',
    origin: 'SEFAZ Automática (NSU)',
    approvals: { compras: 'Bloq', fiscal: 'Bloq', financeiro: 'Bloq', recebimento: 'Bloq' },
    auditTrail: [
      '05/12/2026 10:15 — NF-e capturada via SEFAZ.',
      '05/12/2026 15:40 — Evento de Cancelamento detectado na SEFAZ; entrada bloqueada automaticamente.'
    ]
  }
]

const notes = ref(createInitialNotes())

const filteredNotes = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return notes.value.filter((note) => {
    const matchesModel = activeModelFilter.value === 'Todos' || note.model === activeModelFilter.value
    if (!matchesModel) return false
    if (!query) return true
    return (
      note.number.toLowerCase().includes(query) ||
      note.accessKeyFull.toLowerCase().includes(query) ||
      note.issuer.toLowerCase().includes(query) ||
      note.ocNumber.toLowerCase().includes(query) ||
      note.cfop.toLowerCase().includes(query)
    )
  })
})

const integratedCount = computed(
  () =>
    notes.value.filter(
      (n) =>
        n.sefazState !== 'canceled' &&
        n.approvals.compras === 'OK' &&
        n.approvals.fiscal === 'OK' &&
        n.approvals.financeiro === 'OK' &&
        n.approvals.recebimento === 'OK'
    ).length
)

const pendingCount = computed(() => notes.value.length - integratedCount.value)

const areaSummary = computed(() =>
  areaDefinitions.map((area) => ({
    ...area,
    okCount: notes.value.filter((n) => n.approvals[area.key] === 'OK').length
  }))
)

const fiscalPanelCounters = computed(() => {
  const nfeCount = notes.value.filter((n) => n.model === 'NF-e').length + 1412
  const cteCount = notes.value.filter((n) => n.model === 'CT-e').length + 283
  const nfseCount = notes.value.filter((n) => n.model === 'NFS-e' || n.model === 'IA/OCR').length + 318
  const totalNotes = nfeCount + cteCount + nfseCount + 49
  return [
    { label: 'Totais de Notas', value: totalNotes.toLocaleString('pt-BR'), note: 'Consolidado período', highlight: true },
    { label: 'NF-e', value: nfeCount.toLocaleString('pt-BR'), note: 'Mod. 55 SEFAZ', highlight: false },
    { label: 'CT-e', value: cteCount.toLocaleString('pt-BR'), note: 'Mod. 57 Frete', highlight: false },
    { label: 'CT-OS', value: '18', note: 'Mod. 67 Transporte', highlight: false },
    { label: 'NFS-e', value: nfseCount.toLocaleString('pt-BR'), note: 'Prefeituras + IA', highlight: false },
    { label: 'Notas de Débito', value: '12', note: 'Ajustes fiscais', highlight: false },
    { label: 'Notas de Crédito', value: '7', note: 'Devoluções/créditos', highlight: false },
    { label: 'NF3e', value: '8', note: 'Energia elétrica', highlight: false },
    { label: 'NFeCom', value: '4', note: 'Comunicação', highlight: false },
    {
      label: 'Notas Integradas no ERP',
      value: (integratedCount.value + 1960).toLocaleString('pt-BR'),
      note: 'Liberadas após 4 áreas',
      highlight: true
    }
  ]
})

const approvalCycleOrder = ['Não', 'OK', 'NEG', 'Bloq']

const syncIntegrationState = (note) => {
  if (note.sefazState === 'canceled') return
  const allApproved =
    note.approvals.compras === 'OK' &&
    note.approvals.fiscal === 'OK' &&
    note.approvals.financeiro === 'OK' &&
    note.approvals.recebimento === 'OK'
  note.sefazState = allApproved ? 'integrated' : 'confirmed'
}

const cycleApproval = (note, areaKey) => {
  if (note.sefazState === 'canceled') {
    toastMessage.value = `Nota ${note.number} está cancelada na SEFAZ e permanece bloqueada para entrada.`
    return
  }
  const current = note.approvals[areaKey]
  const nextIndex = (approvalCycleOrder.indexOf(current) + 1) % approvalCycleOrder.length
  const nextStatus = approvalCycleOrder[nextIndex]
  note.approvals[areaKey] = nextStatus
  syncIntegrationState(note)
  toastMessage.value = `Nota ${note.number}: área ${areaKey.toUpperCase()} atualizada para "${nextStatus}".`
}

const approveAllAreas = (note) => {
  if (note.sefazState === 'canceled') {
    toastMessage.value = `Documento ${note.number} cancelado na SEFAZ não pode ser liberado.`
    return
  }
  note.approvals = { compras: 'OK', fiscal: 'OK', financeiro: 'OK', recebimento: 'OK' }
  note.sefazState = 'integrated'
  if (!note.auditTrail.some((item) => item.includes('liberado manualmente'))) {
    note.auditTrail.push('Agora — 4 áreas aprovadas e documento liberado para integração no ERP.')
  }
  toastMessage.value = `Documento ${note.number} aprovado nas 4 áreas e pronto para o ERP.`
}

const triggerSefazQuery = () => {
  if (sefazLoading.value) return
  sefazLoading.value = true
  toastMessage.value = 'Consultando distribuição DF-e na SEFAZ por certificado digital...'
  const timerId = setTimeout(() => {
    sefazLoading.value = false
    const alreadyAdded = notes.value.some((n) => n.number === '000091540')
    if (!alreadyAdded) {
      notes.value.unshift({
        id: Date.now(),
        sefazState: 'science',
        accessKeyFull: '35261288123456000120550010000915401552019482',
        accessKeyShort: '3526...91540-82',
        series: '001',
        number: '000091540',
        model: 'NF-e',
        issueDate: '09/12/2026',
        ocNumber: 'OC-88501',
        cfop: '5102',
        dueDate: '29/12/2026',
        issuer: 'Inova Componentes Eletrônicos S.A.',
        issuerCnpj: '88.123.456/0001-20',
        origin: 'Nova Consulta SEFAZ',
        approvals: { compras: 'OK', fiscal: 'Não', financeiro: 'Não', recebimento: 'Bloq' },
        auditTrail: [
          'Agora — Nova Consulta SEFAZ capturou o XML diretamente pelo certificado A1.',
          'Agora — OC-88501 associada automaticamente para conferência Fiscal.'
        ]
      })
      highlightedNoteId.value = notes.value[0].id
      toastMessage.value = 'Nova Consulta Sefaz concluída: NF-e 000091540 capturada e pronta para validação.'
    } else {
      toastMessage.value = 'Consulta SEFAZ concluída: nenhum novo documento pendente no lote.'
    }
  }, 650)
  activeTimers.push(timerId)
}

const runGuidedSimulation = () => {
  if (isSimulating.value) return
  clearSimulationTimers()
  activeView.value = 'listagem'
  activeModelFilter.value = 'Todos'
  searchQuery.value = ''

  const targetNote = notes.value.find((n) => n.id === 2) || notes.value[0]
  if (!targetNote) return

  isSimulating.value = true
  highlightedNoteId.value = targetNote.id
  targetNote.approvals = { compras: 'OK', fiscal: 'Não', financeiro: 'Não', recebimento: 'Bloq' }
  targetNote.sefazState = 'science'
  toastMessage.value = `Simulação iniciada na NF-e ${targetNote.number}: Compras conferiu a OC-${targetNote.ocNumber.replace('OC-', '')}.`

  activeTimers.push(
    setTimeout(() => {
      targetNote.approvals.fiscal = 'OK'
      toastMessage.value = `Etapa 2/4: Área Fiscal validou CFOP ${targetNote.cfop} e XML da NF-e ${targetNote.number}.`
    }, 900)
  )

  activeTimers.push(
    setTimeout(() => {
      targetNote.approvals.financeiro = 'OK'
      toastMessage.value = `Etapa 3/4: Financeiro validou vencimento (${targetNote.dueDate}) e título.`
    }, 1800)
  )

  activeTimers.push(
    setTimeout(() => {
      targetNote.approvals.recebimento = 'OK'
      targetNote.sefazState = 'integrated'
      if (!targetNote.auditTrail.some((t) => t.includes('Simulação concluída'))) {
        targetNote.auditTrail.push('Simulação concluída — 4 áreas OK e documento liberado no ERP.')
      }
      selectedNote.value = targetNote
      toastMessage.value = `Etapa 4/4: Recebimento liberado e NF-e ${targetNote.number} integrada no ERP.`
      isSimulating.value = false
    }, 2700)
  )
}

const resetDemo = () => {
  clearSimulationTimers()
  isSimulating.value = false
  sefazLoading.value = false
  selectedNote.value = null
  highlightedNoteId.value = null
  searchQuery.value = ''
  activeModelFilter.value = 'Todos'
  notes.value = createInitialNotes()
  toastMessage.value = 'Ambiente demonstrativo restaurado para o estado inicial.'
}

const openNoteModal = (note) => {
  selectedNote.value = note
}

const closeModal = () => {
  selectedNote.value = null
}

const requestDemoFromModal = () => {
  closeModal()
  emit('focus-contact')
}

const approvalBadgeClass = (status) => {
  if (status === 'OK') return 'bg-emerald-100 text-emerald-800 border border-emerald-200'
  if (status === 'Não') return 'bg-amber-100 text-amber-800 border border-amber-200'
  if (status === 'NEG') return 'bg-rose-100 text-rose-800 border border-rose-200'
  return 'bg-slate-200 text-slate-700 border border-slate-300'
}

const sefazDotClass = (note) => {
  if (note.sefazState === 'canceled') return 'bg-rose-500'
  if (note.sefazState === 'unmanifested') return 'bg-slate-400'
  if (note.sefazState === 'science') return 'bg-amber-500'
  if (note.sefazState === 'confirmed') return 'bg-[#086ce5]'
  return 'bg-emerald-500'
}

const sefazShortLabel = (note) => {
  if (note.sefazState === 'canceled') return 'Cancelada'
  if (note.sefazState === 'unmanifested') return 'Não Manif.'
  if (note.sefazState === 'science') return 'Ciência'
  if (note.sefazState === 'confirmed') return 'Confirmada'
  return 'No ERP'
}

const sefazFullLabel = (note) => {
  if (note.sefazState === 'canceled') return 'NFe Cancelada na SEFAZ'
  if (note.sefazState === 'unmanifested') return 'NFe não Manifestada'
  if (note.sefazState === 'science') return 'NFe com Ciência da Operação'
  if (note.sefazState === 'confirmed') return 'Confirmação da Operação'
  return 'Nota Processada no ERP'
}
</script>
