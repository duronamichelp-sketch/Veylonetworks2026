import { ImageResponse } from 'next/server';
import { OPEN_ORBIT_LOGO } from './open-orbit-home-image';

export const runtime = 'edge';
export const alt = 'Open Orbit — Meet beyond your usual circle.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #07111e 0%, #030710 60%, #061d35 100%)',
          fontFamily: 'Arial, sans-serif',
          color: 'white',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            position: 'absolute',
            top: 0,
            left: 0,
            height: 10,
            width: '100%',
            background: 'linear-gradient(90deg, #0458ed, #00bff3)',
          }}
        />
        <img
          src={OPEN_ORBIT_LOGO}
          alt="Open Orbit"
          width={820}
          height={273}
          style={{ backgroundColor: '#f5f7ff', borderRadius: 28 }}
        />
        <div
          style={{
            display: 'flex',
            fontSize: 39,
            fontWeight: 700,
            letterSpacing: 1.5,
            marginTop: 12,
          }}
        >
          Meet beyond your usual circle.
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 23,
            color: '#91b6d9',
            letterSpacing: 1,
            marginTop: 22,
          }}
        >
          The future of business networking.
        </div>
      </div>
    ),
    { ...size }
  );
}
