export interface SocialLink {
  label: string
  href: string
}

/** Personal details, taken from the original HTML portfolio. */
export const profile = {
  firstName: 'Yshin',
  middleName: 'Iris',
  lastName: 'Jimenez',
  role: 'Aspiring Software Engineer',
  intro:
    'I enjoy combining creativity with technology to build web experiences that are both functional and beautiful.',
  portrait: {
    src: '/images/profile/portrait-casual.webp',
    alt: 'Portrait of Yshin Iris Jimenez',
    width: 900,
    height: 1100
  }
}

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/yshiniris' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yshin-jimenez-4721653a3/' }
]
