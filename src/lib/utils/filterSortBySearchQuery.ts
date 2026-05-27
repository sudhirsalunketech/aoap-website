function matchScore(text: string, q: string): number {
  const t = text.trim().toLowerCase();
  if (!t) return 0;
  if (t === q) return 100;
  if (t.startsWith(q)) return 50;
  if (t.includes(q)) return 10;
  return 0;
}

function bestMatch(text: string | string[], q: string): number {
  const fields = typeof text === "string" ? [text] : text;
  let best = 0;
  for (let i = 0; i < fields.length; i++) {
    const s = matchScore(fields[i], q);
    if (s > best) best = s;
  }
  return best;
}

function primaryText(text: string | string[]): string {
  return typeof text === "string" ? text : (text[0] ?? "");
}

export function filterSortBySearchQuery<T>(
  items: T[],
  query: string,
  text: (item: T) => string | string[]
): T[] {
  const q = query.trim().toLowerCase();
  if (!q) return items;

  const out: T[] = [];
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (bestMatch(text(item), q) > 0) out.push(item);
  }

  out.sort((a, b) => {
    const diff = bestMatch(text(b), q) - bestMatch(text(a), q);
    if (diff !== 0) return diff;
    return primaryText(text(a)).localeCompare(primaryText(text(b)), undefined, {
      sensitivity: "base",
    });
  });

  return out;
}

export function filterSortStringsByQuery(
  items: string[],
  query: string
): string[] {
  return filterSortBySearchQuery(items, query, (s) => s);
}
