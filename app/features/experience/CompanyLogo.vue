<script lang="ts" setup>
defineProps<{ logo: WorkLogo; alt?: string; eager?: boolean }>()
</script>

<template>
  <!-- Logos sit on the surface itself, in their own colors (no white plates). -->
  <div class="company-logo">
    <NuxtImg
      class="company-logo__image"
      :class="{ 'company-logo__image--pad': logo.padded }"
      :src="logo.src"
      :alt="alt ?? ''"
      :width="logo.width"
      :height="logo.height"
      densities="x1 x2"
      :loading="eager ? undefined : 'lazy'"
    />
  </div>
</template>

<style lang="scss" scoped>
.company-logo {
  display: flex;
  min-block-size: 4.5rem;
  align-items: center;

  &__image {
    inline-size: auto;
    block-size: auto;
    max-inline-size: min(11rem, 100%);
    max-block-size: 3.75rem;

    // The file has a wide transparent margin: drawn larger and pulled back with negative margins.
    &--pad {
      max-block-size: 8.1rem;
      margin-block: -1.8rem;
      margin-inline-start: -0.4rem;
    }
  }
}
</style>
