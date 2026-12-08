<script lang="ts" setup>
const { t } = useI18n()
const identityId = new URL('/#identity', useSiteConfig().url).href
const { buildDate } = useRuntimeConfig().public

usePageSeo({
  title: () => t('views.home.seo.title'),
  description: () => t('views.home.seo.description'),
  type: 'profile',
})

useSchemaOrg([
  defineWebSite({ name: () => t('common.seo.author') }),
  defineWebPage({
    '@type': 'ProfilePage',
    mainEntity: { '@id': identityId },
    dateModified: buildDate,
  }),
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
