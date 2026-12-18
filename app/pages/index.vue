<script lang="ts" setup>
const { t } = useI18n()
const identityId = new URL('/#identity', useSiteConfig().url).href
const { buildTime } = useRuntimeConfig().public
const { years } = useExperience()

usePageSeo({
  title: () => t('views.home.seo.title'),
  description: () => t('views.home.seo.description', { years }),
  type: 'profile',
})

useSchemaOrg([
  defineWebSite({ name: () => t('common.seo.author') }),
  defineWebPage({
    '@type': 'ProfilePage',
    mainEntity: { '@id': identityId },
    dateModified: buildTime,
  }),
])
</script>

<template>
  <div class="home">
    <ProfileIntro />
    <ExperienceList />
    <BlogTeaser />
    <ProjectList />
  </div>
</template>
