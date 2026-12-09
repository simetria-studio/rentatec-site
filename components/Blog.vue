<template>
  <section class="bg-white px-4 py-20 sm:px-6 md:py-24 lg:px-8">
    <div class="mx-auto max-w-7xl rounded-3xl bg-[#086ce5] px-7 py-10 text-white shadow-xl shadow-blue-900/15 sm:px-10 md:px-14 md:py-14">
      <div class="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p class="text-xs font-black uppercase tracking-[0.2em] text-blue-100">
            Diagnóstico operacional gratuito
          </p>
          <h2
            class="mt-4 max-w-2xl text-3xl font-medium leading-[1.06] tracking-[-0.04em] md:text-5xl"
            style="color:#fff"
          >
            Vamos desenhar uma operação mais simples e previsível.
          </h2>
          <p class="mt-4 max-w-xl text-sm sm:text-base leading-6 text-blue-50">
            Conte qual processo, rotina fiscal ou controle gerencial mais trava sua equipe hoje. Apresentamos a solução aplicada ao seu cenário, sob consulta e sem compromisso.
          </p>
        </div>

        <div class="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
          <NuxtLink
            to="/contact"
            class="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#086ce5] transition hover:bg-blue-50"
          >
            Conversar com um especialista ↗
          </NuxtLink>
          <p class="text-xs font-medium text-blue-100 lg:text-right">
            Atendimento direto em Curitiba e todo o Brasil · (41) 3049-2811
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
