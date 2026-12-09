import { renderOpenOrbitIcon } from './open-orbit-icon';

export const runtime = 'edge';
export const size = { width: 512, height: 512 };
export const contentType = 'image/png';

export default function LargeIcon() {
  return renderOpenOrbitIcon(512);
}
