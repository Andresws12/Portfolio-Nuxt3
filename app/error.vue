<script lang="ts" setup>
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const localePath = useLocalePath()
const isNotFound = computed(() => props.error.statusCode === 404)

useHead({ title: () => (isNotFound.value ? '404' : String(props.error.statusCode)) })
useSeoMeta({ robots: 'noindex' })
</script>

<template>
  <NuxtLayout>
    <div class="error-page tile">
      <h1>{{ isNotFound ? $t('common.error.notFoundTitle') : $t('common.error.genericTitle') }}</h1>
      <p>{{ isNotFound ? $t('common.error.notFoundText') : $t('common.error.genericText') }}</p>
      <NuxtLink :to="localePath('/')" class="button is-solid" @click="clearError()">
        {{ $t('common.error.backHome') }}
      </NuxtLink>
    </div>
  </NuxtLayout>
</template>

<style lang="scss" scoped>
.error-page {
  display: grid;
  gap: var(--space-4);
  justify-items: center;
  margin-block-start: var(--space-7);
  padding-block: var(--space-7);
  text-align: center;
}
</style>
