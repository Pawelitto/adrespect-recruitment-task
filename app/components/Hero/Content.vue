<script setup lang="ts">
defineProps<{
  slide: HeroSlide
}>()
</script>

<template>
  <div class="flex flex-col gap-[72px] max-w-[599px] py-12 lg:py-36">
    <div class="flex flex-col gap-11">
      <Transition
        appear
        mode="out-in"
        enter-active-class="transition duration-300 ease-out delay-0"
        enter-from-class="opacity-0 translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <h1
          :key="slide.id"
          class="font-heading text-6xl font-medium leading-[70px] text-left"
        >
          <template
            v-for="(line, index) in slide.titleLines"
            :key="line"
          >
            {{ line }}<br v-if="index < slide.titleLines.length - 1">
          </template>
        </h1>
      </Transition>

      <Transition
        appear
        mode="out-in"
        enter-active-class="transition duration-300 ease-out delay-200"
        enter-from-class="opacity-0 translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <h2
          :key="slide.id"
          class="font-sans font-normal text-left max-w-[489px]"
        >
          {{ slide.description }}
        </h2>
      </Transition>
    </div>

    <Transition
      appear
      mode="out-in"
      enter-active-class="transition duration-300 ease-out delay-300"
      enter-from-class="opacity-0 translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        :key="slide.id"
        class="flex flex-col items-start lg:flex-row lg:items-center justify-start gap-4 lg:gap-9"
      >
        <button class="px-6 pt-3 pb-[14px] bg-primary text-white hover:bg-transparent hover:text-primary hover:ring-1 hover:ring-primary rounded-[200px] font-sans text-center font-light leading-[150%] hover:cursor-pointer transition-colors duration-200">
          Skontaktuj się z nami
        </button>
        <button class="flex items-center gap-2 justify-between px-[22px] pt-3 pb-[14px] ring-1 ring-primary text-primary hover:bg-primary hover:text-white rounded-[200px] font-sans text-center font-light leading-[150%] hover:cursor-pointer transition-colors duration-200">
          Zobacz nasze realizacje
          <Icon
            name="i-heroicons-arrow-down"
            size="16"
          />
        </button>
      </div>
    </Transition>
  </div>
</template>
