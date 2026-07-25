<script setup lang="ts">
import type { OfferCard } from '~/components/Offer/Section.vue'

const props = defineProps<{
  card: OfferCard
  index: number
}>()

const { target, isVisible } = useScrollReveal()

const delayStyle = computed(() => ({
  transitionDelay: `${props.index * 200}ms`,
}))
</script>

<template>
  <div
    ref="target"
    class="group min-h-[370px] lg:h-[370px] flex flex-col items-start justify-between px-[40px] py-12 bg-white border border-transparent rounded-[28px] transition-all duration-700 ease-out hover:-translate-y-2 hover:border-primary/20 hover:bg-primary/[0.03] hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)]"
    :class="isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'"
    :style="delayStyle"
  >
    <div class="flex flex-col gap-8">
      <LazyNuxtImg
        width="44px"
        height="44px"
        loading="lazy"
        alt=""
        title=""
        :src="card.icon"
        class="transition-transform duration-500 ease-out group-hover:scale-110"
      />
      <div class="flex flex-col gap-3">
        <p class="font-heading font-medium text-[28px] leading-[1.15] tracking-[-0.05em]">
          {{ card.title }}
        </p>
        <p class="font-sans text-sm leading-[1.5] tracking-[-0.14px]">
          {{ card.description }}
        </p>
      </div>
    </div>
    <div>
      <NuxtLink
        :to="card.to"
        class="flex flex-row items-center gap-2.5 text-primary border-b border-b-primary"
      >
        <span class="font-sans font-normal leading-[1.5] pb-[3px]">{{ card.linkText }}</span>
        <LazyIcon
          size="16"
          name="i-heroicons-arrow-right"
          class="transition-transform duration-300 ease-out group-hover:translate-x-1"
        />
      </NuxtLink>
    </div>
  </div>
</template>
