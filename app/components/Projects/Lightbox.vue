<script setup lang="ts">
const props = defineProps<{
  images: ProjectImage[]
}>()

const activeIndex = defineModel<number | null>('activeIndex', { required: true })

const isOpen = computed(() => activeIndex.value !== null)
const currentImage = computed(() =>
  activeIndex.value !== null ? props.images[activeIndex.value] : null,
)

function close() {
  activeIndex.value = null
}

function next() {
  if (activeIndex.value === null) return
  activeIndex.value = (activeIndex.value + 1) % props.images.length
}

function prev() {
  if (activeIndex.value === null) return
  activeIndex.value = (activeIndex.value - 1 + props.images.length) % props.images.length
}

onKeyStroke('Escape', close)
onKeyStroke('ArrowRight', next)
onKeyStroke('ArrowLeft', prev)

// blokada scrolla body na czas otwartego lightboxa — ten sam wzorzec co w AppNavbar
watch(isOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen && currentImage"
        class="fixed inset-0 z-50 flex flex-col bg-black/90"
      >
        <button
          type="button"
          aria-label="Zamknij galerię"
          class="absolute top-6 right-6 z-10 flex items-center justify-center w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors duration-200 cursor-pointer"
          @click="close"
        >
          <Icon
            name="i-heroicons-x-mark"
            size="24"
          />
        </button>

        <div class="relative flex-1 min-h-0 flex items-center justify-center px-6 lg:px-24 py-10">
          <button
            type="button"
            aria-label="Poprzednie zdjęcie"
            class="absolute left-4 lg:left-8 flex items-center justify-center w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors duration-200 cursor-pointer"
            @click="prev"
          >
            <Icon
              name="i-heroicons-arrow-left"
              size="20"
            />
          </button>

          <Transition
            mode="out-in"
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0"
            enter-to-class="opacity-100"
            leave-active-class="transition duration-150 ease-in"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
          >
            <img
              :key="currentImage.id"
              :src="currentImage.src"
              :alt="currentImage.alt"
              :width="currentImage.width"
              :height="currentImage.height"
              class="w-full h-full object-contain rounded-2xl"
            >
          </Transition>

          <button
            type="button"
            aria-label="Następne zdjęcie"
            class="absolute right-4 lg:right-8 flex items-center justify-center w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors duration-200 cursor-pointer"
            @click="next"
          >
            <Icon
              name="i-heroicons-arrow-right"
              size="20"
            />
          </button>
        </div>

        <div class="flex items-center justify-center gap-3 px-6 py-4 overflow-x-auto">
          <button
            v-for="(image, index) in images"
            :key="image.id"
            type="button"
            class="shrink-0 w-16 h-16 lg:w-20 lg:h-20 rounded-xl overflow-hidden transition-all duration-200 cursor-pointer"
            :class="index === activeIndex ? 'ring-2 ring-white opacity-100' : 'ring-1 ring-white/20 opacity-50 hover:opacity-80'"
            @click="activeIndex = index"
          >
            <img
              :src="image.src"
              :alt="image.alt"
              :width="image.width"
              :height="image.height"
              loading="lazy"
              class="w-full h-full object-cover"
            >
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
