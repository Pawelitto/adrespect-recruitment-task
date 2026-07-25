<script setup lang="ts">
const isOpen = defineModel<boolean>({ required: true })

const emit = defineEmits<{
  search: [query: string]
}>()

const query = ref<string>('')
const inputRef = ref<HTMLInputElement | null>(null)

const submit = (): void => {
  emit('search', query.value)
}

const close = (): void => {
  isOpen.value = false
  query.value = ''
}

watch(isOpen, async (open) => {
  if (open) {
    await nextTick()
    inputRef.value?.focus()
  }
})
</script>

<template>
  <Transition
    enter-active-class="transition duration-250 ease-out"
    enter-from-class="opacity-0 -translate-y-2"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 -translate-y-2"
  >
    <div
      v-if="isOpen"
      class="absolute top-[72px] left-0 right-0 z-40 rounded-2xl bg-white shadow-xl ring-1 ring-black/5 p-3 lg:hidden"
    >
      <div class="flex items-center gap-2 rounded-full bg-gray-50 px-4 py-2.5 ring-1 ring-black/5">
        <Icon
          name="i-heroicons-magnifying-glass"
          class="text-gray-400 shrink-0"
        />
        <input
          ref="inputRef"
          v-model="query"
          type="text"
          placeholder="Czego szukasz?"
          class="w-full bg-transparent text-sm text-gray-700 focus:outline-none"
          @keydown.enter="submit"
          @keydown.escape="close"
        >
      </div>
    </div>
  </Transition>
</template>
