<template>
  <div class="min-h-screen bg-white text-[#101b2d] antialiased">
    <NavBar />

    <main>
      <!-- 1. HERO: Proposta de valor imediata -->
      <section class="bg-[#f3f7fc] pt-20 border-b border-slate-200/80">
        <div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-24 lg:px-8 lg:py-28">
          <div class="max-w-5xl">
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">
              X-ERP Notas · Portal Fiscal Multiempresa
            </p>
            <h1 class="mt-7 max-w-5xl text-5xl font-medium leading-[0.98] tracking-[-0.055em] text-[#101b2d] sm:text-6xl lg:text-[4.65rem]">
              Automação fiscal da captura<br>
              <span class="text-[#086ce5]">à aprovação no ERP.</span>
            </h1>
            <p class="mt-7 max-w-2xl text-base leading-7 text-slate-600">
              Monitore NF-e, CT-e e NFS-e direto na SEFAZ e prefeituras, extraia dados de PDFs com IA/OCR e aprove cada documento entre Compras, Fiscal, Financeiro e Recebimento antes do lançamento.
            </p>

            <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                @click="scrollToContact"
                class="inline-flex items-center justify-center rounded-lg bg-[#086ce5] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#075cc0]"
              >
                Solicitar proposta sob consulta ↗
              </button>
              <a
                href="#sistema"
                class="inline-flex items-center justify-center px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:text-[#086ce5]"
              >
                Ver o sistema por dentro →
              </a>
            </div>

            <p class="mt-4 text-xs font-semibold text-slate-500">
              Diagnóstico gratuito • Integração nativa com X-ERP ou outros ERPs • Controle matriz e filiais
            </p>
          </div>

          <!-- 3 Pilares rápidos em grade 1px -->
          <div class="mt-16 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-3">
            <div v-for="signal in signals" :key="signal.label" class="bg-white p-6">
              <span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ signal.label }}</span>
              <p class="mt-2.5 text-sm leading-6 text-slate-600">{{ signal.text }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. O SISTEMA POR DENTRO: Capturas reais com seletor limpo -->
      <section id="sistema" class="bg-white py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Visão real do produto</p>
              <h2 class="mt-5 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
                Controle executivo e fila fiscal na mesma tela.
              </h2>
              <p class="mt-5 text-sm leading-6 text-slate-600">
                Sem planilhas paralelas nem caça a XML no e-mail. Alterne abaixo entre as duas visões centrais da operação no X-ERP Notas:
              </p>

              <!-- Seletor vertical de telas reais -->
              <div class="mt-7 space-y-3" role="tablist" aria-label="Telas reais do X-ERP Notas">
                <button
                  v-for="(screen, idx) in productScreens"
                  :key="screen.id"
                  type="button"
                  role="tab"
                  :aria-selected="activeScreenIndex === idx"
                  @click="activeScreenIndex = idx"
                  class="w-full rounded-xl border p-4 text-left transition"
                  :class="
                    activeScreenIndex === idx
                      ? 'border-[#086ce5] bg-[#f3f7fc] shadow-sm'
                      : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50'
                  "
                >
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-black uppercase tracking-[0.14em] text-[#086ce5]">
                      {{ screen.eyebrow }}
                    </span>
                    <span
                      class="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                      :class="activeScreenIndex === idx ? 'bg-[#086ce5] text-white' : 'bg-slate-100 text-slate-600'"
                    >
                      {{ screen.badge }}
                    </span>
                  </div>
                  <p class="mt-1.5 text-base font-bold text-[#101b2d]">{{ screen.title }}</p>
                  <p class="mt-1 text-xs leading-5 text-slate-600">{{ screen.description }}</p>
                </button>
              </div>
            </div>

            <!-- Moldura limpa da captura real -->
            <div class="rounded-2xl border border-slate-200 bg-[#f3f7fc] p-3 sm:p-4 shadow-xl shadow-slate-900/5">
              <div class="mb-3 flex items-center justify-between px-2">
                <div class="flex items-center gap-1.5">
                  <span class="h-2.5 w-2.5 rounded-full bg-slate-300"></span>
                  <span class="h-2.5 w-2.5 rounded-full bg-slate-300"></span>
                  <span class="h-2.5 w-2.5 rounded-full bg-slate-300"></span>
                </div>
                <span class="text-[11px] font-semibold text-slate-500">{{ activeScreen.caption }}</span>
              </div>

              <div class="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <img
                  :src="activeScreen.image"
                  :alt="activeScreen.alt"
                  class="w-full h-auto object-cover object-top"
                />
              </div>

              <div class="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div
                  v-for="point in activeScreen.highlights"
                  :key="point"
                  class="rounded-lg bg-white border border-slate-200/80 px-3 py-2 text-xs font-semibold text-[#101b2d] flex items-center gap-2"
                >
                  <CheckCircleIcon class="h-4 w-4 text-[#086ce5] shrink-0" />
                  <span>{{ point }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. COMO FUNCIONA: Jornada linear em 4 etapas -->
      <section id="como-funciona" class="bg-[#f3f7fc] py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl">
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Fluxo operacional contínuo</p>
            <h2 class="mt-5 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
              Como o documento sai da emissão e chega validado ao ERP.
            </h2>
            <p class="mt-5 text-base leading-7 text-slate-600">
              Um processo único em quatro etapas claras para eliminar redigitação, notas esquecidas e pagamentos sem conferência.
            </p>
          </div>

          <div class="mt-12 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-4">
            <article
              v-for="step in journeySteps"
              :key="step.number"
              class="flex flex-col justify-between bg-white p-7"
            >
              <div>
                <div class="flex items-center justify-between gap-2">
                  <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#edf4fc] text-xs font-black text-[#086ce5]">
                    {{ step.number }}
                  </span>
                  <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {{ step.tag }}
                  </span>
                </div>
                <h3 class="mt-6 text-xl font-medium text-[#101b2d]">{{ step.title }}</h3>
                <p class="mt-3 text-sm leading-6 text-slate-600">{{ step.description }}</p>
              </div>

              <p class="mt-6 border-t border-slate-100 pt-4 text-xs font-bold text-[#086ce5]">
                {{ step.result }}
              </p>
            </article>
          </div>
        </div>
      </section>

      <!-- 4. RECURSOS DA PLATAFORMA: Bento limpo e escaneável -->
      <section id="recursos" class="bg-white py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl">
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Recursos principais</p>
            <h2 class="mt-5 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
              Tudo o que o time fiscal e financeiro precisa em um só lugar.
            </h2>
          </div>

          <!-- 2 destaques visuais + 4 cards objetivos -->
          <div class="mt-12 grid gap-5 lg:grid-cols-2">
            <!-- Destaque 1 -->
            <article class="flex flex-col justify-between rounded-2xl bg-[#086ce5] p-7 text-white shadow-lg shadow-blue-900/10">
              <div>
                <div class="flex items-center justify-between gap-3">
                  <span class="text-xs font-black uppercase tracking-[0.16em] text-blue-100">Captura Multicanal</span>
                  <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white">
                    <BoltIcon class="h-5 w-5" />
                  </span>
                </div>
                <h3 class="mt-5 text-2xl font-medium leading-snug" style="color:#fff">
                  Monitoramento SEFAZ, Prefeituras e Leitura IA/OCR
                </h3>
                <p class="mt-3 text-sm leading-6 text-blue-50">
                  Coleta contínua por certificado digital (NF-e, CT-e, CT-OS, NF3e, NFeCom) combinada à leitura por IA de PDFs de serviço e faturas sem XML estruturado.
                </p>
              </div>
              <div class="mt-6 flex flex-wrap gap-2 border-t border-white/20 pt-4">
                <span class="rounded-md bg-white/15 px-2.5 py-1 text-xs font-semibold text-white">NF-e &amp; CT-e</span>
                <span class="rounded-md bg-white/15 px-2.5 py-1 text-xs font-semibold text-white">NFS-e Prefeituras</span>
                <span class="rounded-md bg-white/15 px-2.5 py-1 text-xs font-semibold text-white">PDF via IA/OCR</span>
                <span class="rounded-md bg-white/15 px-2.5 py-1 text-xs font-semibold text-white">NF3e &amp; NFeCom</span>
              </div>
            </article>

            <!-- Destaque 2 -->
            <article class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#f3f7fc] p-7">
              <div>
                <div class="flex items-center justify-between gap-3">
                  <span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">Governança entre setores</span>
                  <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-200 text-[#086ce5]">
                    <ClipboardDocumentCheckIcon class="h-5 w-5" />
                  </span>
                </div>
                <h3 class="mt-5 text-2xl font-medium leading-snug text-[#101b2d]">
                  Matriz de Aprovação em 4 Áreas
                </h3>
                <p class="mt-3 text-sm leading-6 text-slate-600">
                  Cada documento exibe o status individual de <strong class="text-[#101b2d]">Compras, Fiscal, Financeiro e Recebimento</strong> (OK, Não, NEG ou Bloq), impedindo lançamentos indevidos.
                </p>
              </div>

              <div class="mt-6 grid grid-cols-4 gap-2 rounded-xl border border-slate-200 bg-white p-3">
                <div v-for="dept in ['Compras', 'Fiscal', 'Financeiro', 'Recebimento']" :key="dept" class="text-center">
                  <span class="block text-[11px] font-semibold text-slate-500">{{ dept }}</span>
                  <span class="mt-1 inline-block rounded bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">OK</span>
                </div>
              </div>
            </article>
          </div>

          <div class="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <article
              v-for="feature in coreFeatures"
              :key="feature.title"
              class="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-sm"
            >
              <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf4fc] text-[#086ce5]">
                <component :is="feature.icon" class="h-5 w-5" />
              </span>
              <h3 class="mt-5 text-lg font-medium leading-snug text-[#101b2d]">{{ feature.title }}</h3>
              <p class="mt-2.5 text-sm leading-6 text-slate-600">{{ feature.description }}</p>
            </article>
          </div>
        </div>
      </section>

      <!-- 5. COMPARATIVO DIRETO (Fundo escuro de alto contraste) -->
      <section
        id="comparativo"
        class="py-24 md:py-28"
        style="background-color:#07172f;color:#fff"
      >
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div class="max-w-2xl">
              <p class="text-xs font-black uppercase tracking-[0.2em] text-blue-300">Por que evoluir a operação</p>
              <h2 class="mt-5 text-4xl font-medium leading-[1.05] tracking-[-0.045em]" style="color:#fff">
                Rotina manual vs. X-ERP Notas.
              </h2>
            </div>
            <p class="max-w-md text-sm leading-6 text-slate-300">
              Veja na prática o que muda quando a empresa substitui e-mails, pastas soltas de XML e conferência visual por um portal fiscal auditável.
            </p>
          </div>

          <div class="overflow-x-auto rounded-2xl border border-white/15 bg-white/[0.04]">
            <table class="min-w-full divide-y divide-white/10 text-left">
              <thead>
                <tr class="text-xs font-black uppercase tracking-wider text-blue-200 bg-white/[0.04]">
                  <th class="px-6 py-4">Etapa da rotina</th>
                  <th class="px-6 py-4">Com e-mail, planilhas e busca manual</th>
                  <th class="px-6 py-4 bg-[#086ce5] text-white">Com X-ERP Notas</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-white/10 text-sm">
                <tr v-for="row in comparisonRows" :key="row.topic">
                  <td class="px-6 py-4 font-semibold text-white whitespace-nowrap">{{ row.topic }}</td>
                  <td class="px-6 py-4 text-slate-300">
                    <span class="inline-flex items-start gap-2.5">
                      <span class="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold shrink-0">✕</span>
                      <span>{{ row.before }}</span>
                    </span>
                  </td>
                  <td class="px-6 py-4 bg-[#086ce5]/15 text-white font-medium">
                    <span class="inline-flex items-start gap-2.5">
                      <span class="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300 text-xs font-bold shrink-0">✓</span>
                      <span>{{ row.after }}</span>
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- 6. PLANOS SOB CONSULTA -->
      <section id="planos" class="bg-[#f3f7fc] py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl">
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Planos sob consulta</p>
            <h2 class="mt-5 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
              Dimensionado para o seu volume de documentos e filiais.
            </h2>
            <p class="mt-5 text-base leading-7 text-slate-600">
              Escolha a faixa mais próxima da sua operação para solicitar uma proposta personalizada.
            </p>
          </div>

          <div class="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <div
              v-for="plan in plans"
              :key="plan.name"
              class="flex flex-col justify-between rounded-2xl p-6 transition"
              :class="
                plan.featured
                  ? 'border-2 border-[#086ce5] bg-white shadow-lg shadow-blue-900/5'
                  : 'border border-slate-200 bg-white hover:border-blue-300'
              "
            >
              <div>
                <div class="flex items-center justify-between gap-2">
                  <h3 class="text-xl font-medium text-[#101b2d]">{{ plan.name }}</h3>
                  <span
                    v-if="plan.featured"
                    class="rounded-full bg-[#086ce5] px-2.5 py-0.5 text-[11px] font-bold text-white"
                  >
                    Mais escolhido
                  </span>
                </div>
                <p class="mt-1 text-xs font-medium text-slate-500">{{ plan.subtitle }}</p>

                <p class="mt-5 text-lg font-bold text-[#086ce5]">Sob consulta</p>

                <ul class="mt-5 space-y-2.5 border-t border-slate-100 pt-5 text-sm text-slate-700">
                  <li class="flex items-start gap-2">
                    <CheckCircleIcon class="h-4 w-4 text-[#086ce5] mt-0.5 shrink-0" />
                    <span>{{ plan.volume }}</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <CheckCircleIcon class="h-4 w-4 text-[#086ce5] mt-0.5 shrink-0" />
                    <span>{{ plan.ai }}</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <CheckCircleIcon class="h-4 w-4 text-[#086ce5] mt-0.5 shrink-0" />
                    <span>{{ plan.branch }}</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                @click="selectPlan(plan)"
                class="mt-6 w-full rounded-lg px-4 py-2.5 text-sm font-bold transition"
                :class="
                  plan.featured
                    ? 'bg-[#086ce5] text-white hover:bg-[#075cc0]'
                    : 'border border-[#086ce5] text-[#086ce5] hover:bg-[#edf4fc]'
                "
              >
                {{ plan.cta }}
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- 7. FAQ EM ACCORDION + ECOSSISTEMA X-ERP -->
      <section id="faq" class="bg-white py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          <!-- FAQ limpo em 2 colunas com accordion -->
          <div class="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Perguntas frequentes</p>
              <h2 class="mt-5 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
                Dúvidas comuns sobre captura, IA e integração.
              </h2>
            </div>

            <div class="divide-y divide-slate-200 border-y border-slate-200">
              <details
                v-for="(faq, idx) in faqs"
                :key="faq.question"
                :open="idx === 0"
                class="group py-6"
              >
                <summary class="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-bold text-[#101b2d]">
                  <span>{{ faq.question }}</span>
                  <span class="shrink-0 text-lg font-medium text-[#086ce5] transition group-open:rotate-45">+</span>
                </summary>
                <p class="mt-3 text-sm leading-6 text-slate-600">{{ faq.answer }}</p>
              </details>
            </div>
          </div>

          <!-- Conexão com Ecossistema X-ERP -->
          <div class="border-t border-slate-200 pt-16">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Ecossistema Rentatec</p>
                <h3 class="mt-2 text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-[#101b2d]">
                  Expanda a operação com o X-ERP e o X-ERP Kanban.
                </h3>
              </div>
            </div>

            <div class="grid gap-5 md:grid-cols-2">
              <NuxtLink
                v-for="companion in ecosystemCompanions"
                :key="companion.title"
                :to="companion.to"
                class="group flex flex-col rounded-2xl border border-slate-200 bg-[#f3f7fc] p-7 transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-lg"
              >
                <span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ companion.label }}</span>
                <h4 class="mt-4 text-2xl font-medium text-[#101b2d]">{{ companion.title }}</h4>
                <p class="mt-2.5 text-sm leading-6 text-slate-600">{{ companion.description }}</p>
                <span class="mt-auto pt-6 text-xs font-black text-[#086ce5]">{{ companion.cta }} ↗</span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </section>

      <!-- 8. CONTATO E DIAGNÓSTICO EM 2 COLUNAS -->
      <section id="contact" class="bg-[#edf4fc] py-24 md:py-28 border-t border-blue-100">
        <div class="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:px-8">
          <div>
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Diagnóstico gratuito</p>
            <h2 class="mt-5 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
              Vamos avaliar o seu cenário fiscal.
            </h2>
            <p class="mt-5 text-sm leading-6 text-slate-600">
              Informe seu volume aproximado de notas e o ERP utilizado hoje. Nossa equipe apresenta o fluxo do X-ERP Notas aplicado à realidade da sua empresa.
            </p>
            <ul class="mt-8 space-y-3 border-t border-slate-300/70 pt-6 text-sm font-semibold text-[#101b2d]">
              <li>1. Levantamento de volume mensal (NF-e, CT-e, NFS-e) e CNPJs</li>
              <li>2. Validação da matriz de aprovação e integração com seu ERP</li>
              <li>3. Proposta sob consulta dimensionada para sua operação</li>
            </ul>
          </div>

          <div class="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
            <form class="space-y-5" @submit.prevent="submitLeadForm">
              <div
                v-if="selectedPlan"
                class="rounded-xl border border-blue-200 bg-[#edf4fc] px-4 py-3 flex items-center justify-between gap-3 text-sm text-[#101b2d]"
              >
                <span>
                  Plano selecionado: <strong>{{ selectedPlan.name }}</strong> ({{ selectedPlan.volume }})
                </span>
                <button
                  type="button"
                  @click="selectedPlan = null"
                  class="text-xs font-bold text-[#086ce5] hover:text-[#075cc0]"
                >
                  Alterar
                </button>
              </div>

              <div class="grid gap-4 md:grid-cols-2">
                <div>
                  <label for="lead-name" class="block text-sm font-bold text-[#101b2d]">Nome completo *</label>
                  <input
                    id="lead-name"
                    ref="leadNameInput"
                    v-model="leadForm.name"
                    type="text"
                    required
                    placeholder="Seu nome"
                    class="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#101b2d] outline-none transition placeholder:text-slate-400 focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label for="lead-email" class="block text-sm font-bold text-[#101b2d]">E-mail corporativo *</label>
                  <input
                    id="lead-email"
                    v-model="leadForm.email"
                    type="email"
                    required
                    placeholder="nome@empresa.com.br"
                    class="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#101b2d] outline-none transition placeholder:text-slate-400 focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div class="grid gap-4 md:grid-cols-2">
                <div>
                  <label for="lead-phone" class="block text-sm font-bold text-[#101b2d]">Telefone / WhatsApp *</label>
                  <input
                    id="lead-phone"
                    v-model="leadForm.phone"
                    type="tel"
                    required
                    placeholder="(00) 00000-0000"
                    class="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#101b2d] outline-none transition placeholder:text-slate-400 focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label for="lead-company" class="block text-sm font-bold text-[#101b2d]">Empresa *</label>
                  <input
                    id="lead-company"
                    v-model="leadForm.company_name"
                    type="text"
                    required
                    placeholder="Nome da empresa"
                    class="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#101b2d] outline-none transition placeholder:text-slate-400 focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div>
                <label for="lead-notes" class="block text-sm font-bold text-[#101b2d]">
                  Cenário fiscal / ERP atual (opcional)
                </label>
                <textarea
                  id="lead-notes"
                  v-model="leadForm.notes"
                  rows="4"
                  placeholder="Ex.: Volume mensal aproximado de notas, quantidade de filiais e qual ERP utiliza hoje."
                  class="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-[#101b2d] outline-none transition placeholder:text-slate-400 focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
                ></textarea>
              </div>

              <div
                v-if="leadMessage"
                class="rounded-lg border px-4 py-3 text-sm font-semibold"
                :class="leadMessageType === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-rose-200 bg-rose-50 text-rose-800'"
              >
                {{ leadMessage }}
              </div>

              <button
                type="submit"
                :disabled="isSubmitting"
                class="w-full rounded-lg bg-[#086ce5] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#075cc0] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {{ isSubmitting ? 'Enviando solicitação...' : 'Solicitar proposta e demonstração' }}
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
import { computed, nextTick, reactive, ref } from 'vue'
import {
  ArrowsRightLeftIcon,
  BoltIcon,
  CheckCircleIcon,
  ClipboardDocumentCheckIcon,
  DocumentCheckIcon,
  DocumentTextIcon,
  ShieldCheckIcon
} from '@heroicons/vue/24/outline'

const leadFormKey = '3a057e1c-0121-4aa4-9dd4-549253e54972'
const leadsApiEndpoint = 'https://suporte.rentatec.com.br/api/leads/capture'

const activeScreenIndex = ref(0)
const selectedPlan = ref(null)
const leadNameInput = ref(null)
const isSubmitting = ref(false)
const leadMessage = ref('')
const leadMessageType = ref('success')

const leadForm = reactive({
  name: '',
  email: '',
  phone: '',
  company_name: '',
  notes: ''
})

const signals = [
  {
    label: 'SEFAZ e Prefeituras',
    text: 'Captura automática de NF-e, CT-e, CT-OS, NFS-e, NF3e e NFeCom sem cobrar fornecedor.'
  },
  {
    label: 'Leitura via IA/OCR',
    text: 'Extração automática de PDFs e faturas de serviço sem XML padrão.'
  },
  {
    label: 'Aprovação em 4 Áreas',
    text: 'Validação de Compras, Fiscal, Financeiro e Recebimento antes de integrar ao ERP.'
  }
]

const productScreens = [
  {
    id: 'painel',
    eyebrow: '01 · Visão Executiva',
    badge: 'Dashboard Inicial',
    title: 'Certificados digitais e totais por modelo fiscal',
    description: 'Acompanhe em segundos empresas ativas, certificados próximos do vencimento e o volume total de documentos recebidos e integrados.',
    caption: 'X-ERP Notas · Painel de Indicadores e Certificados',
    image: '/assets/images/dashinicial.png',
    alt: 'Painel inicial do X-ERP Notas com monitoramento de certificados digitais e contadores por modelo fiscal',
    highlights: [
      'Radar de certificados (30 dias)',
      'Totais por NF-e, CT-e e NFS-e',
      'Notas integradas no ERP'
    ]
  },
  {
    id: 'listagem',
    eyebrow: '02 · Fila Operacional',
    badge: 'Listagem e Alçadas',
    title: 'Conferência de OC, CFOP e aprovação das 4 áreas',
    description: 'Visualize status SEFAZ por cor, Ordem de Compra vinculada, vencimento e a liberação individual de cada departamento em uma única listagem.',
    caption: 'X-ERP Notas · Listagem Fiscal e Matriz de Aprovações',
    image: '/assets/images/listagem.png',
    alt: 'Listagem operacional do X-ERP Notas com chave de acesso, OC, CFOP e colunas Compras, Fiscal, Financeiro e Recebimento',
    highlights: [
      'Nova Consulta Sefaz sob demanda',
      'Vínculo direto com OC e CFOP',
      'Status Compras, Fiscal, Fin. e Rec.'
    ]
  }
]

const activeScreen = computed(() => productScreens[activeScreenIndex.value] || productScreens[0])

const journeySteps = [
  {
    number: '01',
    tag: 'Entrada',
    title: 'Captura automática',
    description: 'O portal busca XMLs direto na SEFAZ e prefeituras por certificado digital, além de ler PDFs avulsos via IA/OCR.',
    result: 'Fim dos XMLs perdidos no e-mail'
  },
  {
    number: '02',
    tag: 'Compliance',
    title: 'Triagem e manifestação',
    description: 'Registra Ciência da Operação, identifica eventos de cancelamento na SEFAZ e bloqueia documentos inválidos na origem.',
    result: 'Proteção contra notas canceladas'
  },
  {
    number: '03',
    tag: 'Auditoria',
    title: 'Validação nas 4 áreas',
    description: 'Compras confere a OC, Fiscal valida CFOP e tributos, Financeiro revisa vencimentos e Recebimento confirma a entrega.',
    result: 'Divergências barradas antes do caixa'
  },
  {
    number: '04',
    tag: 'ERP',
    title: 'Integração rastreável',
    description: 'Com as aprovações concluídas, o documento é integrado ao X-ERP ou ao ERP da empresa preservando XML, PDF e histórico.',
    result: 'Lançamento limpo e sem redigitação'
  }
]

const coreFeatures = [
  {
    title: 'Conciliação com OC e CFOP',
    description: 'Cruza documentos fiscais com Ordens de Compra para validar quantidades, CFOP e prazos acordados.',
    icon: DocumentCheckIcon
  },
  {
    title: 'Radar de Certificados A1/A3',
    description: 'Painel preventivo que sinaliza certificados que vencem em 30 dias, vencidos ou faltantes em cada CNPJ.',
    icon: ShieldCheckIcon
  },
  {
    title: 'Manifestação do Destinatário',
    description: 'Executa Ciência e Confirmação da Operação junto à SEFAZ com legenda visual clara por status.',
    icon: DocumentTextIcon
  },
  {
    title: 'Integração X-ERP ou Multi-ERP',
    description: 'Conecta-se nativamente ao X-ERP e também integra com outros ERPs conforme a arquitetura da operação.',
    icon: ArrowsRightLeftIcon
  }
]

const comparisonRows = [
  {
    topic: 'Coleta de NF-e, CT-e e NFS-e',
    before: 'Depende do fornecedor enviar XML ou PDF por e-mail',
    after: 'Busca automática contínua na SEFAZ e prefeituras'
  },
  {
    topic: 'Faturas e serviços em PDF',
    before: 'Digitação manual campo a campo no sistema',
    after: 'Extração inteligente por IA/OCR direto para conferência'
  },
  {
    topic: 'Conferência entre setores',
    before: 'Aprovações espalhadas em conversas e planilhas soltas',
    after: 'Matriz única com status de Compras, Fiscal, Financeiro e Recebimento'
  },
  {
    topic: 'Notas canceladas ou sem OC',
    before: 'Risco de descobrir só no fechamento contábil ou após pagar',
    after: 'Bloqueio preventivo na fila e conciliação direta com a OC'
  },
  {
    topic: 'Gestão de certificados digitais',
    before: 'Parada inesperada na coleta por certificado expirado',
    after: 'Monitoramento centralizado de validade por matriz e filiais'
  }
]

const plans = [
  {
    name: 'Básico',
    subtitle: 'Pequenas operações fiscais',
    volume: 'Até 1.000 documentos fiscais/mês',
    ai: '10 importações IA',
    branch: 'Matriz + filiais sob consulta',
    cta: 'Solicitar proposta',
    featured: false
  },
  {
    name: 'Intermediário',
    subtitle: 'Empresas em crescimento',
    volume: '1.001 a 5.000 documentos/mês',
    ai: '25 importações IA',
    branch: 'Múltiplas filiais sob consulta',
    cta: 'Solicitar proposta',
    featured: true
  },
  {
    name: 'Avançado',
    subtitle: 'Operações com alto volume',
    volume: '5.001 a 10.000 documentos/mês',
    ai: '50 importações IA',
    branch: 'Múltiplas filiais sob consulta',
    cta: 'Solicitar proposta',
    featured: false
  },
  {
    name: 'Corporativo',
    subtitle: 'Cenários customizados',
    volume: 'Acima de 10.000 documentos/mês',
    ai: 'Sob medida',
    branch: 'Filiais conforme escopo',
    cta: 'Falar com vendas',
    featured: false
  }
]

const ecosystemCompanions = [
  {
    label: 'Gestão integrada',
    title: 'X-ERP',
    description: 'Conecte os documentos fiscais validados diretamente ao estoque, compras, financeiro, fisco-contábil e DRE do X-ERP — ou integre com outro ERP da sua operação.',
    cta: 'Conhecer X-ERP',
    to: '/x-erp'
  },
  {
    label: 'Processos e SLA',
    title: 'X-ERP Kanban',
    description: 'Gerencie exceções fiscais, alçadas de aprovação de compras e solicitações internas com SLA, campos obrigatórios e alertas por e-mail.',
    cta: 'Conhecer X-ERP Kanban',
    to: '/xerp-kanban'
  }
]

const faqs = [
  {
    question: 'Como a IA e o OCR funcionam no X-ERP Notas?',
    answer: 'Quando um documento chega apenas em PDF ou sem XML estruturado — como notas de serviço, energia ou comunicações — a camada de IA/OCR extrai emissor, impostos, vencimentos e itens para conferência e integração.'
  },
  {
    question: 'Quais tipos de documentos fiscais o X-ERP Notas monitora e importa?',
    answer: 'O sistema monitora e centraliza NF-e, CT-e, CT-OS, NFS-e, NF3e, NFeCom, além de notas de débito/crédito e PDFs importados por IA.'
  },
  {
    question: 'O X-ERP Notas funciona apenas com o X-ERP ou integra com outros ERPs?',
    answer: 'Ele possui integração nativa com o X-ERP e também pode ser integrado a outros ERPs de mercado conforme o escopo e ambiente técnico da empresa.'
  },
  {
    question: 'Como funciona a conciliação com Ordem de Compra (OC) e aprovação entre áreas?',
    answer: 'Cada nota é vinculada à respectiva Ordem de Compra e passa por validação independente de Compras, Fiscal, Financeiro e Recebimento, impedindo que documentos divergentes sejam integrados ou pagos por engano.'
  },
  {
    question: 'Como funciona a contratação dos planos sob consulta?',
    answer: 'Os planos são organizados por faixa mensal de documentos fiscais, quantidade de importações com IA e número de filiais. A proposta é montada sob consulta após o diagnóstico do volume e da integração desejada.'
  }
]

const seoFeatureList = [
  'Monitoramento SEFAZ e Prefeituras: captura automática de NF-e, CT-e, CT-OS, NFS-e, NF3e e NFeCom.',
  'Leitura inteligente via IA/OCR: extração de dados de PDFs e faturas de serviço sem XML padrão.',
  'Matriz de Aprovação em 4 Áreas: liberação individual entre Compras, Fiscal, Financeiro e Recebimento.',
  ...coreFeatures.map((item) => `${item.title}: ${item.description}`)
]

const scrollToContact = () => {
  const contactEl = document.getElementById('contact')
  if (contactEl) {
    contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  nextTick(() => {
    leadNameInput.value?.focus({ preventScroll: true })
  })
}

const selectPlan = (plan) => {
  selectedPlan.value = plan
  scrollToContact()
}

const submitLeadForm = async () => {
  if (isSubmitting.value) return

  isSubmitting.value = true
  leadMessage.value = ''

  try {
    const planPrefix = selectedPlan.value
      ? `[Plano de interesse: ${selectedPlan.value.name} (${selectedPlan.value.volume})]`
      : ''
    const notesToSend = [planPrefix, leadForm.notes.trim()].filter(Boolean).join('\n\n')

    const response = await fetch(leadsApiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        ...leadForm,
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
    selectedPlan.value = null
    leadForm.name = ''
    leadForm.email = ''
    leadForm.phone = ''
    leadForm.company_name = ''
    leadForm.notes = ''
  } catch (error) {
    leadMessageType.value = 'error'
    leadMessage.value = error instanceof Error ? error.message : 'Ocorreu um erro ao enviar.'
  } finally {
    isSubmitting.value = false
  }
}

useProductSeo({
  title: 'X-ERP Notas | Automação, IA/OCR e Auditoria Fiscal | Rentatec',
  description: 'Automatize captura na SEFAZ e prefeituras, leitura de PDFs com IA/OCR, conciliação com OC, manifestação e integração ao ERP com o X-ERP Notas.',
  path: '/xerp-notas',
  productName: 'X-ERP Notas',
  applicationCategory: 'BusinessApplication',
  featureList: seoFeatureList,
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'X-ERP Notas', path: '/xerp-notas' }
  ],
  faqs
})
</script>
