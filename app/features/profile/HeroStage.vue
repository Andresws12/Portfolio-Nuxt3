<script lang="ts" setup>
const stage = ref<HTMLElement | null>(null)

// Decorative icons in a still «orbit» around the character; `depth` is their parallax.
const orbit = [
  { icon: '/img/tech/vue.svg', depth: -26, place: 'top-start' },
  { icon: '/img/tech/typescript.svg', depth: 34, place: 'middle-end' },
  { icon: '/img/tech/nuxt.svg', depth: -40, place: 'bottom-start' },
]

useParallax(stage)
</script>

<template>
  <div ref="stage" class="hero-stage">
    <StageScene />
    <span class="hero-stage__ground" />
    <div class="hero-stage__character">
      <NuxtImg
        class="hero-stage__me"
        src="/img/andres-personaje.webp"
        :alt="$t('common.images.character')"
        width="384"
        height="576"
        densities="1x 2x"
        fetchpriority="high"
      />
      <NuxtImg
        class="hero-stage__accessory hero-stage__accessory--glasses"
        src="/img/sunglases.webp"
        alt=""
        width="105"
        height="70"
        densities="1x 2x"
        loading="lazy"
      />
      <NuxtImg
        class="hero-stage__accessory hero-stage__accessory--helmet"
        src="/img/helmet.webp"
        alt=""
        width="236"
        height="157"
        densities="1x 2x"
        loading="lazy"
      />
    </div>
    <span
      v-for="(item, index) in orbit"
      :key="item.icon"
      class="hero-stage__orbit"
      :class="`hero-stage__orbit--${item.place}`"
      :style="{ '--i': index, '--depth': item.depth }"
    >
      <img :src="item.icon" alt="" width="30" height="30" />
    </span>
  </div>
</template>

<style lang="scss" scoped src="./hero-stage.scss" />
