<script setup lang="ts">
const { images } = useProjects()

const pageSize = 9
const step = 6
const visibleCount = ref(pageSize)

const visibleImages = computed(() => images.slice(0, visibleCount.value))
const hasMore = computed(() => visibleCount.value < images.length)

function loadMore() {
  visibleCount.value = Math.min(visibleCount.value + step, images.length)
}

const activeIndex = ref<number | null>(null)
</script>

<template>
  <section class="flex flex-col gap-24 pt-[120px] pb-11 bg-accent">
    <div class="max-w-7xl w-full mx-auto px-4 lg:px-0 flex flex-col items-start gap-4">
      <h3 class="font-sans text-xs tracking-[-0.01em] font-normal leading-normal text-primary">
        Realizacje
      </h3>
      <p class="text-5xl">
        <span class="font-heading tracking-[-0.03em]">Nasze </span>
        <span class="font-sans italic">projekty</span>
      </p>
    </div>

    <div class="relative max-w-7xl w-full mx-auto px-4 lg:px-0">
      <ClientOnly>
        <ProjectsGrid
          :images="visibleImages"
          @select="(index) => activeIndex = index"
        />

        <template #fallback>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              v-for="n in pageSize"
              :key="n"
              class="aspect-[4/3] rounded-2xl bg-black/5 animate-pulse"
            />
          </div>
        </template>
      </ClientOnly>

      <ProjectsExpandButton
        v-if="hasMore"
        @expand="loadMore"
      />
    </div>

    <ProjectsLightbox
      v-model:active-index="activeIndex"
      :images="visibleImages"
    />
  </section>
</template>
