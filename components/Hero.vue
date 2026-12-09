<template>
  <section class="bg-[#f3f7fc] pt-20 border-b border-slate-200/80">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8 lg:py-28">
      <div class="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
        <!-- Coluna Esquerda: Posicionamento e CTAs -->
        <div>
          <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">
            Ecossistema X-ERP &amp; Engenharia B2B
          </p>
          <h1 class="mt-6 text-5xl font-medium leading-[0.98] tracking-[-0.055em] text-[#101b2d] sm:text-6xl lg:text-[4.5rem]">
            Sua gestão, <span class="text-[#086ce5]">mais simples.</span><br>
            Sua operação sob controle.
          </h1>
          <p class="mt-6 max-w-xl text-base leading-7 text-slate-600">
            Conecte financeiro, estoque, processos com SLA e automação fiscal com IA em uma base única — ou evolua etapa por etapa começando pelo maior gargalo da sua empresa.
          </p>

          <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <NuxtLink
              to="/contact?interesse=x-erp"
              class="inline-flex items-center justify-center rounded-lg bg-[#086ce5] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#075cc0]"
            >
              Agendar diagnóstico gratuito ↗
            </NuxtLink>
            <a
              href="#produtos"
              class="inline-flex items-center justify-center px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:text-[#086ce5]"
            >
              Explorar produtos →
            </a>
          </div>

          <p class="mt-4 text-xs font-semibold text-slate-500">
            Implantação assistida • Modular e escalável • Suporte técnico próximo no Brasil
          </p>
        </div>

        <!-- Coluna Direita: Navegador interativo do Trio X-ERP -->
        <div class="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xl shadow-slate-900/5">
          <div class="flex items-center justify-between border-b border-slate-100 pb-4">
            <span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">
              Escolha por onde começar
            </span>
            <span class="rounded-full bg-[#edf4fc] px-2.5 py-0.5 text-[11px] font-bold text-[#086ce5]">
              3 plataformas conectadas
            </span>
          </div>

          <div class="mt-4 space-y-2.5">
            <div
              v-for="(product, idx) in heroProducts"
              :key="product.to"
              @mouseenter="activeIdx = idx"
              @click="activeIdx = idx"
              class="cursor-pointer rounded-xl border p-4 transition"
              :class="
                activeIdx === idx
                  ? 'border-[#086ce5] bg-[#f3f7fc] shadow-sm'
                  : 'border-slate-200/80 bg-white hover:border-blue-200 hover:bg-slate-50/70'
              "
            >
              <div class="flex items-start justify-between gap-3">
                <div class="flex items-start gap-3">
                  <span
                    class="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition"
                    :class="activeIdx === idx ? 'bg-[#086ce5] text-white' : 'bg-[#edf4fc] text-[#086ce5]'"
                  >
                    <component :is="product.icon" class="h-5 w-5" />
                  </span>
                  <div>
                    <div class="flex flex-wrap items-center gap-2">
                      <span class="text-base font-bold text-[#101b2d]">{{ product.title }}</span>
                      <span class="rounded bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#086ce5]">
                        {{ product.badge }}
                      </span>
                    </div>
                    <p class="mt-1 text-xs leading-5 text-slate-600">{{ product.summary }}</p>
                  </div>
                </div>
              </div>

              <div
                v-if="activeIdx === idx"
                class="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-3"
              >
                <span class="text-[11px] font-semibold text-slate-600">{{ product.highlight }}</span>
                <NuxtLink
                  :to="product.to"
                  class="inline-flex items-center gap-1 text-xs font-black text-[#086ce5] hover:text-[#075cc0]"
                >
                  Ver página do {{ product.title }} ↗
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Barra de ganhos operacionais em grade 1px -->
      <div class="mt-14 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-3">
        <div v-for="pillar in heroSignals" :key="pillar.label" class="bg-white p-6">
          <span class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">{{ pillar.label }}</span>
          <p class="mt-2 text-sm leading-6 text-slate-600">{{ pillar.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import {
  DocumentTextIcon,
  Squares2X2Icon,
  ViewColumnsIcon
} from '@heroicons/vue/24/outline'

const activeIdx = ref(0)

const heroProducts = [
  {
    title: 'X-ERP',
    badge: 'Gestão Integrada',
    summary: 'Financeiro, estoque, compras, vendas, fiscal, produção e DRE em uma base única.',
    highlight: '10 módulos integrados em tempo real',
    to: '/x-erp',
    icon: Squares2X2Icon
  },
  {
    title: 'X-ERP Kanban',
    badge: 'Processos & SLA',
    summary: 'Quadros com campos obrigatórios, Databases relacionais, automações no-code e IA.',
    highlight: '7 gatilhos + geração de documentos e alertas',
    to: '/xerp-kanban',
    icon: ViewColumnsIcon
  },
  {
    title: 'X-ERP Notas',
    badge: 'Fiscal & IA/OCR',
    summary: 'Captura automática SEFAZ e prefeituras, leitura de PDFs com IA e aprovação em 4 áreas.',
    highlight: 'Compras, Fiscal, Financeiro e Recebimento',
    to: '/xerp-notas',
    icon: DocumentTextIcon
  }
]

const heroSignals = [
  {
    label: 'Fim das planilhas soltas',
    text: 'Dados nascem na operação e viram indicadores financeiros e gerenciais confiáveis.'
  },
  {
    label: 'Adoção modular',
    text: 'Implante o ERP completo ou comece apenas por Kanban ou Notas integrando ao seu cenário.'
  },
  {
    label: 'Engenharia próxima',
    text: 'Time técnico próprio para parametrizar fluxos, construir integrações e acompanhar resultados.'
  }
]
</script>
