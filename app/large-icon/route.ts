import { renderOpenOrbitIcon } from '../open-orbit-icon';

export const runtime = 'edge';

export function GET() {
  return renderOpenOrbitIcon(512);
}
