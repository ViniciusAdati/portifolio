/** Rola suavemente até uma seção (ou ao topo, se id for "top"). */
export function scrollToId(id: string, reduced: boolean) {
  const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth'
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior })
    return
  }
  document.getElementById(id)?.scrollIntoView({ behavior })
}
