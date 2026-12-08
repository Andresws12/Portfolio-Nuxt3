<script lang="ts" setup>
const route = useRoute()
const { findWork } = useWorks()

const work = computed(() => findWork(String(route.params.slug)))

if (!work.value) {
  throw createError({ statusCode: 404, statusMessage: 'Not Found', fatal: true })
}

useSeoMeta({
  title: () => work.value?.seo.title,
  ogTitle: () => work.value?.seo.title,
  description: () => work.value?.seo.description,
  ogDescription: () => work.value?.seo.description,
})

useHead({ meta: [{ name: 'keywords', content: () => work.value?.seo.keywords }] })

useSchemaOrg([defineWebSite({ name: () => work.value?.seo.title }), defineWebPage()])
</script>

<template>
  <WorkDetail
    v-if="work"
    :name="work.name"
    :role="work.role"
    :period="work.period"
    :logo="work.logo"
    :logo-alt="work.logoAlt"
    :technologies="work.technologies"
  >
    <h2 class="work-page__title">{{ work.pageTitle }}</h2>
    <p>{{ work.intro }}</p>
    <h3 class="work-page__subtitle">{{ work.projectsHeading }}</h3>
    <ul>
      <li v-for="highlight in work.highlights" :key="highlight.key">
        <strong>{{ highlight.title }}</strong>
        {{ highlight.text }}
      </li>
    </ul>
  </WorkDetail>
</template>

<style lang="scss" scoped>
.work-page {
  &__title {
    margin-block: 1em;
    font-size: 1.17em;
  }

  &__subtitle {
    margin-block: 1.33em;
    font-size: 1em;
  }
}
</style>
