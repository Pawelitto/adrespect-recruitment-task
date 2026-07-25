<script setup lang="ts">
withDefaults(defineProps<{
  src: string
  alt?: string
  side?: 'left' | 'right'
}>(), {
  side: 'right',
})
</script>

<template>
  <div
    class="absolute inset-y-0 hidden lg:block lg:w-[45%] xl:w-[48%] overflow-hidden"
    :class="side === 'left' ? 'left-0' : 'right-0'"
  >
    <NuxtImg
      :src="src"
      :alt="alt ?? ''"
      :title="alt ?? ''"
      :preload="{ fetchPriority: 'high' }"
      width="100%"
      height="736px"
      format="webp"
      class="w-full h-full object-cover"
    />
  </div>
</template>
