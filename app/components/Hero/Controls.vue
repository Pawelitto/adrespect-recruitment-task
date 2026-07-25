<script setup lang="ts">
defineEmits<{
  prev: []
  next: []
}>()
</script>

<template>
  <div class="absolute bottom-0 right-0 px-8 py-6 z-20 hidden lg:flex items-center justify-between gap-8 bg-surface">
    <button
      type="button"
      aria-label="Poprzedni slajd"
      class="flex items-center justify-center text-black hover:text-primary transition-colors duration-200 hover:cursor-pointer"
      @click="$emit('prev')"
    >
      <Icon
        name="i-heroicons-arrow-small-left-solid"
        size="48"
      />
    </button>
    <button
      type="button"
      aria-label="Następny slajd"
      class="flex items-center justify-center text-black hover:text-primary transition-colors duration-200 hover:cursor-pointer"
      @click="$emit('next')"
    >
      <Icon
        name="i-heroicons-arrow-small-right-solid"
        size="48"
      />
    </button>
  </div>
</template>
