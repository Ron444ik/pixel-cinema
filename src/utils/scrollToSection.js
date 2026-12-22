export function scrollToSection(id) {
  const target = document.getElementById(id)
  if (!target) return

  // AOS translates sections before they enter the viewport. Use layout coordinates.
  let top = 0
  for (let node = target; node; node = node.offsetParent) top += node.offsetTop
  const header = document.querySelector('.navbar')
  const inset = header ? header.offsetTop + header.offsetHeight : 0
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
  window.scrollTo({
    top: Math.max(0, top - (margin || inset)),
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
}
