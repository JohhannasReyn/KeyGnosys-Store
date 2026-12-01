import { describe, expect, it } from 'vitest';
import { featureGroups } from '../../src/data/features';

const allText = (g: (typeof featureGroups)[number]) => [g.eyebrow, g.title, g.lede, ...g.items.flatMap((i) => [i.title, i.body])].join(' ');
const titles = (id: string) => featureGroups.find((g) => g.id === id)!.items.map((i) => i.title).join(' | ');

describe('featureGroups', () => {
  it('has the four groups of the inventory, in order', () => {
    expect(featureGroups.map((g) => g.id)).toEqual(['map', 'layer', 'yours', 'share']);
  });
  it('gives every group at least three items', () => {
    for (const g of featureGroups) expect(g.items.length, g.id).toBeGreaterThanOrEqual(3);
  });
  it('names no operating system', () => {
    for (const g of featureGroups) expect(allText(g)).not.toMatch(/\b(windows|linux|macos)\b/i);
  });
  it('describes everything as built', () => {
    for (const g of featureGroups) expect(allText(g)).not.toMatch(/\b(coming|soon|planned|roadmap)\b/i);
  });
  it('covers the editors and the macro recorder', () => {
    for (const re of [/macro/i, /per-program/i, /binding editor/i, /layout editor/i]) expect(titles('yours')).toMatch(re);
  });
  it('covers export and import', () => {
    for (const re of [/export/i, /import/i]) expect(titles('share')).toMatch(re);
  });
});
