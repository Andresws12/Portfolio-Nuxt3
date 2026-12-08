export function useMotion() {
  const paused = useState<boolean>('motion-paused', () => false)

  const toggleMotion = () => {
    paused.value = !paused.value
  }

  return { paused, toggleMotion }
}
