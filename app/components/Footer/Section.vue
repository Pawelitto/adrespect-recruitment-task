<template>
  <footer class="w-full flex flex-col gap-16 lg:gap-[120px] py-12 px-6 lg:py-20 lg:px-64 bg-dark">
    <div class="flex flex-col gap-10 lg:gap-[62px]">
      <div class="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <NuxtImg
          src="/images/giarddesign_logo.svg"
          alt="Giard Design Logo"
          :width="115"
          :height="19"
          class="h-[19px] w-auto brightness-0 invert"
        />
        <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
          <p class="text-surface text-base tracking-[-0.16px] leading-[1.5]">
            Daj znać, co możemy dla Ciebie zrobić!
          </p>
          <NuxtLink
            to="/"
            class="self-start px-6 pt-3 pb-3.5 text-surface bg-primary rounded-full text-base leading-[1.5] whitespace-nowrap"
          >
            Skontaktuj się z nami
          </NuxtLink>
        </div>
      </div>

      <hr class="border-surface/20">

      <div class="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between text-surface text-sm tracking-[-0.14px] leading-[1.5]">
        <div class="grid grid-cols-2 gap-x-10 gap-y-3 lg:flex lg:items-center lg:gap-12">
          <NuxtLink
            to="#"
            class="hover:opacity-70 transition-opacity"
          >Kontakt</NuxtLink>
          <NuxtLink
            to="#"
            class="hover:opacity-70 transition-opacity"
          >Instagram</NuxtLink>
          <NuxtLink
            to="#"
            class="hover:opacity-70 transition-opacity"
          >Facebook</NuxtLink>
          <NuxtLink
            to="#"
            class="hover:opacity-70 transition-opacity"
          >LinkedIn</NuxtLink>
        </div>
        <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-12">
          <NuxtLink
            to="tel:000000000"
            class="hover:opacity-70 transition-opacity"
          >000-000-000</NuxtLink>
          <NuxtLink
            to="mailto:giarddesign@kontakt.pl"
            class="hover:opacity-70 transition-opacity"
          >giarddesign@kontakt.pl</NuxtLink>
        </div>
      </div>
    </div>

    <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between text-surface text-sm lg:text-base tracking-[-0.16px] leading-[1.5]">
      <p class="text-surface/60 lg:text-surface">
        Prawa zastrzeżone © 2022
      </p>
      <div class="flex items-center gap-3">
        <span class="text-surface/60">made by</span>
        <NuxtImg
          src="/images/footer_logo.webp"
          alt="adRespect"
          width="113"
          height="23"
        />
      </div>
    </div>
  </footer>
</template>
