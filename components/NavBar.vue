<template>
  <nav class="fixed inset-x-0 top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
    <div class="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <NuxtLink to="/" aria-label="Rentatec - início">
        <img src="/images/logo-horizontal-color.png" alt="Rentatec" class="h-9 w-auto" width="270" height="48" />
      </NuxtLink>

      <div class="hidden items-center gap-8 md:flex">
        <div class="group relative">
          <button
            type="button"
            class="flex items-center gap-2 py-7 text-sm font-semibold text-slate-600 transition hover:text-[#086ce5] group-focus-within:text-[#086ce5]"
            aria-haspopup="true"
          >
            Soluções
            <ChevronDownIcon class="h-4 w-4 transition duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
          </button>

          <div class="invisible fixed left-1/2 top-20 w-[min(1080px,calc(100vw-2rem))] -translate-x-1/2 translate-y-2 rounded-2xl border border-slate-200 bg-white p-5 opacity-0 shadow-2xl shadow-blue-950/15 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
            <div class="grid gap-6 lg:grid-cols-[0.9fr_1.3fr_0.85fr]">
              <div class="rounded-xl bg-[#f3f7fc] p-7">
                <p class="text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">Soluções para empresas</p>
                <h2 class="mt-5 text-2xl font-medium leading-tight tracking-[-0.035em] text-[#101b2d]">Tecnologia para cada desafio.</h2>
                <p class="mt-4 text-sm leading-6 text-slate-500">Ecossistema X-ERP para gestão, processos e automação fiscal, além de serviços digitais sob medida.</p>
                <NuxtLink to="/servico" class="mt-6 inline-flex text-sm font-bold text-[#086ce5] hover:text-[#075cc0]">Ver todas as soluções →</NuxtLink>
              </div>

              <div class="grid content-start gap-2">
                <p class="px-3 pb-1 text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">Produtos X-ERP</p>
                <NuxtLink
                  v-for="solution in featuredSolutions"
                  :key="solution.title"
                  :to="solution.to"
                  class="group/item flex min-w-0 items-center gap-3 rounded-xl p-3 transition hover:bg-blue-50"
                >
                  <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf4fc] text-[#086ce5]">
                    <component :is="solution.icon" class="h-5 w-5" />
                  </span>
                  <span class="min-w-0 flex-1">
                    <strong class="block text-sm font-bold text-[#101b2d]">{{ solution.title }}</strong>
                    <span class="mt-1 block truncate text-xs text-slate-500">{{ solution.short }}</span>
                  </span>
                  <ArrowRightIcon class="h-4 w-4 shrink-0 text-slate-400 transition group-hover/item:translate-x-1 group-hover/item:text-[#086ce5]" />
                </NuxtLink>
              </div>

              <div class="border-l border-slate-200 pl-6">
                <p class="px-2 pb-3 text-xs font-black uppercase tracking-[0.16em] text-[#086ce5]">Serviços digitais</p>
                <NuxtLink
                  v-for="service in digitalServices"
                  :key="service.title"
                  :to="service.to"
                  class="flex items-center justify-between gap-3 border-b border-slate-100 px-2 py-3.5 text-sm font-semibold text-slate-700 transition last:border-b-0 hover:text-[#086ce5]"
                >
                  <span>{{ service.title }}</span>
                  <ArrowUpRightIcon class="h-4 w-4 shrink-0" />
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>

        <NuxtLink to="/servico" class="text-sm font-semibold text-slate-600 transition hover:text-[#086ce5]">Portfólio</NuxtLink>
        <NuxtLink to="/blog" class="text-sm font-semibold text-slate-600 transition hover:text-[#086ce5]">Conteúdos</NuxtLink>
        <NuxtLink to="/contact" class="rounded-lg bg-[#086ce5] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#075cc0]">Fale com a Rentatec</NuxtLink>
      </div>

      <button
        type="button"
        class="rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
        aria-label="Abrir menu"
        @click="isOpen = !isOpen"
      >
        <Bars3Icon class="h-6 w-6" />
      </button>
    </div>

    <div v-if="isOpen" class="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-slate-100 bg-white px-4 py-4 md:hidden">
      <div class="flex flex-col gap-2">
        <button
          type="button"
          class="flex items-center justify-between rounded-lg px-3 py-3 text-left font-semibold text-slate-700"
          @click="solutionsOpen = !solutionsOpen"
        >
          <span>Soluções</span>
          <ChevronDownIcon :class="['h-4 w-4 transition', solutionsOpen && 'rotate-180']" />
        </button>

        <div v-if="solutionsOpen" class="space-y-3 rounded-xl bg-slate-50 p-3">
          <div>
            <p class="px-2 pb-1 text-[11px] font-black uppercase tracking-[0.16em] text-[#086ce5]">Produtos X-ERP</p>
            <NuxtLink
              v-for="solution in featuredSolutions"
              :key="solution.title"
              :to="solution.to"
              class="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm font-semibold text-slate-700 hover:bg-white"
              @click="isOpen = false"
            >
              <component :is="solution.icon" class="h-5 w-5 text-[#086ce5]" />
              {{ solution.title }}
            </NuxtLink>
          </div>

          <div class="border-t border-slate-200 pt-2">
            <p class="px-2 pb-1 text-[11px] font-black uppercase tracking-[0.16em] text-[#086ce5]">Serviços digitais</p>
            <NuxtLink
              v-for="service in digitalServices"
              :key="service.title"
              :to="service.to"
              class="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm font-semibold text-slate-700 hover:bg-white"
              @click="isOpen = false"
            >
              <component :is="service.icon" class="h-5 w-5 text-[#086ce5]" />
              {{ service.title }}
            </NuxtLink>
          </div>
        </div>

        <NuxtLink to="/servico" class="rounded-lg px-3 py-3 font-semibold text-slate-700" @click="isOpen = false">Portfólio</NuxtLink>
        <NuxtLink to="/blog" class="rounded-lg px-3 py-3 font-semibold text-slate-700" @click="isOpen = false">Conteúdos</NuxtLink>
        <NuxtLink to="/contact" class="rounded-lg bg-[#086ce5] px-4 py-3 text-center font-bold text-white" @click="isOpen = false">Fale com a Rentatec</NuxtLink>
      </div>
    </div>
  </nav>
</template>

<script setup>
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ArrowsRightLeftIcon,
  Bars3Icon,
  ChevronDownIcon,
  CodeBracketIcon,
  DevicePhoneMobileIcon,
  DocumentTextIcon,
  RectangleStackIcon,
  Squares2X2Icon,
  ViewColumnsIcon
} from '@heroicons/vue/24/outline'

const isOpen = ref(false)
const solutionsOpen = ref(false)

const featuredSolutions = [
  { title: 'X-ERP', to: '/x-erp', short: 'Gestão empresarial integrada (10 módulos)', icon: Squares2X2Icon },
  { title: 'X-ERP Kanban', to: '/xerp-kanban', short: 'Processos, aprovações e controle de SLA', icon: ViewColumnsIcon },
  { title: 'X-ERP Notas', to: '/xerp-notas', short: 'Captura SEFAZ, auditoria e leitura fiscal com IA', icon: DocumentTextIcon }
]

const digitalServices = [
  { title: 'Integrações', to: '/integracoes', icon: ArrowsRightLeftIcon },
  { title: 'Central de serviços', to: '/servico', icon: RectangleStackIcon },
  { title: 'Software sob medida', to: '/software-sob-medida', icon: CodeBracketIcon },
  { title: 'Aplicativos mobile', to: '/mobile', icon: DevicePhoneMobileIcon }
]
</script>
