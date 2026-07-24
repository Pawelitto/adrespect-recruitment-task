<script setup lang="ts">
const emit = defineEmits<{
  search: [query: string]
}>()

const query = ref<string>('')
const isOpen = ref<boolean>(false)
const containerRef = ref<HTMLElement | null>(null)
const inputRef = ref<HTMLInputElement | null>(null)

const toggle = async (): Promise<void> => {
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    await nextTick()
    inputRef.value?.focus()
  }
}

const close = (): void => {
  isOpen.value = false
  query.value = ''
}

const submit = (): void => {
  emit('search', query.value)
}

onClickOutside(containerRef, close)
</script>

<template>
  <div
    ref="containerRef"
    class="flex items-center"
  >
    <div
      class="grid transition-all duration-300 ease-in-out"
      :class="isOpen ? 'grid-cols-[220px] opacity-100' : 'grid-cols-[0px] opacity-0'"
    >
      <div class="overflow-hidden">
        <input
          ref="inputRef"
          v-model="query"
          type="text"
          placeholder="Czego szukasz?"
          class="w-[220px] h-6 rounded-full px-2 text-xs text-gray-700 border transition-colors duration-200 focus:outline-none focus:border-primary focus:bg-white"
          @keydown.enter="submit"
          @keydown.escape="close"
        >
      </div>
    </div>

    <button
      type="button"
      class="ml-2 flex items-center justify-center cursor-pointer rounded-full text-gray-700 hover:text-primary transition-colors duration-200"
      :aria-expanded="isOpen"
      aria-label="Szukaj"
      @click="toggle"
    >
      <Icon
        name="i-heroicons-magnifying-glass"
        class="transition-transform duration-300"
        :class="isOpen ? 'rotate-90' : 'rotate-0'"
      />
    </button>
  </div>
</template>
