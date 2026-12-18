<script lang="ts" setup>
defineProps<{
  posts: ReturnType<typeof useBlog>['posts']['value']
  level: 2 | 3
}>()
</script>

<template>
  <ul class="post-list plain-list">
    <PostCard
      v-for="post in posts"
      :key="post.id"
      :to="post.path"
      :title="post.title"
      :description="post.description"
      :date="post.date"
      :date-text="post.dateText"
      :minutes="post.minutes"
      :level="level"
    />
  </ul>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/mixins/all' as mixins;

.post-list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-4);

  @include mixins.desktop {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-5);
  }
}
</style>
