export interface NavLink {
  label: string
  to: string
  /** Optional small label shown next to the link, e.g. "Soon" */
  badge?: string
}

/** Main site navigation, shared by the desktop navbar and the mobile menu. */
export const navLinks: NavLink[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Tech Stack', to: '/tech-stack' },
  { label: 'Projects', to: '/projects', badge: 'Soon' },
  { label: 'Certificates', to: '/certificates' },
  { label: 'Contact', to: '/contact' }
]
