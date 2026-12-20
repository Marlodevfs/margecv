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
              <defs>
                <linearGradient id="og" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#B7A9F7" />
                  <stop offset="1" stopColor="#5744A4" />
                </linearGradient>
              </defs>
              <rect width="48" height="48" rx="13" fill="url(#og)" />
              <path d="M12.5 36V22M12.5 27a5.8 5.8 0 0 1 11.6 0V36M24.1 27a5.8 5.8 0 0 1 11.6 0V36" fill="none" stroke="#FFFFFF" strokeWidth="5.6" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="37.5" cy="14" r="3.6" fill="#FFC857" />
            </svg>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '32px', fontWeight: 900, color: '#2B2152', letterSpacing: '-0.5px' }}>
                MargeCV
              </span>
              <span style={{ fontSize: '16px', color: '#5B49A6', fontWeight: 600 }}>margecv.com</span>
            </div>
          </div>

          {/* Center Content */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#EBE7FA',
                padding: '8px 18px',
                borderRadius: '999px',
                alignSelf: 'flex-start', // 'fit-content' is not supported by the OG renderer (crashed every preview)
              }}
            >
              <span style={{ fontSize: '15px', color: '#4A3A8B', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
                No account | Free | Instant PDF
              </span>
            </div>

            <h1
              style={{
                fontSize: '56px',
                fontWeight: 900,
                color: '#2B2152',
                lineHeight: 1.15,
                letterSpacing: '-1px',
                maxWidth: '960px',
                margin: 0,
              }}
            >
              {title}
            </h1>

            <p style={{ fontSize: '22px', color: '#5A5278', lineHeight: 1.4, maxWidth: '900px', margin: 0 }}>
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
              <span style={{ backgroundColor: '#EBE7FA', color: '#2B2152', padding: '8px 16px', borderRadius: '8px', fontSize: '15px', fontWeight: 600 }}>
                CV maker
              </span>
              <span style={{ backgroundColor: '#EBE7FA', color: '#2B2152', padding: '8px 16px', borderRadius: '8px', fontSize: '15px', fontWeight: 600 }}>
                Cover letter
              </span>
              <span style={{ backgroundColor: '#EBE7FA', color: '#2B2152', padding: '8px 16px', borderRadius: '8px', fontSize: '15px', fontWeight: 600 }}>
                ATS-friendly PDF
              </span>
            </div>
            <span style={{ color: '#5B49A6', fontSize: '16px', fontWeight: 700 }}>Your CV never leaves your browser</span>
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
