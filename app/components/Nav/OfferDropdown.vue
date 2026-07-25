<script setup lang="ts">
defineProps<{
  items: NavOfferItem[]
}>()

const isOpen = ref<boolean>(false)
const containerRef = ref<HTMLElement | null>(null)

const toggle = (): void => {
  isOpen.value = !isOpen.value
}

const close = (): void => {
  isOpen.value = false
}

onClickOutside(containerRef, close)
</script>

<template>
  <div
    ref="containerRef"
    class="relative"
  >
    <button
      type="button"
      class="flex items-center gap-1.5 text-sm tracking-[-1%] font-sans text-black hover:text-primary hover:cursor-pointer transition-colors duration-200"
      @click="toggle"
    >
      <span>Oferta</span>
      <Icon
        name="i-heroicons-chevron-down"
        size="12px"
        class="transition-transform duration-300"
        :class="isOpen ? 'rotate-180' : 'rotate-0'"
      />
    </button>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2 scale-95"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 -translate-y-2 scale-95"
    >
      <div
        v-if="isOpen"
        class="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-64 rounded-xl bg-white shadow-lg ring-1 ring-black/5 p-2 origin-top z-10"
      >
        <NuxtLink
          v-for="item in items"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors duration-200"
          @click="close"
        >
          <Icon :name="item.icon" />
          <span>{{ item.label }}</span>
        </NuxtLink>
      </div>
    </Transition>
  </div>
</template>
