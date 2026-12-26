import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/constants/site'

type Freq = MetadataRoute.Sitemap[number]['changeFrequency']

// Public, indexable pages only (no admin, no post-registration download page)
const ROUTES: { path: string; priority: number; freq: Freq }[] = [
  { path: '', priority: 1, freq: 'weekly' },
  { path: '/jee-neet-coaching-in-jamshedpur', priority: 0.95, freq: 'monthly' },
  { path: '/programs/jee', priority: 0.9, freq: 'monthly' },
  { path: '/programs/neet', priority: 0.9, freq: 'monthly' },
  { path: '/programs/foundation', priority: 0.85, freq: 'monthly' },
  { path: '/programs', priority: 0.85, freq: 'monthly' },
  { path: '/results', priority: 0.85, freq: 'monthly' },
  { path: '/results/jee', priority: 0.8, freq: 'monthly' },
  { path: '/results/neet', priority: 0.8, freq: 'monthly' },
  { path: '/branches', priority: 0.85, freq: 'monthly' },
  { path: '/apply', priority: 0.8, freq: 'monthly' },
  { path: '/scholarship', priority: 0.8, freq: 'weekly' },
  { path: '/test-series', priority: 0.75, freq: 'weekly' },
  { path: '/test-series/neet', priority: 0.7, freq: 'monthly' },
  { path: '/test-series/neet/register', priority: 0.5, freq: 'monthly' },
  { path: '/about', priority: 0.7, freq: 'monthly' },
  { path: '/about/why-miitjee', priority: 0.7, freq: 'monthly' },
  { path: '/about/faculty', priority: 0.7, freq: 'monthly' },
  { path: '/about/methodology', priority: 0.6, freq: 'monthly' },
  { path: '/about/director-message', priority: 0.5, freq: 'yearly' },
  { path: '/about/success-stories', priority: 0.6, freq: 'monthly' },
  { path: '/about/franchise-opportunities', priority: 0.4, freq: 'yearly' },
  { path: '/testimonials', priority: 0.6, freq: 'monthly' },
  { path: '/faq', priority: 0.6, freq: 'monthly' },
  { path: '/gallery', priority: 0.5, freq: 'monthly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return ROUTES.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified,
    changeFrequency: r.freq,
    priority: r.priority,
  }))
}
