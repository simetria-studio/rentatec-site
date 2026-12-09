<template>
  <div class="min-h-screen bg-white">
    <NavBar />

    <main>
      <section class="bg-[#f3f7fc] pt-20">
        <div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-24 lg:px-8 lg:py-28">
          <div class="max-w-5xl">
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">X-ERP Notas</p>
            <h1 class="mt-7 max-w-5xl text-5xl font-medium leading-[0.98] tracking-[-0.055em] text-[#101b2d] sm:text-6xl lg:text-[4.65rem]">
              IA para ler, conferir e <span class="text-[#086ce5]">integrar notas fiscais.</span>
            </h1>
            <p class="mt-7 max-w-2xl text-base leading-7 text-slate-600">
              O X-ERP Notas vai além da captura: usa IA/OCR para interpretar PDFs e documentos fiscais, extrair dados relevantes, apontar divergências e preparar NF-e, CT-e e NFS-e para aprovação e integração ao ERP.
            </p>
            <div class="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                class="inline-flex items-center justify-center rounded-lg bg-[#086ce5] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#075cc0]"
              >
                Agendar diagnóstico fiscal ↗
              </a>
              <a
                href="#planos"
                class="inline-flex items-center justify-center px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:text-blue-700"
              >
                Ver planos por volume →
              </a>
            </div>
            <p class="mt-4 text-xs font-semibold text-slate-500">Diagnóstico fiscal sem compromisso • Integração assistida ao seu ERP</p>
          </div>

          <div class="mt-16 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-3">
            <div v-for="signal in signals" :key="signal.label" class="bg-white p-6">
              <span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ signal.label }}</span>
              <p class="mt-3 text-sm leading-6 text-slate-600">{{ signal.text }}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-white py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div class="max-w-2xl">
              <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Telas do produto</p>
              <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
                Visualize a operação fiscal na prática.
              </h2>
            </div>

            <div class="flex flex-wrap gap-2" role="tablist" aria-label="Telas reais do X-ERP Notas">
              <button
                v-for="(screenTab, index) in productScreens"
                :key="screenTab.title"
                type="button"
                role="tab"
                :aria-selected="selectedScreenIndex === index"
                :class="[
                  'rounded-lg px-4 py-2.5 text-sm font-bold transition',
                  selectedScreenIndex === index
                    ? 'bg-[#086ce5] text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-[#101b2d]'
                ]"
                @click="selectedScreenIndex = index"
              >
                {{ screenTab.tabLabel }}
              </button>
            </div>
          </div>

          <div class="mt-10 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
            <div class="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-3 shadow-xl shadow-slate-900/5">
              <img
                :src="activeScreen.image"
                :alt="activeScreen.alt"
                class="w-full rounded-lg border border-slate-200 bg-white object-contain object-top"
              />
            </div>

            <div class="grid gap-4">
              <article
                v-for="highlight in screenHighlights"
                :key="highlight.title"
                class="rounded-xl border border-slate-200 bg-white p-7"
              >
                <span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ highlight.label }}</span>
                <h3 class="mt-4 text-xl font-medium text-[#101b2d]">{{ highlight.title }}</h3>
                <p class="mt-3 text-sm leading-6 text-slate-500">{{ highlight.description }}</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-[#f3f7fc] py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Controle fiscal</p>
              <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
                Menos rotina manual, mais controle sobre o fiscal.
              </h2>
              <p class="mt-5 text-sm leading-6 text-slate-500">
                A operação fiscal ganha previsibilidade quando documentos, validações e integrações deixam de depender de busca manual e conferência em planilhas.
              </p>
            </div>

            <div class="grid gap-4 md:grid-cols-2">
              <article class="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-7">
                <span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">Antes</span>
                <h3 class="mt-4 text-xl font-medium text-[#101b2d]">Rotina fragmentada</h3>
                <ul class="mt-5 space-y-3 text-sm leading-6 text-slate-500">
                  <li v-for="item in beforeItems" :key="item">{{ item }}</li>
                </ul>
              </article>

              <article class="flex h-full flex-col rounded-xl border border-[#086ce5] bg-[#086ce5] p-7 text-white shadow-xl shadow-blue-900/15">
                <span class="text-xs font-black uppercase tracking-[0.16em] text-blue-100">Com X-ERP Notas</span>
                <h3 class="mt-4 text-xl font-medium text-white" style="color: #fff">Fluxo rastreável</h3>
                <ul class="mt-5 space-y-3 text-sm leading-6 text-blue-50">
                  <li v-for="item in afterItems" :key="item">{{ item }}</li>
                </ul>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="recursos" class="bg-white py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl">
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Recursos principais</p>
            <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
              Uma rotina fiscal conectada do documento ao ERP.
            </h2>
          </div>

          <div class="mt-12 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3">
            <article v-for="feature in features" :key="feature.title" class="bg-white p-7">
              <span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ feature.label }}</span>
              <h3 class="mt-5 text-xl font-medium text-[#101b2d]">{{ feature.title }}</h3>
              <p class="mt-3 text-sm leading-6 text-slate-500">{{ feature.description }}</p>
            </article>
          </div>
        </div>
      </section>

      <section class="bg-slate-950 py-24 text-white md:py-28" style="background-color:#07172f;color:#fff">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-12 lg:grid-cols-[0.85fr_1.4fr]">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-blue-300">Fluxo operacional</p>
              <h2 class="mt-7 max-w-md text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-white md:text-5xl" style="color:#fff">
                Cada documento segue uma trilha clara de conferência.
              </h2>
              <p class="mt-5 max-w-sm text-sm leading-6 text-slate-300">
                O time fiscal acompanha o status do documento, os pontos de aprovação e as pendências antes da integração definitiva.
              </p>
            </div>

            <div class="grid gap-8 sm:grid-cols-2 lg:pt-8">
              <div v-for="(step, index) in workflow" :key="step.stage" class="border-t border-slate-500 pt-5">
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
              <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Dados fiscais</p>
              <p class="mt-8 max-w-lg text-sm leading-6 text-slate-500">Saiba exatamente quais documentos o sistema lê, quais validações executa automaticamente e o que entrega estruturado para o ERP.</p>
            </div>
            <h2 class="max-w-xl text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
              Quais dados o X-ERP Notas lê, valida e integra.
            </h2>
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

      <section id="planos" class="bg-[#f3f7fc] py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-10 lg:grid-cols-2 lg:items-end">
            <div>
              <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Planos</p>
              <p class="mt-8 max-w-lg text-sm leading-6 text-slate-500">
                Selecione a faixa de volume da sua operação para receber uma proposta ajustada ao seu ambiente e integrações.
              </p>
            </div>
            <h2 class="max-w-xl text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
              Escolha pelo volume de documentos fiscais.
            </h2>
          </div>

          <div class="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <article
              v-for="plan in plans"
              :key="plan.name"
              :class="[
                'flex h-full flex-col rounded-xl border p-7',
                plan.featured
                  ? 'border-[#086ce5] bg-[#086ce5] text-white shadow-xl shadow-blue-900/15'
                  : 'border-slate-200 bg-white text-[#101b2d]'
              ]"
            >
              <span :class="['text-xs font-black uppercase tracking-[0.16em]', plan.featured ? 'text-blue-100' : 'text-[#086ce5]']">
                {{ plan.featured ? 'Mais usado' : 'Faixa de volume' }}
              </span>

              <h3 :class="['mt-5 text-2xl font-medium tracking-tight', plan.featured ? 'text-white' : 'text-[#101b2d]']" :style="plan.featured ? 'color:#fff' : ''">
                {{ plan.name }}
              </h3>
              <p :class="['mt-2 text-sm leading-6', plan.featured ? 'text-blue-50' : 'text-slate-500']">
                {{ plan.subtitle }}
              </p>

              <div :class="['mt-6 border-y py-5', plan.featured ? 'border-blue-400/50' : 'border-slate-200']">
                <p :class="['text-2xl font-medium tracking-tight', plan.featured ? 'text-white' : 'text-[#101b2d]']">
                  Sob consulta
                </p>
                <p :class="['mt-1 text-xs font-bold uppercase tracking-[0.14em]', plan.featured ? 'text-blue-100' : 'text-slate-500']">
                  Proposta conforme escopo
                </p>
              </div>

              <dl class="mt-6 space-y-4">
                <div>
                  <dt :class="['text-xs font-black uppercase tracking-[0.14em]', plan.featured ? 'text-blue-100' : 'text-[#086ce5]']">Volume</dt>
                  <dd :class="['mt-1 text-sm font-semibold leading-6', plan.featured ? 'text-white' : 'text-[#101b2d]']">{{ plan.volume }}</dd>
                </div>
                <div>
                  <dt :class="['text-xs font-black uppercase tracking-[0.14em]', plan.featured ? 'text-blue-100' : 'text-[#086ce5]']">Importações IA</dt>
                  <dd :class="['mt-1 text-sm font-semibold leading-6', plan.featured ? 'text-white' : 'text-[#101b2d]']">{{ plan.ai }}</dd>
                </div>
                <div>
                  <dt :class="['text-xs font-black uppercase tracking-[0.14em]', plan.featured ? 'text-blue-100' : 'text-[#086ce5]']">Filiais</dt>
                  <dd :class="['mt-1 text-sm font-semibold leading-6', plan.featured ? 'text-white' : 'text-[#101b2d]']">{{ plan.branch }}</dd>
                </div>
              </dl>

              <button
                type="button"
                :class="[
                  'mt-8 inline-flex w-full items-center justify-center rounded-lg px-5 py-3.5 text-sm font-bold transition',
                  plan.featured
                    ? 'bg-white text-[#086ce5] hover:bg-blue-50'
                    : 'bg-[#086ce5] text-white hover:bg-[#075cc0]'
                ]"
                @click="selectPlan(plan)"
              >
                {{ plan.cta }}
              </button>
            </article>
          </div>

          <p class="mt-6 text-sm leading-6 text-slate-600">
            Os valores são definidos sob consulta conforme volume mensal, quantidade de filiais, importações com IA e escopo de integração com o ERP.
          </p>
        </div>
      </section>

      <section class="bg-white py-24 md:py-28">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl">
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Ecossistema X-ERP</p>
            <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
              Integra com o X-ERP, com o Kanban ou com o ERP que você já usa.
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
                Dúvidas sobre captura, IA/OCR e integração fiscal.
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

      <section id="contact" class="bg-[#edf4fc] py-24 md:py-28">
        <div class="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:px-8">
          <div>
            <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">Diagnóstico fiscal</p>
            <h2 class="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-[#101b2d] md:text-5xl">
              Vamos entender o volume e os gargalos da sua operação fiscal.
            </h2>
            <p class="mt-5 text-sm leading-6 text-slate-600">
              Conte como sua empresa recebe, confere e integra documentos hoje. A Rentatec avalia o melhor caminho para reduzir trabalho manual e aumentar rastreabilidade.
            </p>
          </div>

          <div class="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
            <div
              v-if="selectedPlan"
              class="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200 bg-[#f3f7fc] px-4 py-3"
            >
              <p class="text-sm font-semibold text-[#101b2d]">
                Plano selecionado: <strong class="font-bold text-[#086ce5]">{{ selectedPlan.name }}</strong> ({{ selectedPlan.volume }})
              </p>
              <button
                type="button"
                class="text-xs font-bold text-slate-600 underline transition hover:text-[#086ce5]"
                @click="selectedPlan = null"
              >
                Limpar
              </button>
            </div>

            <form class="space-y-5" @submit.prevent="submitLeadForm">
              <div class="grid gap-4 md:grid-cols-2">
                <div>
                  <label for="lead-name" class="block text-sm font-bold text-[#101b2d]">Nome completo *</label>
                  <input
                    id="lead-name"
                    ref="leadNameInput"
                    v-model="leadForm.name"
                    type="text"
                    required
                    class="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-[#101b2d] outline-none transition placeholder:text-slate-400 focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label for="lead-email" class="block text-sm font-bold text-[#101b2d]">E-mail *</label>
                  <input
                    id="lead-email"
                    v-model="leadForm.email"
                    type="email"
                    required
                    class="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-[#101b2d] outline-none transition placeholder:text-slate-400 focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>

              <div class="grid gap-4 md:grid-cols-2">
                <div>
                  <label for="lead-phone" class="block text-sm font-bold text-[#101b2d]">Telefone / WhatsApp</label>
                  <input
                    id="lead-phone"
                    v-model="leadForm.phone"
                    type="tel"
                    class="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-[#101b2d] outline-none transition placeholder:text-slate-400 focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
                    placeholder="(00) 00000-0000"
                  />
                </div>
                <div>
                  <label for="lead-company" class="block text-sm font-bold text-[#101b2d]">Empresa</label>
                  <input
                    id="lead-company"
                    v-model="leadForm.company_name"
                    type="text"
                    class="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-[#101b2d] outline-none transition placeholder:text-slate-400 focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
                    placeholder="Nome da empresa"
                  />
                </div>
              </div>

              <div>
                <label for="lead-notes" class="block text-sm font-bold text-[#101b2d]">Mensagem</label>
                <textarea
                  id="lead-notes"
                  v-model="leadForm.notes"
                  rows="5"
                  class="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-[#101b2d] outline-none transition placeholder:text-slate-400 focus:border-[#086ce5] focus:ring-2 focus:ring-blue-100"
                  placeholder="Ex.: recebemos NF-e e NFS-e manualmente, conferimos OC em planilha e queremos integrar ao ERP."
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
                {{ isSubmitting ? 'Enviando...' : 'Solicitar diagnóstico fiscal' }}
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
const leadFormKey = '3a057e1c-0121-4aa4-9dd4-549253e54972'
const leadsApiEndpoint = 'https://suporte.rentatec.com.br/api/leads/capture'

const isSubmitting = ref(false)
const leadMessage = ref('')
const leadMessageType = ref('success')
const selectedPlan = ref(null)
const selectedScreenIndex = ref(0)
const leadNameInput = ref(null)

const leadForm = reactive({
  name: '',
  email: '',
  phone: '',
  company_name: '',
  notes: ''
})

const signals = [
  { label: 'IA/OCR', text: 'Leitura inteligente de PDFs e dados fiscais.' },
  { label: 'SEFAZ e Prefeituras', text: 'Monitoramento automático de NF-e, CT-e e NFS-e.' },
  { label: 'Integração ERP', text: 'Aprovação e envio ao ERP com histórico completo.' }
]

const productScreens = [
  {
    tabLabel: 'Painel fiscal',
    title: 'Painel inicial do X-ERP Notas',
    image: '/assets/images/dashinicial.png',
    alt: 'Painel inicial de indicadores e certificados do X-ERP Notas'
  },
  {
    tabLabel: 'Listagem e validações',
    title: 'Listagem de documentos fiscais',
    image: '/assets/images/listagem.png',
    alt: 'Listagem de documentos fiscais com validações entre áreas no X-ERP Notas'
  }
]

const activeScreen = computed(() => productScreens[selectedScreenIndex.value] || productScreens[0])

const screenHighlights = [
  {
    label: 'Aprovação',
    title: 'Validação entre áreas',
    description: 'Acompanhe compras, fiscal, financeiro e recebimento em um mesmo fluxo de aprovação.'
  },
  {
    label: 'Visibilidade',
    title: 'Indicadores fiscais',
    description: 'Veja volumes, pendências, documentos integrados e divergências sem consolidar planilhas.'
  }
]

const beforeItems = [
  'Busca manual em portais, e-mails e arquivos recebidos de fornecedores.',
  'Redigitação de dados fiscais e risco de divergência entre áreas.',
  'Aprovação fiscal, compras e financeiro sem trilha única de acompanhamento.'
]

const afterItems = [
  'Monitoramento automatizado de NF-e, CT-e e NFS-e.',
  'Conferência de valores, impostos, pedidos e status em uma rotina rastreável.',
  'Integração ao ERP depois da validação, com histórico de quem aprovou cada etapa.'
]

const features = [
  {
    label: 'Monitoramento',
    title: 'SEFAZ e prefeituras',
    description: 'Busca automática de documentos fiscais para reduzir dependência do envio manual por fornecedores.'
  },
  {
    label: 'Leitura inteligente',
    title: 'Captura via IA/OCR',
    description: 'Interpreta PDFs e dados não estruturados de serviços, energia e comunicações para uso no ERP.'
  },
  {
    label: 'Compras',
    title: 'Conciliação com OC',
    description: 'Relaciona documentos fiscais a ordens de compra e ajuda a validar preços, quantidades e impostos.'
  },
  {
    label: 'Compliance',
    title: 'Manifestação do destinatário',
    description: 'Registra ciência e confirmação das operações diretamente pelo fluxo fiscal.'
  },
  {
    label: 'Controle',
    title: 'Auditoria de divergências',
    description: 'Alerta sobre inconsistências antes que o documento avance para financeiro ou integração.'
  },
  {
    label: 'ERP',
    title: 'Integração com rastreabilidade',
    description: 'Mantém histórico de status, aprovações e alterações durante o tratamento do documento.'
  }
]

const workflow = [
  { stage: 'Documento emitido', description: 'NF-e, CT-e ou NFS-e é localizada pelo monitoramento fiscal ou adicionada ao fluxo.' },
  { stage: 'Captura', description: 'Dados relevantes são lidos, organizados e preparados para conferência operacional.' },
  { stage: 'Validação', description: 'Compras, fiscal, financeiro e recebimento verificam valores, impostos, OC e pendências.' },
  { stage: 'Aprovação', description: 'Responsáveis tratam divergências e registram decisões em uma trilha única.' },
  { stage: 'Integração ERP', description: 'Documento validado segue para o ERP com dados consistentes e histórico preservado.' }
]

const dataLayers = [
  {
    step: '01 · Documentos capturados',
    title: 'XMLs e PDFs por IA/OCR',
    description: 'Centraliza NF-e, CT-e, CT-OS, NFS-e, NF3e, NFeCom e interpreta faturas e documentos em PDF sem layout padrão.',
    outputs: 'Captura automática multiempresa'
  },
  {
    step: '02 · Conferências automáticas',
    title: 'OC, CFOP e certificados',
    description: 'Cruza documentos com Ordens de Compra, valida CFOP, impostos, vencimentos e monitora validade de certificados digitais.',
    outputs: 'Aponta divergências antes do pagamento'
  },
  {
    step: '03 · Fluxo de aprovação',
    title: 'Status por área',
    description: 'Cada documento exibe a liberação individual de Compras, Fiscal, Financeiro e Recebimento em uma única listagem.',
    outputs: 'Bloqueio e histórico por setor'
  },
  {
    step: '04 · Integração ERP',
    title: 'Dado validado no ERP',
    description: 'Após conferência e manifestação do destinatário, envia dados estruturados ao ERP preservando XML e trilha de auditoria.',
    outputs: 'Rastreabilidade completa de entrada'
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
    description: 'Gerencie exceções fiscais, alçadas de aprovação de compras e prazos de vencimento com SLA e alertas por responsável.',
    cta: 'Conhecer X-ERP Kanban',
    to: '/xerp-kanban'
  }
]

const faqs = [
  {
    question: 'Como a IA e o OCR funcionam no X-ERP Notas?',
    answer: 'Quando um documento chega apenas em PDF ou sem XML estruturado — como notas de serviço, energia ou comunicações — a camada de IA/OCR extrai emissor, valores, impostos, vencimentos e itens para conferência e integração.'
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

const selectPlan = (plan) => {
  selectedPlan.value = plan
  const contactEl = document.getElementById('contact')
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
  featureList: features.map((feature) => `${feature.title}: ${feature.description}`),
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'X-ERP Notas', path: '/xerp-notas' }
  ],
  faqs
})
</script>
