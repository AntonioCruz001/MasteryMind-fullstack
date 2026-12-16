import { STATUS_COLORS } from './statusColors';

export const LEVEL_CONFIG = STATUS_COLORS.map((item) => ({
  level: item.level,
  shortLabel: item.shortLabel,
  label: item.label,
  barClass: item.bar,
  badgeClass: item.badge,
}));