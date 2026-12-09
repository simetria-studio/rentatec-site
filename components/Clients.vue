<template>
  <section class="bg-white py-14 md:py-16 border-b border-slate-200/80">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col items-center justify-between gap-6 lg:flex-row">
        <p class="text-center lg:text-left text-xs font-black uppercase tracking-[0.2em] text-slate-400 shrink-0">
          Operações que confiam<br class="hidden lg:inline"> na Rentatec
        </p>

        <div class="w-full grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-3 lg:grid-cols-6">
          <div
            v-for="client in clients"
            :key="client.name"
            class="flex h-24 items-center justify-center bg-white px-5 py-4 transition hover:bg-[#f8fafc]"
          >
            <img :src="client.logo" :alt="client.name" class="max-h-10 max-w-full object-contain" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const clients = [
  { name: 'Thales', logo: '/images/Thales.png' },
  { name: 'Roddar Pneus', logo: '/images/roddar.png' },
  { name: 'PMPR', logo: '/images/PM-PR.png' },
  { name: 'Pibernat', logo: '/images/Pibernat.png' },
  { name: 'Kluber', logo: '/images/Kluber.png' },
  { name: 'Jusbrasil', logo: '/images/Jusbrasil.png' }
]
</script>
