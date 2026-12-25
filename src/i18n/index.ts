import { type Strings } from './en';
import { zh } from './zh';

/** The text for the current language. Traditional Chinese for this fork. */
export const s: Strings = zh;

/** Fills {placeholders}: fmt('Shift {n}', { n: 3 }) → 'Shift 3'. */
export function fmt(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) => (key in values ? String(values[key]) : whole));
}

export function itemName(id: string): string {
  return s.items[id] ?? id;
}

export function stationName(id: string): string {
  return s.stations[id] ?? id;
}

export function guestName(id: string): string {
  return s.guests[id] ?? id;
}

export function listNames(names: string[]): string {
  if (names.length <= 1) return names[0] ?? '';
  return `${names.slice(0, -1).join('、')}${s.and}${names[names.length - 1]}`;
}
