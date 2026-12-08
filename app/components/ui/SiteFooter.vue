<script lang="ts" setup>
const cv = useCv()
const cvPath = withTrailingSlash(useLocalePath()('/cv'))
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer__content wrap">
      <p>{{ $t('common.footer.thanks') }}</p>
      <div class="site-footer__links">
        <NuxtLink :to="cvPath">{{ $t('common.viewCv') }}</NuxtLink>
        <a class="button is-solid" :href="cv.href" :download="cv.fileName">{{
          $t('common.downloadCv')
        }}</a>
      </div>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
.site-footer {
  margin-block: var(--space-7) var(--space-6);

  &__content {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-4);
    align-items: center;
    justify-content: space-between;
    padding-block-start: var(--space-5);
    border-block-start: var(--border-width) solid var(--color-tile-line);
  }

  &__links {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-4);
    align-items: center;
  }
}
</style>
