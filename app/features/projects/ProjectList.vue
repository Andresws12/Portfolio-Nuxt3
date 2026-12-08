<script lang="ts" setup>
const { t } = useI18n()

const testProjects = computed(() => [
  {
    id: 'pokemon',
    link: 'https://pokemon-next-base.andres-hernandez.com/',
    title: t('views.home.homeTestProjects.projects.pokemon.title'),
    description: t('views.home.homeTestProjects.projects.pokemon.description'),
    imageSource: 'img/projects/pokemon.webp',
  },
  {
    id: 'dragonball',
    link: 'https://dragonball-next-modern.vercel.app/',
    title: t('views.home.homeTestProjects.projects.dragonball.title'),
    description: t('views.home.homeTestProjects.projects.dragonball.description'),
    imageSource: 'img/projects/dragonball.webp',
  },
  {
    id: 'asafe',
    link: 'https://a-safe-dashboard.vercel.app/',
    title: t('views.home.homeTestProjects.projects.asafe.title'),
    description: t('views.home.homeTestProjects.projects.asafe.description'),
    imageSource: 'img/projects/asafe.webp',
  },
  {
    id: 'factorial',
    link: 'https://factorial.andres-hernandez.com',
    title: t('views.home.homeTestProjects.projects.factorial.title'),
    description: t('views.home.homeTestProjects.projects.factorial.description'),
    imageSource: 'img/projects/Bike.webp',
  },
  {
    id: 'iskaypet',
    link: 'https://iskaypet.andres-hernandez.com',
    title: t('views.home.homeTestProjects.projects.iskaypet.title'),
    description: t('views.home.homeTestProjects.projects.iskaypet.description'),
    imageSource: 'img/projects/Todos.webp',
  },
  {
    id: 'bjumper',
    link: 'https://bjumper.andres-hernandez.com',
    title: t('views.home.homeTestProjects.projects.bjumper.title'),
    description: t('views.home.homeTestProjects.projects.bjumper.description'),
    imageSource: 'img/projects/GithubUsers.webp',
  },
  {
    id: 'mayoral',
    link: 'https://mayoral.andres-hernandez.com',
    title: t('views.home.homeTestProjects.projects.mayoral.title'),
    description: t('views.home.homeTestProjects.projects.mayoral.description'),
    imageSource: 'img/projects/Vacations.webp',
  },
  {
    id: 'Patterson',
    link: 'https://patterson.andres-hernandez.com',
    title: t('views.home.homeTestProjects.projects.Patterson.title'),
    description: t('views.home.homeTestProjects.projects.Patterson.description'),
    imageSource: 'img/projects/Stores.webp',
  },
  {
    id: 'acciona',
    link: 'https://acciona.andres-hernandez.com',
    title: t('views.home.homeTestProjects.projects.acciona.title'),
    description: t('views.home.homeTestProjects.projects.acciona.description'),
    imageSource: 'img/projects/Users.webp',
  },
  {
    id: 'cloudappi',
    link: 'https://cloudappi.andres-hernandez.com',
    title: t('views.home.homeTestProjects.projects.cloudappi.title'),
    description: t('views.home.homeTestProjects.projects.cloudappi.description'),
    imageSource: 'img/projects/UsersTable.webp',
  },
  {
    id: 'azertiumit',
    link: 'https://azertiumit.andres-hernandez.com',
    title: t('views.home.homeTestProjects.projects.azertiumit.title'),
    description: t('views.home.homeTestProjects.projects.azertiumit.description'),
    imageSource: 'img/projects/GithubProjects.webp',
  },
])
</script>

<template>
  <section id="projects-data" aria-labelledby="projects-title" class="project-list">
    <h2 id="projects-title" class="project-list__title is-subtitle is-strong">
      {{ t('views.home.homeTestProjects.title') }}
    </h2>
    <div class="project-list__container-cards">
      <ProjectCard
        v-for="project in testProjects"
        :key="project.id"
        :title="project.title"
        :description="project.description"
        :link="project.link"
        :image-source="project.imageSource"
      />
    </div>
  </section>
</template>

<style lang="scss" scoped>
.project-list {
  &__title {
    margin: var(--space-5);
  }

  &__container-cards {
    flex-wrap: wrap;
    display: flex;
    gap: var(--space-4);
  }
}
</style>
