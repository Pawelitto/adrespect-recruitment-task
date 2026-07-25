<script setup lang="ts">
defineEmits<{
  expand: []
}>()
</script>

<template>
  <div class="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[1000px] bg-gradient-to-t from-accent to-transparent flex items-end justify-center pb-16">
    <button
      type="button"
      class="pointer-events-auto flex items-center gap-2.5 px-[22px] pt-3 pb-[14px] ring-1 ring-black text-black bg-accent rounded-[200px] font-sans font-light leading-[150%] hover:bg-primary hover:ring-primary hover:text-white transition-colors duration-200 cursor-pointer"
      @click="$emit('expand')"
    >
      Rozwiń
      <Icon
        name="i-heroicons-arrow-down"
        size="16"
      />
    </button>
  </div>
</template>
