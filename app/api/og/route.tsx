import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const title = searchParams.get('title') || 'Free CV Maker, PDF Without Subscription';
    const subtitle = searchParams.get('subtitle') || 'Clean, ATS-readable PDF | Private, in your browser | No signup';

    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '60px 80px',
            backgroundColor: '#FBF8F1',
            fontFamily: 'sans-serif',
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <svg width="54" height="54" viewBox="0 0 48 48">
              <rect width="48" height="48" rx="11" fill="#BCD0F0" />
              <path d="M14 0v48" stroke="#D18B1F" strokeWidth="2.8" />
              <path d="M20 35V14l9 11 9-11v21" fill="none" stroke="#1F3358" strokeWidth="4.2" strokeLinejoin="miter" />
            </svg>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '32px', fontWeight: 900, color: '#1F3358', letterSpacing: '-0.5px' }}>
                MargeCV
              </span>
              <span style={{ fontSize: '16px', color: '#3F5FA8', fontWeight: 600 }}>margecv.com</span>
            </div>
          </div>

          {/* Center Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#E2EAF8',
                padding: '8px 18px',
                borderRadius: '999px',
                alignSelf: 'flex-start', // 'fit-content' is not supported by the OG renderer (crashed every preview)
              }}
            >
              <span style={{ fontSize: '15px', color: '#34508F', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
                No account | Free | Instant PDF
              </span>
            </div>

            <h1
              style={{
                fontSize: '56px',
                fontWeight: 900,
                color: '#1F3358',
                lineHeight: 1.15,
                letterSpacing: '-1px',
                maxWidth: '960px',
                margin: 0,
              }}
            >
              {title}
            </h1>

            <p style={{ fontSize: '22px', color: '#4A5A78', lineHeight: 1.4, maxWidth: '900px', margin: 0 }}>
              {subtitle}
            </p>
          </div>

          {/* Footer */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderTop: '2px solid #D18B1F',
              paddingTop: '28px',
            }}
          >
            <div style={{ display: 'flex', gap: '16px' }}>
              <span style={{ backgroundColor: '#E2EAF8', color: '#1F3358', padding: '8px 16px', borderRadius: '8px', fontSize: '15px', fontWeight: 600 }}>
                CV maker
              </span>
              <span style={{ backgroundColor: '#E2EAF8', color: '#1F3358', padding: '8px 16px', borderRadius: '8px', fontSize: '15px', fontWeight: 600 }}>
                Cover letter
              </span>
              <span style={{ backgroundColor: '#E2EAF8', color: '#1F3358', padding: '8px 16px', borderRadius: '8px', fontSize: '15px', fontWeight: 600 }}>
                ATS-friendly PDF
              </span>
            </div>
            <span style={{ color: '#3F5FA8', fontSize: '16px', fontWeight: 700 }}>Your CV never leaves your browser</span>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );
  } catch (e: any) {
    return new Response(`Failed to generate OG image: ${e.message}`, { status: 500 });
  }
}
