<template>
  <section
    id="personal-data"
    aria-labelledby="home-title"
    data-cy="home-description"
    class="home-description card"
  >
    <NuxtImg
      class="home-description__image"
      data-cy="home-description-image"
      src="/img/andres-front-programador.webp"
      :alt="$t('common.images.dataBodyImage')"
      sizes="220px sm:180px md:240px lg:250px xl:350px"
      densities="1x 2x"
      width="175"
      height="175"
      fetchpriority="high"
    />
    <article class="home-description__data" data-cy="home-description-data">
      <h1
        id="home-title"
        class="home-description__title is-title"
        data-cy="home-description-data-title"
      >
        {{ $t('views.home.homeDescription.title') }}
      </h1>
      <p class="home-description__subtitle is-subtitle" data-cy="home-description-data-subtitle">
        {{ $t('views.home.homeDescription.subtitle') }}
      </p>

      <ContactLinks />
    </article>
  </section>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/mixins/all' as mixins;

// Styles
.home-description {
  display: flex;
  max-width: min(max-content, 100%);
  flex-direction: column;
  align-items: center;
  overflow-wrap: anywhere;

  @include mixins.desktop {
    flex-direction: row;
  }

  &__data {
    margin-top: var(--space-4);
    align-self: start;

    @include mixins.desktop {
      margin-top: 0;
      padding: 0 var(--space-6);
    }
  }

  &__image {
    z-index: 2;
    border-radius: 50%;
    box-shadow: var(--shadow-lg);
  }
}
</style>
