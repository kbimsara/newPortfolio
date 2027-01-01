const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kbimsara.dev';

// ── Site Identity ───────────────────────────────────────────────────────────

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');
export const SITE_NAME = 'Kavindu Bimsara';
export const SITE_TITLE = 'Kavindu Bimsara — DevOps Engineer & Software Engineer';
export const SITE_DESCRIPTION =
  'Kavindu Bimsara is an Associate DevOps & Software Engineer in Sri Lanka specializing in Kubernetes, Terraform on GCP & AWS, CI/CD pipelines, and Next.js apps.';
export const SITE_LAST_MODIFIED = '2027-01-01T00:00:00Z';

// ── Search Verification ─────────────────────────────────────────────────────

export const GSC_VERIFICATION =
  process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim() || undefined;

// ── Contact & Profile Links ─────────────────────────────────────────────────

export const EMAIL = 'info.kbimsara@gmail.com';
export const GITHUB_URL = 'https://github.com/kbimsara';
export const LINKEDIN_URL = 'https://linkedin.com/in/kavidu-bimsara';
export const RESUME_URL = '/Kavindu%20Bimsara%20CV%20-%20DevOps%20%20acc.pdf';
export const PORTRAIT_URL = '/b&w.png';
