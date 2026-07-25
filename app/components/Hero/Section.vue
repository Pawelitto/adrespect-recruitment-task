<script setup lang="ts">
const { slides } = useHeroSlides()
const { currentItem, next, prev } = useSlider(slides)

// Preload pierwszego slajdu TYLKO na desktopie (na mobile obrazek jest ukryty i nie powinien być pobierany)
useHead({
  link: [
    {
      rel: 'preload',
      as: 'image',
      href: slides[0]!.image,
      media: '(min-width: 1024px)',
      fetchpriority: 'high',
    },
  ],
})
</script>

<template>
  <section class="relative w-full overflow-hidden bg-accent">
    <Transition
      enter-active-class="transition duration-500 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-500 ease-in absolute"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <HeroImage
        :key="currentItem.id"
        :src="currentItem.image"
        :alt="currentItem.description"
      />
    </Transition>

    <HeroControls
      @prev="prev"
      @next="next"
    />

    <div class="relative max-w-7xl w-full mx-auto px-4 lg:px-0">
      <HeroContent :slide="currentItem" />
    </div>
  </section>
</template>
