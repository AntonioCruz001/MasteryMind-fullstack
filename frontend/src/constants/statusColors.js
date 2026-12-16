export const STATUS_COLORS = [
  {
    level: 0,
    shortLabel: 'Nv. 0',
    label: 'Nível 0 (Aprendizado)',
    active: 'bg-gray-500 border-indigo-700',
    inactive: 'bg-gray-200',
    bar: 'bg-gray-500',
    badge: 'bg-gray-100 text-gray-800 border-gray-300',
  },
  {
    level: 1,
    shortLabel: 'Nv. 1',
    label: 'Nível 1 (Revisão 1)',
    active: 'bg-red-500 border-indigo-700',
    inactive: 'bg-red-200',
    bar: 'bg-red-500',
    badge: 'bg-red-50 text-red-700 border-red-200',
  },
  {
    level: 2,
    shortLabel: 'Nv. 2',
    label: 'Nível 2 (Revisão 2)',
    active: 'bg-orange-500 border-indigo-700',
    inactive: 'bg-orange-200',
    bar: 'bg-orange-500',
    badge: 'bg-orange-50 text-orange-700 border-orange-200',
  },
  {
    level: 3,
    shortLabel: 'Nv. 3',
    label: 'Nível 3 (Revisão 3)',
    active: 'bg-lime-500 border-indigo-700',
    inactive: 'bg-lime-200',
    bar: 'bg-lime-500',
    badge: 'bg-lime-50 text-lime-700 border-lime-200',
  },
  {
    level: 4,
    shortLabel: 'Nv. 4',
    label: 'Nível 4 (Dominado)',
    active: 'bg-green-500 border-indigo-700',
    inactive: 'bg-green-200',
    bar: 'bg-green-500',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
];

export function getLevelIndex(level) {
  const num = Number(level);
  if (!Number.isFinite(num) || num < 0) return 0;
  if (num >= STATUS_COLORS.length) return STATUS_COLORS.length - 1;
  return Math.floor(num);
}

export function getStatusColor(level) {
  return STATUS_COLORS[getLevelIndex(level)];
}