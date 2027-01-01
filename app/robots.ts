import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// ── Constants ───────────────────────────────────────────────────────────────

const DISALLOW_PATHS = ['/admin', '/admin/*', '/api/*'];

// ── Robots Configuration ────────────────────────────────────────────────────

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Traditional search indexing crawler
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: DISALLOW_PATHS,
      },
      // AI search & citation retrieval crawlers (keep allowed for live answer-engine visibility)
      {
        userAgent: ['OAI-SearchBot', 'PerplexityBot', 'Claude-SearchBot'],
        allow: '/',
        disallow: DISALLOW_PATHS,
      },
      // AI model-training & extended crawlers (toggle to disallow if opting out of training)
      {
        userAgent: ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended'],
        allow: '/',
        disallow: DISALLOW_PATHS,
      },
      // Default policy for all other crawlers
      {
        userAgent: '*',
        allow: '/',
        disallow: DISALLOW_PATHS,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
