<script setup lang="ts">
const { locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const targetLocale = computed(() => (locale.value === 'es' ? 'en' : 'es'))
</script>

<template>
  <NuxtLink
    :to="withTrailingSlash(switchLocalePath(targetLocale))"
    :lang="targetLocale"
    :hreflang="targetLocale"
    class="button button-translations"
    data-cy="button-translation"
  >
    <span>{{ targetLocale }}</span>
    <span class="visually-hidden"> {{ $t(`common.languages.${targetLocale}`) }}</span>
  </NuxtLink>
</template>

<style lang="scss" scoped>
.button-translations {
  position: absolute;
  top: 12px;
  right: 20px;
  z-index: 20;
  text-transform: uppercase;
}
</style>
