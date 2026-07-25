<script setup lang="ts">
import Macy from 'macy'

const props = defineProps<{
  images: ProjectImage[]
}>()

const emit = defineEmits<{
  select: [index: number]
}>()

const containerRef = ref<HTMLElement | null>(null)
let macyInstance: ReturnType<typeof Macy> | null = null

const debouncedRecalculate = useDebounceFn(() => {
  macyInstance?.recalculate(true, true)
}, 100)

onMounted(() => {
  if (!containerRef.value) return

  macyInstance = Macy({
    container: containerRef.value,
    trueOrder: false,
    waitForImages: false,
    margin: { x: 24, y: 24 },
    columns: 3,
    breakAt: {
      1024: 2,
      640: 1,
    },
  })
})

onUnmounted(() => {
  macyInstance?.remove()
  macyInstance = null
})

watch(
  () => props.images.length,
  async () => {
    await nextTick()
    macyInstance?.recalculate(true)
  },
)
</script>

<template>
  <div
    ref="containerRef"
    class="w-full"
  >
    <button
      v-for="(image, index) in images"
      :key="image.id"
      type="button"
      class="group block w-full overflow-hidden rounded-2xl cursor-pointer"
      @click="emit('select', index)"
    >
      <img
        :src="image.src"
        :alt="image.alt"
        :width="image.width"
        :height="image.height"
        loading="lazy"
        class="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        @load="debouncedRecalculate"
      >
    </button>
  </div>
</template>
