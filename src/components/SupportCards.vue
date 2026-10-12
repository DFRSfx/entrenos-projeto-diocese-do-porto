<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight } from 'lucide-vue-next'
</script>

<template>
  <section class="support-craft-section relative isolate w-full overflow-hidden bg-slate-50 border-y border-slate-200" aria-labelledby="craft-heading">
    <div class="relative z-10 mx-auto flex max-w-6xl flex-col px-6 py-20 sm:py-28 gap-12 sm:gap-16">
      
      <!-- Top Grid: Título Expressivo e Prova Social Humana -->
      <div class="grid grid-cols-1 items-end lg:grid-cols-2 gap-10 lg:gap-16">
        <div>
          <span class="inline-block text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-100 px-3 py-1 rounded-full mb-3">
            Eixos de Proximidade
          </span>
          <h2 id="craft-heading" class="text-slate-900 font-sans font-extrabold tracking-tight text-3xl sm:text-4xl md:text-5xl leading-tight">
            A presença viva e o cuidado em cada encontro
          </h2>
        </div>

        <div class="flex flex-col items-start gap-5">
          <p class="text-slate-600 max-w-sm text-sm sm:text-base leading-relaxed">
            Atividades simples, regulares e sem burocracias para quebrar a solidão dos seniores de Sermonde, promovidas com entusiasmo pelos jovens da nossa paróquia.
          </p>
          <div class="flex flex-col items-start gap-3">
            <p class="text-slate-900 text-sm font-semibold">Grupo de Jovens de Sermonde · Presença ativa</p>
            <div class="flex -space-x-2.5">
              <span class="relative flex shrink-0 overflow-hidden rounded-full ring-white size-9 ring-2 shadow-sm">
                <img class="aspect-square h-full w-full object-cover" alt="Voluntária da Paróquia" src="https://cdn.21st.dev/assets/mirror/35/35e88d6df4352adfe86dbd6d4e74293990ddd3badd8b317aa098176c64df65bd.jpg">
              </span>
              <span class="relative flex shrink-0 overflow-hidden rounded-full ring-white size-9 ring-2 shadow-sm">
                <img class="aspect-square h-full w-full object-cover" alt="Voluntário Jovem" src="https://cdn.21st.dev/assets/mirror/6d/6d76c261198390e80a6448b6dd6bf68179bda789fe2ec98ae29a8127b011334d.jpg">
              </span>
              <span class="relative flex shrink-0 overflow-hidden rounded-full ring-white size-9 ring-2 shadow-sm">
                <img class="aspect-square h-full w-full object-cover" alt="Animadora de Jovens" src="https://cdn.21st.dev/assets/mirror/3b/3b8932f3a4d8063b129c8e624a531db16ea71cdcde0555425419aef2da5615d7.jpg">
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Grid: Cartões 16/10 com Fotografias Reais e Botões Pílula Brancos -->
      <div class="w-full">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          
          <!-- Card 1: Encontros de Proximidade -->
          <div class="relative isolate w-full overflow-hidden rounded-xl outline outline-black/10 aspect-16/10 group shadow-md hover:shadow-lg transition-all duration-300">
            <img
              alt="Voluntários em conversa próxima e acolhedora com os seniores"
              decoding="async"
              class="absolute inset-0 -z-10 size-full object-cover group-hover:scale-105 transition-transform duration-500"
              src="https://cdn.21st.dev/assets/mirror/83/839c9582581e0c20b8fbd2ad66e9c87c31206f709d28534d411674d10c913757.jpg"
            />
            <div aria-hidden="true" class="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/40 to-transparent"></div>
            
            <div class="flex h-full flex-col justify-end items-start p-6 sm:p-8">
              <h3 class="font-bold tracking-tight text-2xl sm:text-3xl text-white">
                Encontros de Proximidade
              </h3>
              <p class="mt-1.5 text-sm text-white/90 max-w-md leading-relaxed">
                Visitas aos sábados em duplas para ouvir memórias, quebrar o silêncio da casa e dar pequenos passeios pelo adro da igreja.
              </p>
              <div class="mt-4">
                <RouterLink
                  to="/participar"
                  class="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-all h-10 py-2 w-fit rounded-full px-5 bg-white text-zinc-900 shadow-sm hover:bg-zinc-100 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Quero Ser Voluntário</span>
                  <ArrowRight :size="16" aria-hidden="true" />
                </RouterLink>
              </div>
            </div>
          </div>

          <!-- Card 2: Apoio Digital Paciente -->
          <div class="relative isolate w-full overflow-hidden rounded-xl outline outline-black/10 aspect-16/10 group shadow-md hover:shadow-lg transition-all duration-300">
            <img
              alt="Jovem explicando pacientemente a utilização do telemóvel"
              decoding="async"
              class="absolute inset-0 -z-10 size-full object-cover group-hover:scale-105 transition-transform duration-500"
              src="https://cdn.21st.dev/assets/mirror/18/18129f9729d7e9fd5393c61d23efb785da4320478b3a878a3e6dd084d86a229d.jpg"
            />
            <div aria-hidden="true" class="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/40 to-transparent"></div>
            
            <div class="flex h-full flex-col justify-end items-start p-6 sm:p-8">
              <h3 class="font-bold tracking-tight text-2xl sm:text-3xl text-white">
                Apoio Digital Sem Medos
              </h3>
              <p class="mt-1.5 text-sm text-white/90 max-w-md leading-relaxed">
                Aprender a fazer videochamadas para ver a família e os netos, aumentar a letra do telemóvel e guardar contactos úteis sem receio.
              </p>
              <div class="mt-4">
                <RouterLink
                  to="/pedir-apoio"
                  class="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-all h-10 py-2 w-fit rounded-full px-5 bg-white text-zinc-900 shadow-sm hover:bg-zinc-100 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Sinalizar ou Pedir Apoio</span>
                  <ArrowRight :size="16" aria-hidden="true" />
                </RouterLink>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
/* Respeito estrito aos tokens de tipografia em Plus Jakarta Sans */
.support-craft-section {
  font-family: var(--font-sans);
}

.aspect-16\/10 {
  aspect-ratio: 16 / 10;
}
</style>
