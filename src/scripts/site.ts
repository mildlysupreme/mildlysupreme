declare global {
  interface Window {
    // Defined in the head of Base.astro, where it runs before the first paint.
    setTheme: (theme: string) => void
    siteReady?: boolean
  }
}

const root = document.documentElement
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

// Theme button: the other theme opens up as a circle from the button.
const button = document.querySelector<HTMLButtonElement>('.theme')
let latest: ViewTransition | undefined

button?.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light'
  const apply = () => window.setTheme(next)

  try {
    localStorage.setItem('theme', next)
  } catch {}

  if (calm || !document.startViewTransition) return apply()

  const box = button.getBoundingClientRect()
  const x = box.left + box.width / 2
  const y = box.top + box.height / 2
  const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

  root.classList.add('switching')
  const change = document.startViewTransition(apply)
  latest = change
  change.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
        {
          duration: 700,
          easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      )
    )
    .catch(() => {})
  change.finished.finally(() => {
    if (latest === change) root.classList.remove('switching')
  })
})

// Menu on phones. The styles and the stagger are in global.css.
const toggle = document.querySelector<HTMLButtonElement>('.menu')
const behind = document.querySelectorAll<HTMLElement>('main, .foot')

const setMenu = (open: boolean) => {
  root.classList.toggle('menu-open', open)
  toggle?.setAttribute('aria-expanded', String(open))
  behind.forEach((part) => {
    part.inert = open
    part.style.visibility = ''
  })
}

toggle?.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')))
// Contact and, on the homepage, Work don't leave the page.
document.querySelectorAll<HTMLAnchorElement>('#nav a').forEach((link) => {
  if (link.hash && link.pathname !== location.pathname) return
  if (link.hash || link.protocol === 'mailto:') link.addEventListener('click', () => setMenu(false))
})
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !root.classList.contains('menu-open')) return
  setMenu(false)
  toggle?.focus()
})
// Going to another page: the old one is out of sight when the menu lifts.
addEventListener('pageswap', () => {
  if (!root.classList.contains('menu-open')) return
  behind.forEach((part) => (part.style.visibility = 'hidden'))
})
// Turning the phone, or coming back with the back button, never finds it open.
matchMedia('(max-width: 809px)').addEventListener('change', () => setMenu(false))
addEventListener('pagehide', () => setMenu(false))

// Reveals. Things that scroll into view together arrive as one wave: the gaps
// get shorter, and a long list never keeps its last row waiting.
if (root.classList.contains('reveals')) {
  const delays = [0, 80, 150, 210, 260, 300, 330, 350, 370, 390]
  const observer = new IntersectionObserver(
    (entries) => {
      let step = 0
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        const item = target as HTMLElement
        if (!item.matches('.row, .case, .photo, .clock, .foot')) {
          item.style.setProperty('--delay', `${delays[Math.min(step++, delays.length - 1)]}ms`)
        }
        item.classList.add('in')
        observer.unobserve(item)
      }
    },
    { rootMargin: '0px 0px -7% 0px' }
  )
  document
    .querySelectorAll('[data-reveal], .prose > :not(h1), .row, .case, .photo, .clock, .foot')
    .forEach((item) => observer.observe(item))
}

window.siteReady = true

// The ticker slows down under the pointer instead of stopping dead.
const ticker = document.querySelector('.strip ul')
const run = ticker?.getAnimations()[0]

if (ticker && run && matchMedia('(hover: hover)').matches) {
  let goal = 1
  let moving = false
  const ease = () => {
    run.playbackRate += (goal - run.playbackRate) * 0.08
    moving = Math.abs(goal - run.playbackRate) > 0.01
    if (moving) requestAnimationFrame(ease)
    else run.playbackRate = goal
  }
  const head = (rate: number) => () => {
    goal = rate
    if (!moving) ease()
  }
  ticker.addEventListener('pointerenter', head(0.2))
  ticker.addEventListener('pointerleave', head(1))
}
