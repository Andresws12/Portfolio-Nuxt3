/** Path of the CV in the active language. */
export function useCv() {
  const { locale } = useI18n()
  return computed(() =>
    locale.value === 'es' ? '/AndresHernandezCurriculum.pdf' : '/AndresHernandezCurriculumENG.pdf',
  )
}
