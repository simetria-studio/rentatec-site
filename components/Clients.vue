<template>
  <section class="bg-white py-20 md:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <p class="text-center text-xs font-black uppercase tracking-[0.2em] text-slate-400">Empresas que confiam na Rentatec</p>
      <div class="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-3 lg:grid-cols-6">
        <div v-for="client in clients" :key="client.name" class="flex h-28 items-center justify-center bg-white p-6"><img :src="client.logo" :alt="client.name" class="max-h-12 max-w-full object-contain" /></div>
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
