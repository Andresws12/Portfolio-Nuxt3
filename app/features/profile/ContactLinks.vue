<script lang="ts" setup>
const { locale } = useI18n()

const cvDownload = computed(() => {
  return locale.value === 'es'
    ? '/AndresHernandezCurriculum.pdf'
    : '/AndresHernandezCurriculumENG.pdf'
})
</script>

<template>
  <p class="contact-buttons" data-cy="button-contact">
    <a
      id="gitHub"
      target="_blank"
      rel="me noopener"
      href="https://github.com/Andresws12"
      :title="$t('common.images.dataGithubImage')"
      :aria-label="$t('common.ariaLabel.ariaLabelGithub')"
      data-cy="button-contact-github"
    >
      <NuxtImg
        src="/img/github.svg"
        :alt="$t('common.images.dataGithubImage')"
        class="contact-buttons__icon"
        quality="100"
        height="25"
        width="25"
        densities="x1 x2"
        loading="lazy"
      />
    </a>
    <a
      id="linkedIn"
      target="_blank"
      rel="me noopener"
      href="https://www.linkedin.com/in/andreshernandez1995/"
      :title="$t('common.images.dataLinkedinImage')"
      :aria-label="$t('common.ariaLabel.ariaLabelLinkedin')"
      data-cy="button-contact-linkedin"
    >
      <NuxtImg
        class="contact-buttons__icon"
        src="/img/linkedin.svg"
        :alt="$t('common.images.dataLinkedinImage')"
        quality="100"
        height="25"
        width="25"
        densities="x1 x2"
        loading="lazy"
      />
    </a>
    <a
      id="gmail"
      target="_blank"
      rel="noopener"
      href="mailto:andreshernandez12.1995@gmail.com"
      :title="$t('common.images.dataGmailImage')"
      :aria-label="$t('common.ariaLabel.ariaLabelGmail')"
      data-cy="button-contact-gmail"
    >
      <NuxtImg
        class="contact-buttons__icon"
        src="/img/gmail.svg"
        :alt="$t('common.images.dataGmailImage')"
        quality="100"
        height="25"
        width="33"
        densities="x1 x2"
        loading="lazy"
      />
    </a>
    <a
      id="curriculum"
      target="_blank"
      rel="noopener noreferrer"
      :href="cvDownload"
      download
      data-cy="button-contact-cv"
    >
      <NuxtImg
        class="contact-buttons__icon"
        src="/img/cv.svg"
        :alt="$t('common.images.dataCurriculumImage')"
        quality="100"
        height="25"
        width="33"
        densities="x1 x2"
        loading="lazy"
      />
    </a>
  </p>
</template>

<style lang="scss" scoped>
.contact-buttons {
  display: flex;
  flex-wrap: wrap;

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-inline-size: var(--target-size);
    min-block-size: var(--target-size);
  }
}
</style>
