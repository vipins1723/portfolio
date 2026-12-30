// Freezes the page behind a modal so scrolling past its end doesn't move the background.
export function lockPage() {
  const root = document.documentElement
  const gap = window.innerWidth - root.clientWidth // keep layout steady when the scrollbar hides
  root.classList.add('modal-open')
  if (gap > 0) root.style.paddingRight = `${gap}px`
}

export function unlockPage() {
  const root = document.documentElement
  root.classList.remove('modal-open')
  root.style.paddingRight = ''
}
