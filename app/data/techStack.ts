export interface TechItem {
  name: string
  /** What the technology is (a neutral description, not a skill level) */
  kind: string
  logo: string
}

export interface TechGroup {
  title: string
  items: TechItem[]
}

/** Technologies from the original portfolio's Tech Stack page, grouped by type. */
export const techGroups: TechGroup[] = [
  {
    title: 'Languages',
    items: [
      { name: 'HTML', kind: 'Markup', logo: '/images/tech/html.webp' },
      { name: 'CSS', kind: 'Styling', logo: '/images/tech/css.webp' },
      { name: 'JavaScript', kind: 'Scripting', logo: '/images/tech/javascript.webp' },
      { name: 'Java', kind: 'Programming', logo: '/images/tech/java.webp' }
    ]
  },
  {
    title: 'Databases',
    items: [
      { name: 'MySQL', kind: 'Relational database', logo: '/images/tech/mysql.webp' },
      { name: 'PostgreSQL', kind: 'Relational database', logo: '/images/tech/postgresql.webp' }
    ]
  },
  {
    title: 'Tools & Platforms',
    items: [
      { name: 'Git', kind: 'Version control', logo: '/images/tech/git.webp' },
      { name: 'GitHub', kind: 'Code hosting', logo: '/images/tech/github.webp' },
      { name: 'VS Code', kind: 'Code editor', logo: '/images/tech/vscode.webp' },
      { name: 'Android Studio', kind: 'Android IDE', logo: '/images/tech/android-studio.webp' }
    ]
  }
]
