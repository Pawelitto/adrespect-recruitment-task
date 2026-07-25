<script setup lang="ts">
const { offerItems, navLinks } = useNavItems()

const mobileOpen = ref<boolean>(false)
const searchOpen = ref<boolean>(false)

const closeAllPanels = (): void => {
  mobileOpen.value = false
  searchOpen.value = false
}

const handleSearch = (query: string): void => {
  console.log('search query:', query)
}

watch(mobileOpen, (val) => {
  document.body.style.overflow = val ? 'hidden' : ''
})

onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>

<template>
  <header class="max-w-7xl w-full mx-auto px-4 lg:px-0 relative">
    <div class="h-[72px] flex items-center justify-between">
      <NuxtLink
        to="/"
        class="shrink-0"
      >
        <NuxtImg
          src="/images/giarddesign_logo.svg"
          alt="Giard Design Logo"
          :width="115"
          :height="19"
          class="w-28"
        />
      </NuxtLink>

      <nav class="hidden lg:flex items-center gap-12 h-6">
        <NavOfferDropdown :items="offerItems" />

        <NuxtLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="text-sm tracking-[-1%] font-sans text-black hover:text-primary transition-colors duration-200"
        >
          {{ link.label }}
        </NuxtLink>

        <NavSearchDesktop @search="handleSearch" />
      </nav>

      <NavMobileControls
        v-model:menu-open="mobileOpen"
        v-model:search-open="searchOpen"
      />
    </div>

    <NavMobileBackdrop
      :show="mobileOpen || searchOpen"
      @close="closeAllPanels"
    />

    <NavSearchMobile
      v-model="searchOpen"
      @search="handleSearch"
    />

    <NavMobilePanel
      v-model="mobileOpen"
      :offer-items="offerItems"
      :nav-links="navLinks"
    />
  </header>
</template>
