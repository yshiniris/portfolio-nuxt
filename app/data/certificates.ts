import type { ImageAsset } from './profile'

export type Issuer = 'Microsoft' | 'Cisco' | 'Saylor University'

export interface Credential {
  /** Link text, e.g. "Verify on Credly" */
  label: string
  href: string
  /** Code to enter on the verification page, when the issuer uses one */
  code?: string
}

export interface Certificate {
  slug: string
  title: string
  issuer: Issuer
  /** Who delivered the course, as printed on the certificate */
  provider: string
  /** ISO date (YYYY-MM-DD) from the certificate */
  issued: string
  image: ImageAsset
  thumbnail: string
  credential: Credential
}

const certiport = 'https://www.certiport.com/portal/pages/credentialverification.aspx'
const saylorVerify = 'https://learn.saylor.org/admin/tool/certificate/index.php'

function images(file: string, width: number, height: number, title: string) {
  return {
    image: { src: `/images/certificates/${file}`, alt: `${title} certificate`, width, height },
    thumbnail: `/images/certificates/thumbs/${file}`
  }
}

/** Details are transcribed from the certificate images themselves. */
export const certificates: Certificate[] = [
  {
    slug: 'saylor-database-systems',
    title: 'CS403: Introduction to Modern Database Systems',
    issuer: 'Saylor University',
    provider: 'Saylor University (saylor.org)',
    issued: '2026-05-05',
    ...images('saylor-database-systems.webp', 1600, 1239, 'CS403: Introduction to Modern Database Systems'),
    credential: { label: 'Verify on Saylor', href: `${saylorVerify}?code=4116770982YJ`, code: '4116770982YJ' }
  },
  {
    slug: 'saylor-software-engineering',
    title: 'CS302: Software Engineering',
    issuer: 'Saylor University',
    provider: 'Saylor University (saylor.org)',
    issued: '2026-04-14',
    ...images('saylor-software-engineering.webp', 1600, 1238, 'CS302: Software Engineering'),
    credential: { label: 'Verify on Saylor', href: `${saylorVerify}?code=4570910306YJ`, code: '4570910306YJ' }
  },
  {
    slug: 'python-essentials-1',
    title: 'Python Essentials 1',
    issuer: 'Cisco',
    provider: 'Cisco Networking Academy & OpenEDG Python Institute',
    issued: '2026-02-21',
    ...images('python-essentials.webp', 1600, 1232, 'Python Essentials 1'),
    credential: { label: 'Verify on Credly', href: 'https://www.credly.com/badges/8207c636-5388-4988-a8cf-901722186980/public_url' }
  },
  {
    slug: 'networking-basics',
    title: 'Networking Basics',
    issuer: 'Cisco',
    provider: 'Cisco Networking Academy',
    issued: '2025-12-02',
    ...images('networking-basics.webp', 1378, 1064, 'Networking Basics'),
    credential: { label: 'Verify on Credly', href: 'https://www.credly.com/badges/92be4468-93f6-4151-aa93-11c7947aa48b/public_url' }
  },
  {
    slug: 'c-essentials-1',
    title: 'C Essentials 1',
    issuer: 'Cisco',
    provider: 'Cisco Networking Academy & OpenEDG C++ Institute',
    issued: '2025-08-02',
    ...images('c-essentials.webp', 1600, 1241, 'C Essentials 1'),
    credential: { label: 'Verify on Credly', href: 'https://www.credly.com/badges/084ec33e-4f22-4df5-b8d4-b94223361963/public_url' }
  },
  {
    slug: 'mos-powerpoint-associate',
    title: 'PowerPoint Associate (Microsoft 365 Apps)',
    issuer: 'Microsoft',
    provider: 'Microsoft Office Specialist',
    issued: '2025-05-15',
    ...images('powerpoint-associate.webp', 1562, 1192, 'PowerPoint Associate (Microsoft 365 Apps)'),
    credential: { label: 'Verify on Certiport', href: certiport, code: 'wq2na-2F65' }
  },
  {
    slug: 'mos-word-2019-associate',
    title: 'Word 2019 Associate',
    issuer: 'Microsoft',
    provider: 'Microsoft Office Specialist',
    issued: '2025-02-13',
    ...images('word-associate.webp', 1600, 1234, 'Word 2019 Associate'),
    credential: { label: 'Verify on Certiport', href: certiport, code: 'mBFP-uTbz' }
  }
]

/** Formats an ISO date as e.g. "May 5, 2026" (fixed locale and time zone, so server and browser agree). */
export function formatIssued(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC'
  })
}
