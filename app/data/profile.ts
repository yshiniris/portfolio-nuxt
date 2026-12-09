export interface SocialLink {
  label: string
  href: string
  /** Short, human-readable version of the URL */
  handle: string
  /** What visitors will find there */
  description: string
}

export interface ImageAsset {
  src: string
  alt: string
  width: number
  height: number
}

export interface Fact {
  label: string
  value: string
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
  } satisfies ImageAsset
}

/** About page content, lightly edited from the original "About Me" page. */
export const about = {
  greeting: 'Hey there!',
  portrait: {
    src: '/images/profile/portrait-formal.webp',
    alt: 'Formal portrait of Yshin Iris Jimenez',
    width: 500,
    height: 500
  } satisfies ImageAsset,
  /** Paragraphs shown before the quote */
  story: [
    'I\'m an aspiring software engineer with a strong passion for creating engaging, unique, and visually appealing websites. Being a bit of an introvert, I find joy in expressing myself through code and design rather than words.',
    'I don\'t give up easily. When I set my mind on something, I make sure it gets done.'
  ],
  /** Paragraph shown after the quote */
  goal:
    'My professional goal is to become a full-stack web developer who builds meaningful digital products. I want to keep learning and growing in a creative, collaborative environment, and to contribute to projects that make a positive impact on people\'s lives through technology. Along the way, I\'m committed to improving my craft and earning certifications that move me toward that goal.',
  quote: 'Great design and clean code go hand in hand in building memorable web experiences.',
  facts: [
    { label: 'Role', value: 'Aspiring Software Engineer' },
    { label: 'Goal', value: 'Full-stack web developer' },
    { label: 'Approach', value: 'Creativity + technology' },
    { label: 'Growing through', value: 'Practice & certifications' }
  ] satisfies Fact[]
}

export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/yshiniris',
    handle: 'github.com/yshiniris',
    description: 'Repositories and code'
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/yshin-jimenez-4721653a3/',
    handle: 'in/yshin-jimenez',
    description: 'Professional profile'
  }
]
