<template>
  <section id="portfolio" class="bg-slate-950 py-24 text-white md:py-28" style="background-color: #07172f; color: #ffffff;">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid gap-12 lg:grid-cols-[0.85fr_1.4fr]">
        <div><p class="text-xs font-black uppercase tracking-[0.2em] text-blue-300">Por que Rentatec</p><h2 class="mt-7 max-w-sm text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-white md:text-5xl" style="color: #ffffff;">Software bom é aquele que resolve.</h2><p class="mt-5 max-w-sm text-sm leading-6 text-slate-300">Menos complicação, mais clareza e uma equipe de verdade ao seu lado.</p></div>
        <div class="grid gap-8 sm:grid-cols-3 lg:pt-14"><div v-for="value in values" :key="value.title" class="border-t border-slate-500 pt-6"><h3 class="text-base font-bold text-white" style="color: #ffffff;">{{ value.title }}</h3><p class="mt-3 text-sm leading-6 text-slate-300">{{ value.description }}</p></div></div>
      </div>
    </div>
  </section>
</template>

<script setup>
const values = [
  { title: 'Feito para ser simples', description: 'Interfaces claras que sua equipe aprende rápido.' },
  { title: 'Perto quando importa', description: 'Atendimento humano para implantar e evoluir.' },
  { title: 'Pronto para crescer', description: 'Tecnologia segura, integrada e escalável.' }
]
</script>
