import type { BreakdownItem } from '../types/sleep';

export interface RadarPoint {
  x: number;
  y: number;
}

export interface StatusColor {
  dot: string;
  halo: string;
}

export function getRadarPoint(
  cx: number,
  cy: number,
  radius: number,
  index: number,
  count = 5
): RadarPoint {
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / count;
  return {
    x: cx + Math.cos(angle) * radius,
    y: cy + Math.sin(angle) * radius,
  };
}

export function getStatusColor(item: BreakdownItem): StatusColor {
  if (item.isWeakest) {
    return { dot: '#EC7A9C', halo: 'rgba(236, 122, 156, 0.25)' };
  }
  if (item.isFull) {
    return { dot: '#F0B429', halo: 'rgba(240, 180, 41, 0.24)' };
  }
  return { dot: '#8A6FD1', halo: 'rgba(138, 111, 209, 0.22)' };
}
