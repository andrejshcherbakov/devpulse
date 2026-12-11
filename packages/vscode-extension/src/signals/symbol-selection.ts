import type { TouchedSymbol } from '@devpulse/lib';

export interface SymbolRange extends TouchedSymbol {
  name: string;
  startLine: number;
  endLine: number;
}

export function selectTouchedSymbols(
  changedLines: Iterable<number>,
  ranges: ReadonlyArray<SymbolRange>,
  limit: number,
): Array<TouchedSymbol> {
  const narrowestFirst = [...ranges].sort(
    (first, second) => first.endLine - first.startLine - (second.endLine - second.startLine),
  );
  const symbols = new Map<string, TouchedSymbol>();

  for (const line of changedLines) {
    const match = narrowestFirst.find((range) => line >= range.startLine && line <= range.endLine);
    if (match) symbols.set(`${match.kind}\u0000${match.name}`, { name: match.name, kind: match.kind });
    if (symbols.size >= limit) break;
  }

  return [...symbols.values()];
}
