<script setup lang="ts">
const { locale } = useI18n()
const alternatePath = useAlternatePath()
const targetLocale = computed(() => (locale.value === 'es' ? 'en' : 'es'))
</script>

<template>
  <NuxtLink
    :to="alternatePath(targetLocale)"
    :lang="targetLocale"
    :hreflang="targetLocale"
    class="button language-switch"
  >
    <span class="language-switch__code">{{ targetLocale }}</span>
    <span class="visually-hidden"> {{ $t(`common.languages.${targetLocale}`) }}</span>
  </NuxtLink>
</template>

<style lang="scss" scoped>
.language-switch__code {
  text-transform: uppercase;
}
</style>
