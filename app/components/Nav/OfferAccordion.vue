<script setup lang="ts">
defineProps<{
  label: string
  items: NavOfferItem[]
}>()

const emit = defineEmits<{
  navigate: []
}>()

const isOpen = ref<boolean>(false)

const toggle = (): void => {
  isOpen.value = !isOpen.value
}

const handleChildClick = (): void => {
  emit('navigate')
}
</script>

<template>
  <div>
    <button
      type="button"
      class="w-full flex items-center justify-between rounded-lg text-base tracking-[-1%] px-3 font-sans transition-colors duration-200"
      :class="isOpen ? 'text-primary' : 'text-black'"
      @click="toggle"
    >
      <span class="flex items-center gap-2">{{ label }}</span>
      <Icon
        name="i-heroicons-chevron-down"
        class="transition-transform duration-300"
        :class="isOpen ? 'rotate-180' : 'rotate-0'"
      />
    </button>

    <div
      class="grid transition-all duration-300 ease-in-out"
      :class="isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
    >
      <div class="overflow-hidden">
        <NuxtLink
          v-for="child in items"
          :key="child.to"
          :to="child.to"
          class="flex items-center gap-3 rounded-lg px-3 py-1 pl-6 text-sm text-gray-700"
          @click="handleChildClick"
        >
          <Icon
            :name="child.icon"
            class="text-gray-400"
          />
          {{ child.label }}
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
