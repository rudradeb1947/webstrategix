export interface ChartPoint { label: string; value: number }
export interface ChartSeries { id: string; title: string; unit?: string; points: ChartPoint[]; verified: boolean; disclosure: string }
export function chartGeometry(points: ChartPoint[], width = 640, height = 270) {
  const values = points.map(point => point.value);
  const max = Math.max(...values, 1);
  const min = Math.min(0, ...values);
  const range = max - min || 1;
  const coordinates = points.map((point, index) => ({ ...point,
    x: 32 + index * (width - 64) / Math.max(points.length - 1, 1),
    y: height - 30 - (point.value - min) / range * (height - 65),
  }));
  return { coordinates, path: coordinates.map((point, index) => `${index ? 'L' : 'M'}${point.x},${point.y}`).join(' ') };
}
