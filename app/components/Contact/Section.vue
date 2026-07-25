<template>
  <section class="w-full bg-surface py-[60px] flex justify-center items-center px-4 lg:px-0">
    <div class="flex flex-col gap-10 lg:flex-row lg:items-end lg:gap-[64px] w-full lg:w-[1040px] bg-primary px-6 py-12 lg:px-[110px] lg:py-[120px] rounded-2xl lg:rounded-none">
      <p class="text-surface">
        <span class="font-heading text-[28px] lg:text-[40px] leading-[1.2] tracking-[-1.5px] lg:tracking-[-2px] font-normal">
          Zostańmy w kontakcie!<br>
          Znajdziesz nas na
        </span>
        <span class="font-sans text-[28px] lg:text-[40px] italic leading-[1.2] tracking-[0.5px] lg:tracking-[1px] font-medium"> Instagramie</span>
        <span class="font-heading text-[28px] lg:text-[40px] leading-[1.2] tracking-[-1.5px] lg:tracking-[-2px] font-normal">.</span>
      </p>
      <div class="flex flex-row lg:flex-col items-center lg:items-start gap-4 lg:gap-6 lg:shrink-0">
        <p class="text-surface font-normal font-sans text-sm lg:text-base leading-[1.5] tracking-[-0.16px]">
          Śledź nasze<br class="hidden lg:block">najnowsze realizacje!
        </p>
        <NuxtLink
          to="/"
          class="shrink-0 px-6 pt-2.5 pb-3 leading-[1.5] font-sans text-primary bg-surface rounded-full font-normal text-sm lg:text-base"
        >
          Instagram
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
