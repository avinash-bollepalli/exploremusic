/**
 * Tempo (BPM) buckets for the home-page rail.
 * Replaces the old single-genre-per-badge model on the home page.
 *
 * Buckets no longer carry their own `genres` list — membership is derived
 * at render time by BPM-range overlap against the single genre catalogue
 * in `data/genres.js` (see `utils/bpm.js::getGenresInRange`). This means
 * adding a genre to genres.js or a bucket here never needs the other file
 * to be updated in lockstep.
 */
export const bpmBuckets = [
  {
    id: 'bpm-20-40',
    bpmRange: '20–40',
    color: '#38bdf8',
    gradient: 'linear-gradient(135deg, #38bdf8 0%, #22d3ee 100%)',
  },
  {
    id: 'bpm-40-60',
    bpmRange: '40–60',
    color: '#22d3ee',
    gradient: 'linear-gradient(135deg, #22d3ee 0%, #2dd4bf 100%)',
  },
  {
    id: 'bpm-60-75',
    bpmRange: '60–75',
    color: '#2dd4bf',
    gradient: 'linear-gradient(135deg, #2dd4bf 0%, #34d399 100%)',
  },
  {
    id: 'bpm-70-90',
    bpmRange: '70–90',
    color: '#34d399',
    gradient: 'linear-gradient(135deg, #34d399 0%, #4ade80 100%)',
  },
  {
    id: 'bpm-80-100',
    bpmRange: '80–100',
    color: '#4ade80',
    gradient: 'linear-gradient(135deg, #4ade80 0%, #a3e635 100%)',
  },
  {
    id: 'bpm-90-110',
    bpmRange: '90–110',
    color: '#a3e635',
    gradient: 'linear-gradient(135deg, #a3e635 0%, #facc15 100%)',
  },
  {
    id: 'bpm-100-120',
    bpmRange: '100–120',
    color: '#facc15',
    gradient: 'linear-gradient(135deg, #facc15 0%, #fb923c 100%)',
  },
  {
    id: 'bpm-110-125',
    bpmRange: '110–125',
    color: '#fb923c',
    gradient: 'linear-gradient(135deg, #fb923c 0%, #f97316 100%)',
  },
  {
    id: 'bpm-120-130',
    bpmRange: '120–130',
    color: '#f97316',
    gradient: 'linear-gradient(135deg, #f97316 0%, #fb7185 100%)',
  },
  {
    id: 'bpm-125-135',
    bpmRange: '125–135',
    color: '#fb7185',
    gradient: 'linear-gradient(135deg, #fb7185 0%, #f43f5e 100%)',
  },
  {
    id: 'bpm-130-145',
    bpmRange: '130–145',
    color: '#f43f5e',
    gradient: 'linear-gradient(135deg, #f43f5e 0%, #e879f9 100%)',
  },
  {
    id: 'bpm-140-150',
    bpmRange: '140–150',
    color: '#e879f9',
    gradient: 'linear-gradient(135deg, #e879f9 0%, #c084fc 100%)',
  },
  {
    id: 'bpm-150-170',
    bpmRange: '150–170',
    color: '#c084fc',
    gradient: 'linear-gradient(135deg, #c084fc 0%, #a78bfa 100%)',
  },
  {
    id: 'bpm-160-180',
    bpmRange: '160–180',
    color: '#a78bfa',
    gradient: 'linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%)',
  },
  {
    id: 'bpm-170-200',
    bpmRange: '170–200',
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #f87171 100%)',
  },
  {
    id: 'bpm-180-220',
    bpmRange: '180–220+',
    color: '#ef4444',
    gradient: 'linear-gradient(135deg, #f87171 0%, #ef4444 100%)',
  },
]

export default bpmBuckets
