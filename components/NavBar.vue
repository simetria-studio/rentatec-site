<template>
  <nav class="fixed inset-x-0 top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
    <div class="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <NuxtLink to="/" aria-label="Rentatec - início" class="shrink-0">
        <img src="/images/logo-horizontal-color.png" alt="Rentatec" class="h-9 w-auto" width="270" height="48" />
      </NuxtLink>

      <!-- Menu Principal Desktop -->
      <div class="hidden items-center gap-7 lg:gap-8 md:flex">
        <NuxtLink
          v-for="product in mainProducts"
          :key="product.to"
          :to="product.to"
          class="text-sm font-semibold transition hover:text-[#086ce5]"
          :class="isProductActive(product.to) ? 'text-[#086ce5]' : 'text-slate-600'"
        >
          {{ product.title }}
        </NuxtLink>

        <!-- Dropdown: Outras soluções -->
        <div class="group relative">
          <button
            type="button"
            class="flex items-center gap-1.5 py-7 text-sm font-semibold transition hover:text-[#086ce5] group-focus-within:text-[#086ce5]"
            :class="isOtherSolutionActive ? 'text-[#086ce5]' : 'text-slate-600'"
            aria-haspopup="true"
          >
            Outras soluções
            <ChevronDownIcon class="h-4 w-4 transition duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
          </button>

          <div class="invisible absolute right-0 top-[calc(100%-0.25rem)] w-80 translate-y-2 rounded-2xl border border-slate-200 bg-white p-3 opacity-0 shadow-2xl shadow-blue-950/15 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
            <p class="px-3 pb-2 pt-1 text-[11px] font-black uppercase tracking-[0.16em] text-[#086ce5]">
              Serviços e projetos digitais
            </p>
            <div class="space-y-1">
              <NuxtLink
                v-for="service in otherSolutions"
                :key="service.to"
                :to="service.to"
                class="group/item flex items-center gap-3 rounded-xl p-2.5 transition hover:bg-[#f3f7fc]"
              >
                <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf4fc] text-[#086ce5]">
                  <component :is="service.icon" class="h-5 w-5" />
                </span>
                <span class="min-w-0 flex-1">
                  <strong class="block text-sm font-bold text-[#101b2d]">{{ service.title }}</strong>
                  <span class="block truncate text-xs text-slate-500">{{ service.short }}</span>
                </span>
                <ArrowRightIcon class="h-4 w-4 shrink-0 text-slate-400 transition group-hover/item:translate-x-0.5 group-hover/item:text-[#086ce5]" />
              </NuxtLink>
            </div>
          </div>
        </div>

        <NuxtLink
          to="/contact"
          class="rounded-lg bg-[#086ce5] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#075cc0]"
        >
          Fale com a Rentatec
        </NuxtLink>
      </div>

      <!-- Botão Mobile -->
      <button
        type="button"
        class="rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
        aria-label="Abrir menu"
        @click="isOpen = !isOpen"
      >
        <Bars3Icon class="h-6 w-6" />
      </button>
    </div>

    <!-- Menu Mobile -->
    <div v-if="isOpen" class="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-slate-100 bg-white px-4 py-4 md:hidden">
      <div class="flex flex-col gap-1.5">
        <NuxtLink
          v-for="product in mainProducts"
          :key="product.to"
          :to="product.to"
          class="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold transition"
          :class="isProductActive(product.to) ? 'bg-[#f3f7fc] text-[#086ce5]' : 'text-slate-700 hover:bg-slate-50'"
          @click="isOpen = false"
        >
          <component :is="product.icon" class="h-5 w-5 text-[#086ce5]" />
          <span>{{ product.title }}</span>
        </NuxtLink>

        <button
          type="button"
          class="flex items-center justify-between rounded-lg px-3 py-3 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50"
          @click="otherOpen = !otherOpen"
        >
          <span>Outras soluções</span>
          <ChevronDownIcon :class="['h-4 w-4 transition', otherOpen && 'rotate-180']" />
        </button>

        <div v-if="otherOpen" class="space-y-1 rounded-xl bg-[#f3f7fc] p-2.5">
          <NuxtLink
            v-for="service in otherSolutions"
            :key="service.to"
            :to="service.to"
            class="flex items-center gap-3 rounded-lg px-2.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-white"
            @click="isOpen = false"
          >
            <component :is="service.icon" class="h-5 w-5 text-[#086ce5]" />
            <span>{{ service.title }}</span>
          </NuxtLink>
        </div>

        <NuxtLink
          to="/contact"
          class="mt-2 rounded-lg bg-[#086ce5] px-4 py-3 text-center text-sm font-bold text-white"
          @click="isOpen = false"
        >
          Fale com a Rentatec
        </NuxtLink>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { computed, ref } from 'vue'
import {
  ArrowRightIcon,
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

const route = useRoute()
const isOpen = ref(false)
const otherOpen = ref(false)

const mainProducts = [
  { title: 'X-ERP', to: '/x-erp', icon: Squares2X2Icon },
  { title: 'X-ERP Kanban', to: '/xerp-kanban', icon: ViewColumnsIcon },
  { title: 'X-ERP Notas', to: '/xerp-notas', icon: DocumentTextIcon }
]

const otherSolutions = [
  {
    title: 'Integrações',
    to: '/integracoes',
    short: 'Conecte ERPs, APIs e sistemas legados',
    icon: ArrowsRightLeftIcon
  },
  {
    title: 'Software sob medida',
    to: '/software-sob-medida',
    short: 'Sistemas B2B desenhados para sua operação',
    icon: CodeBracketIcon
  },
  {
    title: 'Aplicativos mobile',
    to: '/mobile',
    short: 'Apps corporativos para equipes em campo',
    icon: DevicePhoneMobileIcon
  },
  {
    title: 'Central de serviços',
    to: '/servico',
    short: 'Visão geral de engenharia e projetos',
    icon: RectangleStackIcon
  }
]

const isProductActive = (targetPath) => {
  if (targetPath === '/x-erp') {
    return route.path === '/x-erp' || route.path.startsWith('/x-erp/')
  }
  return route.path === targetPath
}

const isOtherSolutionActive = computed(() =>
  otherSolutions.some((item) => route.path === item.to)
)
</script>
