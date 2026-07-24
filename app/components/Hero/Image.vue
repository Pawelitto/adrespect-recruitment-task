<script setup lang="ts">
defineProps<{
  src: string
  alt?: string
}>()
</script>

<template>
  <div class="absolute inset-y-0 right-0 hidden lg:block lg:w-[45%] xl:w-[48%] overflow-hidden">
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
