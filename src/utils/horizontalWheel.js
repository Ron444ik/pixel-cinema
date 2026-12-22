// Let ordinary vertical scrolling and browser zoom pass through.
export function horizontalWheel(element, step) {
  let distance = 0
  let previous = -Infinity
  let lastStep = -Infinity

  function onWheel(event) {
    if (event.ctrlKey || event.metaKey) return
    const dx = event.deltaX || (event.shiftKey ? event.deltaY : 0)
    if (!dx || (!event.shiftKey && Math.abs(dx) <= Math.abs(event.deltaY))) return
    event.preventDefault()
    const now = event.timeStamp
    if (now - previous > 150 || dx * distance < 0) distance = 0
    previous = now
    if (now - lastStep < 450) return
    distance += event.deltaMode ? Math.sign(dx) * 32 : dx
    if (Math.abs(distance) < 24) return
    step(Math.sign(distance))
    lastStep = now
    distance = 0
  }

  element.addEventListener('wheel', onWheel, { passive: false })
  return () => element.removeEventListener('wheel', onWheel)
}
