<script lang="ts" setup>
const { t } = useI18n()
const identityId = new URL('/#identity', useSiteConfig().url).href
const { buildDate } = useRuntimeConfig().public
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
