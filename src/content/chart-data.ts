import type { ChartSeries } from '@/lib/visualization';
// Deterministic concept values. These are never company KPIs or forecasts.
export const methodologyIllustration: ChartSeries = {
  id: 'methodology-concept', title: 'Progress is a practice.', unit: 'concept index', verified: false,
  disclosure: 'Illustrative visualization. Concept index only; not WebStrategix performance, client results, or a growth forecast.',
  points: [{ label: 'Discover', value: 12 }, { label: 'Strategize', value: 28 }, { label: 'Create', value: 46 }, { label: 'Launch', value: 68 }, { label: 'Grow', value: 82 }],
};
