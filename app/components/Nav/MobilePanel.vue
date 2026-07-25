<script setup lang="ts">
defineProps<{
  offerItems: NavOfferItem[]
  navLinks: NavLinkItem[]
}>()

const isOpen = defineModel<boolean>({ required: true })

const close = (): void => {
  isOpen.value = false
}
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0 -translate-y-4"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 -translate-y-4"
  >
    <div
      v-if="isOpen"
      class="absolute top-[72px] left-0 right-0 z-40 rounded-2xl bg-white shadow-xl ring-1 ring-black/5 p-4 lg:hidden"
    >
      <nav class="flex flex-col gap-1">
        <div
          class="transition-all duration-300"
          :style="{ transitionDelay: '0ms' }"
        >
          <NavOfferAccordion
            label="Oferta"
            :items="offerItems"
            @navigate="close"
          />
        </div>

        <div
          v-for="(link, index) in navLinks"
          :key="link.to"
          class="transition-all duration-300"
          :style="{ transitionDelay: `${(index + 1) * 60}ms` }"
        >
          <NuxtLink
            :to="link.to"
            class="text-base tracking-[-1%] font-sans px-3 py-3 text-black"
            @click="close"
          >
            {{ link.label }}
          </NuxtLink>
        </div>
      </nav>
    </div>
  </Transition>
</template>
