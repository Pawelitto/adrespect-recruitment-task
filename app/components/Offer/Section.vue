<script setup lang="ts">
export interface OfferCard {
  icon: string
  title: string
  description: string
  linkText: string
  to: string
}

const offerCards: OfferCard[] = [
  {
    icon: 'icons/offer_icon_1.svg',
    title: 'Projekty',
    description: 'Zaprojektujemy Twój ogród w nowoczesnym stylu i z najlepszym wykorzystaniem istniejącej przestrzeni.',
    linkText: 'Dowiedz się więcej',
    to: '/',
  },
  {
    icon: 'icons/offer_icon_2.svg',
    title: 'Wizualizacje',
    description: 'Przedstawimy Ci projekty koncepcyjne w postaci wirtualnego spaceru animowanego w technologii 3D.',
    linkText: 'Dowiedz się więcej',
    to: '/',
  },
  {
    icon: 'icons/offer_icon_3.svg',
    title: 'Realizacje',
    description: 'Zrealizujemy Twoje marzenie przy użyciu najnowszych rozwiązań i zaawansowanych technologii.',
    linkText: 'Zobacz nasze realizacje',
    to: '/',
  },
]
</script>

<template>
  <section class="flex flex-col items-center justify-start gap-24 pt-[120px] pb-40 bg-surface">
    <div class="max-w-7xl w-full mx-auto px-4 lg:px-0 flex flex-col items-start gap-4">
      <h3 class="font-sans text-xs tracking-[-0.01em] font-normal leading-normal text-primary">
        Oferta
      </h3>
      <div class="flex flex-col items-start gap-8 max-w-3xl">
        <p>
          <span class="font-heading text-5xl font-medium leading-[1.15] tracking-[-0.03em]">Działamy </span>
          <i class="font-sans text-5xl font-medium leading-[1.15]">kompleksowo</i>
        </p>
        <p class="font-sans text-base leading-[1.5] tracking-[-0.16px] text-dark">
          Oferujemy kompletną obsługę inwestycji terenów zielonych. Projektujemy nowoczesne ogrody przydomowe oraz rezydencjonalne. Stworzymy dla Ciebie projekt, zwizualizujemy go i wcielimy w życie, a na każdym etapie posłużymy radą i wieloletnim doświadczeniem.
        </p>
      </div>
    </div>

    <div class="flex flex-col lg:flex-row items-center max-w-7xl w-full mx-auto px-4 lg:px-0 gap-16">
      <LazyOfferCard
        v-for="(card, index) in offerCards"
        :key="card.title"
        :card="card"
        :index="index"
        hydrate-on-visible
      />
    </div>
  </section>
</template>
