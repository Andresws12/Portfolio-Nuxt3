<script lang="ts" setup>
import { projects } from '~/data/projects'
</script>

<template>
  <section id="projects-data" aria-labelledby="projects-title" class="home-section">
    <div class="home-section__head">
      <h2 id="projects-title">{{ $t('views.home.homeTestProjects.title') }}</h2>
    </div>
    <ul class="project-list plain-list">
      <ProjectCard
        v-for="project in projects"
        :key="project.id"
        :title="$t(`views.home.homeTestProjects.projects.${project.id}.title`)"
        :description="$t(`views.home.homeTestProjects.projects.${project.id}.description`)"
        :link="project.link"
        :image-source="`/img/projects/${project.image}.webp`"
      />
    </ul>
  </section>
</template>

<style lang="scss" scoped>
.project-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(17rem, 100%), 1fr));
  gap: var(--space-5);
}
</style>
