<script lang="ts" setup>
const i18n = useI18n()

useSeoMeta({
  title: i18n.t('views.home.seo.title'),
  ogTitle: i18n.t('views.home.seo.title'),
  description: i18n.t('views.home.seo.description'),
  ogDescription: i18n.t('views.home.seo.description'),
})

useHead({
  meta: [{ name: 'keywords', content: i18n.t('views.home.seo.keywords') }],
})

useSchemaOrg([
  defineWebSite({
    name: i18n.t('views.home.seo.title'),
  }),
  defineWebPage(),
])
</script>

<template>
  <div class="home">
    <ProfileIntro />
    <ExperienceList />
    <ProjectList />
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/mixins/all' as mixins;

.home {
  padding: 55px 150px 0;
  display: flex;
  flex-direction: column;

  @include mixins.tablet {
    padding: 55px 55px 0;
    justify-content: center;
  }

  @include mixins.mobile {
    padding: 55px 15px 0;
    justify-content: center;
  }
}
</style>
