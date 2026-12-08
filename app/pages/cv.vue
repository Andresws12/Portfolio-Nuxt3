<script lang="ts" setup>
import en from '~~/cv/en.html?raw'
import es from '~~/cv/es.html?raw'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const cv = useCv()
const homePath = withTrailingSlash(localePath('/'))
// The CV has one source per language, the same one the PDF is printed from; it is the only text outside `locales/`.
const body = computed(() => cvBody(locale.value === 'es' ? es : en))
// A render function, not `v-html`: the template compiler marks its value as dynamic, and hydration then writes the
// same markup again, which repaints the whole document after the scripts load (a late LCP).
const CvDocument = () =>
  h('article', { class: 'cv-page__document tile enter', innerHTML: body.value })

usePageSeo({
  title: () => t('views.cv.seo.title'),
  description: () => t('views.cv.seo.description'),
})

useSchemaOrg([
  defineWebPage(),
  defineBreadcrumb({
    itemListElement: [
      { name: () => t('common.breadcrumb.home'), item: homePath },
      { name: () => t('views.cv.breadcrumb') },
    ],
  }),
])
</script>

<template>
  <div class="cv-page">
    <div class="cv-page__actions">
      <NuxtLink :to="homePath" class="button">
        <span aria-hidden="true">←</span>
        {{ $t('views.work.back') }}
      </NuxtLink>
      <a class="button is-solid" :href="cv.href" :download="cv.fileName">
        {{ $t('common.downloadCv') }}
      </a>
    </div>
    <CvDocument />
  </div>
</template>

<style lang="scss" scoped>
.cv-page {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-4);
  margin-block-start: var(--space-5);

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
    justify-content: space-between;
  }

  &__document {
    display: grid;
    gap: var(--space-2);
    overflow-wrap: anywhere;

    :deep(h1) {
      font-size: var(--font-size-title);
      font-weight: 800;
      letter-spacing: var(--tracking-title);
    }

    :deep(h2) {
      margin-block-start: var(--space-5);
      padding-block-end: var(--space-1);
      border-block-end: var(--border-width) solid var(--color-tile-line);
      font-size: var(--font-size-lead);
    }

    :deep(.org) {
      margin-block-start: var(--space-4);
      font-family: var(--font-display), var(--font-fallback);
      font-weight: 700;
    }

    :deep(.role) {
      color: var(--color-support);
      font-weight: 600;
    }

    :deep(ul) {
      display: grid;
      gap: var(--space-2);
      margin: 0;
      padding-inline-start: var(--space-5);
    }
  }
}
</style>
