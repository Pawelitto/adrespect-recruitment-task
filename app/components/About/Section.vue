<script setup lang="ts">
const { target, isVisible } = useScrollReveal(0.5)
</script>

<template>
  <section
    ref="target"
    class="relative w-full overflow-hidden bg-primary"
  >
    <div class="flex flex-col lg:flex-row items-stretch lg:gap-16">
      <div
        class="hidden lg:block lg:w-[45%] xl:w-[48%] shrink-0"
        aria-hidden="true"
      />

      <div
        class="relative z-10 flex-1 flex flex-col items-start gap-[72px] px-4 py-16 lg:pl-24 lg:pr-24 lg:py-28 lg:min-h-[737px] lg:justify-center"
      >
        <div class="flex flex-col gap-4">
          <Transition
            mode="out-in"
            enter-active-class="transition duration-300 ease-out delay-0"
            enter-from-class="opacity-0 translate-y-2"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition duration-200 ease-in"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-2"
          >
            <h3
              v-if="isVisible"
              class="font-sans text-xs tracking-[-0.01em] font-normal leading-normal text-surface"
            >
              O firmie
            </h3>
          </Transition>

          <div class="flex flex-col items-start gap-10">
            <Transition
              mode="out-in"
              enter-active-class="transition duration-300 ease-out delay-200"
              enter-from-class="opacity-0 translate-y-2"
              enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition duration-200 ease-in"
              leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 -translate-y-2"
            >
              <p
                v-if="isVisible"
                class="font-heading text-5xl font-medium leading-[1.15] text-surface"
              >
                <span class="tracking-[-0.03em]">Tworzymy</span><br>
                <span class="tracking-[-0.03em]">z </span><i class="font-sans font-medium tracking-normal">pasją</i>
              </p>
            </Transition>

            <Transition
              mode="out-in"
              enter-active-class="transition duration-300 ease-out delay-400"
              enter-from-class="opacity-0 translate-y-2"
              enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition duration-200 ease-in"
              leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 -translate-y-2"
            >
              <p
                v-if="isVisible"
                class="font-sans text-surface text-base leading-[1.5] tracking-[-0.16px] max-w-xl"
              >
                Każdy projekt to nowe wyzwanie. Dlatego nasz zespół tworzą wykwalifikowani projektanci oraz architekci, których zadaniem jest rozpoznanie i realizacja potrzeb każdego Klienta. Nasza specjalizacja to przestrzenie nowoczesne, które charakteryzuje minimalizm, geometria i elegancka prostota. Tworzymy ogrody małoobsługowe, dostosowane do współczesnego trybu życia.
              </p>
            </Transition>
          </div>

          <NuxtImg
            src="/images/about/about.webp"
            alt="O firmie giard design"
            :width="688"
            :height="720"
            loading="lazy"
            class="block lg:hidden w-full h-[320px] object-cover rounded-2xl"
          />
        </div>

        <Transition
          mode="out-in"
          enter-active-class="transition duration-300 ease-out delay-500"
          enter-from-class="opacity-0 translate-y-2"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-200 ease-in"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-2"
        >
          <NuxtLink
            v-if="isVisible"
            to="/"
            class="flex items-center gap-2.5 px-[22px] pt-3 pb-[14px] ring-1 ring-surface text-surface rounded-[200px] font-sans font-normal leading-[1.5] hover:bg-surface hover:text-primary transition-colors duration-200"
          >
            Poznaj nas bliżej
            <Icon
              name="i-heroicons-arrow-right"
              size="16"
            />
          </NuxtLink>
        </Transition>
      </div>
    </div>

    <HeroImage
      src="images/about/about.webp"
      alt="O firmie giard design"
      side="left"
    />
  </section>
</template>
