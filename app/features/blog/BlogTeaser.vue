<script lang="ts" setup>
const LATEST = 2
const { posts, blogPath } = useBlog()
const latest = computed(() => posts.value.slice(0, LATEST))
</script>

<template>
  <section v-if="latest.length" aria-labelledby="blog-title" class="home-section">
    <div class="home-section__head">
      <h2 id="blog-title">{{ $t('views.blog.latest') }}</h2>
      <NuxtLink :to="blogPath">{{ $t('views.blog.allPosts') }}</NuxtLink>
    </div>
    <PostList :posts="latest" :level="3" />
  </section>
</template>
