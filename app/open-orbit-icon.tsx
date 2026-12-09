import { ImageResponse } from 'next/server';
import { OPEN_ORBIT_LOGO } from './open-orbit-home-image';

export function renderOpenOrbitIcon(size: number) {
  return new ImageResponse(
    <div style={{
      display: 'flex',
      position: 'relative',
      width: size,
      height: size,
      overflow: 'hidden',
      backgroundColor: '#f5f7ff',
    }}>
      {/* Frame the planet at the left of the supplied wordmark. */}
      <div style={{ display: 'flex', position: 'relative', width: Math.round(size * 0.92), height: size, overflow: 'hidden' }}>
        <img
          src={OPEN_ORBIT_LOGO}
          alt=""
          width={Math.round(size * 3)}
          height={size}
          style={{ position: 'absolute', top: 0, left: Math.round(size * 0.025) }}
        />
      </div>
    </div>,
    { width: size, height: size }
  );
}
