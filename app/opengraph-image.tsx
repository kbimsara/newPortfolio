import { ImageResponse } from 'next/og';
import { SITE_URL } from '@/lib/site';

// ── Image Metadata ──────────────────────────────────────────────────────────

export const alt = 'Kavindu Bimsara — DevOps Engineer & Software Engineer';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

const siteHost = new URL(SITE_URL).hostname.replace(/^www\./, '');

// ── Open Graph Image ────────────────────────────────────────────────────────

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          backgroundColor: '#040508',
          backgroundImage:
            'radial-gradient(circle at 82% 18%, rgba(224, 124, 82, 0.16) 0%, rgba(4, 5, 8, 0) 48%), radial-gradient(circle at 12% 88%, rgba(241, 238, 232, 0.06) 0%, rgba(4, 5, 8, 0) 44%)',
          padding: '44px',
          color: '#f1eee8',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            border: '1px solid rgba(241, 238, 232, 0.16)',
            backgroundColor: 'rgba(10, 12, 17, 0.72)',
            padding: '52px 60px',
          }}
        >
          {/* Top Eyebrow */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '9999px',
                  backgroundColor: '#e07c52',
                  marginRight: '14px',
                }}
              />
              <span
                style={{
                  fontSize: '18px',
                  letterSpacing: '0.2em',
                  color: '#b5afa4',
                  fontFamily: 'ui-monospace, monospace',
                }}
              >
                SRI LANKA · GLOBAL REMOTE
              </span>
            </div>

            <span
              style={{
                fontSize: '16px',
                letterSpacing: '0.18em',
                color: '#827c72',
                fontFamily: 'ui-monospace, monospace',
              }}
            >
              DEVOPS &amp; SOFTWARE
            </span>
          </div>

          {/* Main Identity */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                display: 'flex',
                width: '64px',
                height: '3px',
                backgroundColor: '#e07c52',
                marginBottom: '26px',
              }}
            />

            <div
              style={{
                display: 'flex',
                fontSize: '94px',
                lineHeight: 1.02,
                letterSpacing: '-0.03em',
                color: '#f1eee8',
                fontFamily: 'Georgia, serif',
                fontWeight: 400,
              }}
            >
              Kavindu Bimsara
            </div>

            <div
              style={{
                display: 'flex',
                fontSize: '30px',
                lineHeight: 1.3,
                color: '#e07c52',
                marginTop: '20px',
                fontWeight: 500,
                letterSpacing: '-0.01em',
              }}
            >
              Associate DevOps Engineer &amp; Software Engineer
            </div>

            <div
              style={{
                display: 'flex',
                fontSize: '21px',
                lineHeight: 1.4,
                color: '#b5afa4',
                marginTop: '24px',
                fontFamily: 'ui-monospace, monospace',
                letterSpacing: '0.01em',
              }}
            >
              Kubernetes · Terraform · GCP &amp; AWS · CI/CD · Next.js
            </div>
          </div>

          {/* Footer Meta */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              paddingTop: '24px',
              borderTop: '1px solid rgba(241, 238, 232, 0.14)',
            }}
          >
            <span
              style={{
                fontSize: '22px',
                color: '#f1eee8',
                fontFamily: 'ui-monospace, monospace',
                letterSpacing: '0.02em',
              }}
            >
              {siteHost}
            </span>

            <span
              style={{
                fontSize: '18px',
                color: '#827c72',
                fontFamily: 'ui-monospace, monospace',
              }}
            >
              github.com/kbimsara
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
