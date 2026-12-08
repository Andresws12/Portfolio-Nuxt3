<script lang="ts" setup>
const cv = useCv()

const links = [
  {
    id: 'gitHub',
    href: 'https://github.com/Andresws12',
    external: true,
    icon: '/img/github.svg',
    label: 'common.ariaLabel.ariaLabelGithub',
  },
  {
    id: 'linkedIn',
    href: 'https://www.linkedin.com/in/andreshernandez1995/',
    external: true,
    icon: '/img/linkedin.svg',
    label: 'common.ariaLabel.ariaLabelLinkedin',
  },
  {
    id: 'gmail',
    href: 'mailto:andreshernandez12.1995@gmail.com',
    icon: '/img/gmail.svg',
    label: 'common.ariaLabel.ariaLabelGmail',
  },
]
</script>

<template>
  <ul class="contact-links plain-list" :aria-label="$t('common.ariaLabel.contact')">
    <li v-for="link in links" :key="link.id">
      <a
        :id="link.id"
        class="contact-links__link"
        :href="link.href"
        :target="link.external ? '_blank' : undefined"
        :rel="link.external ? 'me noopener' : undefined"
      >
        <img
          class="contact-links__icon"
          :src="link.icon"
          :alt="link.external ? `${$t(link.label)} ${$t('common.newTab')}` : $t(link.label)"
          width="24"
          height="24"
        />
      </a>
    </li>
    <li>
      <a id="curriculum" class="button is-solid" :href="cv.href" :download="cv.fileName">
        {{ $t('common.downloadCv') }}
      </a>
    </li>
  </ul>
</template>

<style lang="scss" scoped>
.contact-links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  align-items: center;

  &__link {
    display: grid;
    inline-size: var(--target-size);
    block-size: var(--target-size);
    place-items: center;
    border-radius: 50%;
    transition: translate var(--motion-base) var(--ease-bounce);

    &:hover {
      translate: 0 var(--lift-sm);
    }
  }

  &__icon {
    object-fit: contain;
  }
}
</style>
