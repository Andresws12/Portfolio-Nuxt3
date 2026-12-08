const FILES = {
  es: { href: '/AndresHernandezCurriculum.pdf', fileName: 'Andres_Hernandez_CV_ES.pdf' },
  en: { href: '/AndresHernandezCurriculumENG.pdf', fileName: 'Andres_Hernandez_CV_EN.pdf' },
}

/** CV in the active language: the PDF printed from `cv/<locale>.html` (`pnpm cv`) and the name it is saved with. */
export function useCv() {
  const { locale } = useI18n()
  return computed(() => (locale.value === 'es' ? FILES.es : FILES.en))
}
