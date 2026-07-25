<script setup lang="ts">
withDefaults(defineProps<{
  src: string
  alt?: string
  side?: 'left' | 'right'
  width?: number
  height?: number
}>(), {
  side: 'right',
  width: 688,
  height: 737,
})
</script>

<template>
  <div
    class="absolute inset-y-0 hidden lg:block lg:w-[45%] xl:w-[48%] overflow-hidden"
    :class="side === 'left' ? 'left-0' : 'right-0'"
  >
    <img
      :src="src"
      :alt="alt ?? ''"
      :width="width"
      :height="height"
      loading="lazy"
      class="w-full h-full object-cover"
    >
  </div>
</template>
