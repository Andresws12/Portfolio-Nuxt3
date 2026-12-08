<template>
  <section id="personal-data" aria-labelledby="home-title" class="profile-intro">
    <div class="profile-intro__name tile enter">
      <div class="profile-intro__greeting">
        <NuxtImg
          class="profile-intro__avatar"
          src="/img/andres-front-programador.webp"
          :alt="$t('common.images.dataBodyImage')"
          densities="1x 2x"
          width="56"
          height="56"
        />
        <p class="badge profile-intro__hello">{{ $t('views.home.homeDescription.greeting') }}</p>
      </div>
      <h1 id="home-title" class="profile-intro__title">
        {{ $t('views.home.homeDescription.givenName') }}
        <span class="profile-intro__family-name">
          {{ $t('views.home.homeDescription.familyName') }}
        </span>
      </h1>
      <p class="profile-intro__role">{{ $t('views.home.homeDescription.subtitle') }}</p>
      <p class="profile-intro__summary">{{ $t('views.home.homeDescription.summary') }}</p>
      <ContactLinks />
    </div>
    <HeroStage class="profile-intro__stage" />
    <ProfileFacts class="profile-intro__facts enter" />
  </section>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/mixins/all' as mixins;

// Hero: a bento of tiles on the left, the character standing free on the right.
.profile-intro {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-4);

  @include mixins.wide {
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
    gap: var(--space-5);
  }

  &__name {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    padding-block: var(--space-6);
  }

  @include mixins.wide {
    &__stage {
      grid-column: 2;
      grid-row: 1 / span 2;
    }
  }

  &__facts {
    --i: 1;
  }

  &__greeting {
    display: flex;
    gap: var(--space-3);
    align-items: center;
  }

  &__avatar {
    border: 2px solid var(--color-accent);
    border-radius: 50%;
    object-fit: cover;
  }

  &__hello {
    align-self: center;
    padding-block: var(--space-1);
    padding-inline: var(--space-4);
  }

  &__title {
    font-size: var(--font-size-hero);
    font-weight: 800;
    letter-spacing: var(--tracking-hero);
  }

  &__family-name {
    display: block;
    color: var(--color-text-muted);
    font-weight: 250;
  }

  &__role {
    color: var(--color-support);
    font-family: var(--font-display), var(--font-fallback);
    font-size: var(--font-size-lead);
    font-weight: 600;
  }

  &__summary {
    max-inline-size: 60ch;
  }
}
</style>
