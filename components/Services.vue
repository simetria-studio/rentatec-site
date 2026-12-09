<template>
  <section
    id="como-trabalhamos"
    class="py-24 md:py-28"
    style="background-color:#07172f;color:#fff"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
        <!-- Coluna Esquerda: Tese operacional -->
        <div>
          <p class="text-xs font-black uppercase tracking-[0.2em] text-blue-300">
            Por que empresas escolhem a Rentatec
          </p>
          <h2
            class="mt-5 max-w-md text-4xl font-medium leading-[1.04] tracking-[-0.045em] md:text-5xl"
            style="color:#fff"
          >
            Software bom é aquele que resolve a operação real.
          </h2>
          <p class="mt-5 max-w-md text-sm leading-6 text-slate-300">
            Unimos produtos maduros de gestão, processos e compliance fiscal com engenharia próxima — sem projetos intermináveis nem sistemas engessados.
          </p>

          <div class="mt-8 space-y-4 border-t border-white/10 pt-6">
            <div v-for="pillar in deliveryPillars" :key="pillar.title" class="flex items-start gap-3.5">
              <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#086ce5]/30 text-xs font-bold text-blue-200">
                ✓
              </span>
              <div>
                <h3 class="text-sm font-bold" style="color:#fff">{{ pillar.title }}</h3>
                <p class="mt-0.5 text-xs leading-5 text-slate-300">{{ pillar.description }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Coluna Direita: Como as 3 camadas conversam na empresa -->
        <div class="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
            <span class="text-xs font-black uppercase tracking-[0.16em] text-blue-300">
              Operação conectada de ponta a ponta
            </span>
            <span class="rounded-full bg-emerald-400/15 border border-emerald-400/30 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
              Dado único sem retrabalho
            </span>
          </div>

          <div class="mt-6 space-y-4">
            <div
              v-for="stage in connectedFlow"
              :key="stage.step"
              class="rounded-xl border border-white/10 bg-[#0b1f3d] p-5"
            >
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-[11px] font-black uppercase tracking-[0.16em] text-blue-300">
                  {{ stage.step }}
                </span>
                <NuxtLink
                  :to="stage.to"
                  class="text-xs font-bold text-blue-200 hover:text-white transition"
                >
                  {{ stage.product }} ↗
                </NuxtLink>
              </div>
              <h3 class="mt-2 text-lg font-medium" style="color:#fff">{{ stage.title }}</h3>
              <p class="mt-1.5 text-xs sm:text-sm leading-6 text-slate-300">{{ stage.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const deliveryPillars = [
  {
    title: 'Feito para adoção rápida pela equipe',
    description: 'Interfaces limpas e fluxos claros para reduzir resistência interna e eliminar planilhas paralelas.'
  },
  {
    title: 'Comece pelo maior gargalo',
    description: 'Implante primeiro Notas, Kanban ou o ERP completo e expanda conforme a maturidade da operação.'
  },
  {
    title: 'Implantação e suporte humano próximo',
    description: 'Especialistas que entendem de regras fiscais, processos e integração acompanhando seu time.'
  }
]

const connectedFlow = [
  {
    step: 'Camada 01 · Entrada Fiscal',
    product: 'X-ERP Notas',
    to: '/xerp-notas',
    title: 'Documentos capturados e conferidos antes do lançamento',
    description: 'NF-e, CT-e e NFS-e chegam automaticamente da SEFAZ, prefeituras ou IA/OCR e passam por Compras, Fiscal, Financeiro e Recebimento.'
  },
  {
    step: 'Camada 02 · Fluxos e Alçadas',
    product: 'X-ERP Kanban',
    to: '/xerp-kanban',
    title: 'Solicitações, contratos e aprovações com SLA controlado',
    description: 'Demandas entre setores seguem etapas com campos obrigatórios, Databases vinculadas, geração de documentos e alertas automáticos.'
  },
  {
    step: 'Camada 03 · Gestão e Resultado',
    product: 'X-ERP',
    to: '/x-erp',
    title: 'Estoque, financeiro, contábil e DRE atualizados em tempo real',
    description: 'Tudo converge para indicadores confiáveis de caixa, margens, custos e operação — integrado também a APIs e sistemas externos.'
  }
]
</script>
