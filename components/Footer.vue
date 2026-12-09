<template>
  <footer class="py-14 text-white border-t border-white/10" style="background-color:#07172f;color:#fff">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
        <!-- Marca -->
        <div class="lg:col-span-4">
          <img src="/assets/images/logo-white.png" alt="Rentatec" class="h-8 mb-4" />
          <p class="max-w-sm text-sm leading-6 text-slate-300">
            Ecossistema X-ERP, gestão de processos com Kanban, automação fiscal com IA e engenharia de software para empresas que precisam de controle real.
          </p>
        </div>

        <!-- Plataformas X-ERP -->
        <div class="lg:col-span-3">
          <h3 class="mb-4 text-xs font-black uppercase tracking-[0.18em] text-blue-300" style="color:#93c5fd">
            Plataformas X-ERP
          </h3>
          <ul class="space-y-2.5 text-sm">
            <li><NuxtLink to="/x-erp" class="text-slate-300 transition-colors hover:text-white">X-ERP · Gestão Integrada</NuxtLink></li>
            <li><NuxtLink to="/xerp-kanban" class="text-slate-300 transition-colors hover:text-white">X-ERP Kanban · Processos e SLA</NuxtLink></li>
            <li><NuxtLink to="/xerp-notas" class="text-slate-300 transition-colors hover:text-white">X-ERP Notas · Fiscal e IA/OCR</NuxtLink></li>
          </ul>
        </div>

        <!-- Outras soluções & Institucional -->
        <div class="lg:col-span-2">
          <h3 class="mb-4 text-xs font-black uppercase tracking-[0.18em] text-blue-300" style="color:#93c5fd">
            Outras soluções
          </h3>
          <ul class="space-y-2.5 text-sm">
            <li><NuxtLink to="/integracoes" class="text-slate-300 transition-colors hover:text-white">Integrações</NuxtLink></li>
            <li><NuxtLink to="/software-sob-medida" class="text-slate-300 transition-colors hover:text-white">Software sob medida</NuxtLink></li>
            <li><NuxtLink to="/mobile" class="text-slate-300 transition-colors hover:text-white">Aplicativos mobile</NuxtLink></li>
            <li><NuxtLink to="/servico" class="text-slate-300 transition-colors hover:text-white">Central de serviços</NuxtLink></li>
          </ul>
        </div>

        <!-- Contato -->
        <div class="lg:col-span-3">
          <h3 class="mb-4 text-xs font-black uppercase tracking-[0.18em] text-blue-300" style="color:#93c5fd">
            Contato
          </h3>
          <ul class="space-y-2.5 text-sm text-slate-300">
            <li>(41) 3049-2811 · (41) 98850-9971</li>
            <li class="break-all">contato@rentatec.com.br</li>
            <li>Curitiba - PR · Seg a sex, 09h às 18h</li>
            <li class="pt-1">
              <NuxtLink to="/contact" class="inline-flex items-center gap-1 text-xs font-bold text-blue-300 hover:text-white">
                Fale com um especialista ↗
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-12 border-t border-white/10 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <p>&copy; 2026 Rentatec. Todos os direitos reservados.</p>
        <div class="flex items-center gap-5">
          <NuxtLink to="/terms-of-use" class="hover:text-white transition-colors">Termos de Uso</NuxtLink>
          <NuxtLink to="/privacy-policy" class="hover:text-white transition-colors">Política de Privacidade</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>
