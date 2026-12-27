declare global {
  interface Window {
    // Defined in the head of Base.astro, where they run before the first paint.
    setTheme: (theme?: string) => void
    isDark: () => boolean
  }
}

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

// Theme button. Picking what the system already uses goes back to following it.
document.querySelector('.theme')?.addEventListener('click', () => {
  const next = window.isDark() ? 'light' : 'dark'
  const system = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  const apply = () => window.setTheme(next === system ? undefined : next)

  try {
    if (next === system) localStorage.removeItem('theme')
    else localStorage.setItem('theme', next)
  } catch {}

  if (calm || !document.startViewTransition) return apply()
  // Cross-fade the page as one picture instead of every panel by itself.
  const root = document.documentElement
  root.classList.add('switching')
  document.startViewTransition(apply).finished.finally(() => root.classList.remove('switching'))
})

// Reveals. Things that scroll into view together arrive as one wave: the gaps
// get shorter, and a long list never keeps its last row waiting. Without this
// script nothing is hidden in the first place.
if (!calm) {
  const delays = [0, 80, 150, 210, 260, 300, 330, 350]
  const observer = new IntersectionObserver(
    (entries) => {
      let step = 0
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        const item = target as HTMLElement
        if (item.hasAttribute('data-reveal')) {
          item.style.setProperty('--delay', `${delays[Math.min(step++, delays.length - 1)]}ms`)
        }
        item.classList.add('in')
        observer.unobserve(item)
      }
    },
    { rootMargin: '0px 0px -6% 0px' }
  )
  document.querySelectorAll('[data-reveal], .section').forEach((item) => observer.observe(item))
  document.documentElement.classList.add('reveals')
}

export {}
