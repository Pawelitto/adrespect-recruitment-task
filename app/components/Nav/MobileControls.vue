<script setup lang="ts">
const menuOpen = defineModel<boolean>('menuOpen', { required: true })
const searchOpen = defineModel<boolean>('searchOpen', { required: true })

const toggleSearch = (): void => {
  if (!searchOpen.value) menuOpen.value = false
  searchOpen.value = !searchOpen.value
}

const toggleMenu = (): void => {
  if (!menuOpen.value) searchOpen.value = false
  menuOpen.value = !menuOpen.value
}
</script>

<template>
  <div class="flex items-center lg:hidden">
    <button
      type="button"
      class="flex items-center justify-center rounded-md p-2 mr-1 hover:cursor-pointer hover:text-primary transition-colors duration-200"
      aria-label="Szukaj"
      @click="toggleSearch"
    >
      <Icon name="i-heroicons-magnifying-glass" />
    </button>

    <button
      type="button"
      class="relative inline-flex items-center justify-center rounded-md p-2 z-50"
      :aria-expanded="menuOpen"
      aria-label="Otwórz menu"
      @click="toggleMenu"
    >
      <Icon
        name="i-heroicons-bars-3-solid"
        class="w-7 h-7 absolute transition-all duration-300"
        :class="menuOpen ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'"
      />
      <Icon
        name="i-heroicons-x-mark"
        class="w-7 h-7 transition-all duration-300"
        :class="menuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'"
      />
    </button>
  </div>
</template>
