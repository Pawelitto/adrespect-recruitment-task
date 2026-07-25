export function useSlider<T>(items: T[]) {
  const currentIndex = ref(0)
  const total = items.length

  const currentItem = computed(() => items[currentIndex.value] as T)

  function next() {
    currentIndex.value = (currentIndex.value + 1) % total
  }

  function prev() {
    currentIndex.value = (currentIndex.value - 1 + total) % total
  }

  function goTo(index: number) {
    currentIndex.value = Math.max(0, Math.min(index, total - 1))
  }

  return { currentIndex, currentItem, next, prev, goTo }
}
