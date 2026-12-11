import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { selectTouchedSymbols } from './symbol-selection.js';

void describe('selectTouchedSymbols', () => {
  void it('selects the narrow method instead of its enclosing class', () => {
    const result = selectTouchedSymbols(
      [12],
      [
        { name: 'AuthService', kind: 'class', startLine: 1, endLine: 100 },
        { name: 'AuthService.refresh', kind: 'method', startLine: 10, endLine: 20 },
      ],
      20,
    );

    assert.deepEqual(result, [{ name: 'AuthService.refresh', kind: 'method' }]);
  });

  void it('deduplicates names and respects the limit', () => {
    const result = selectTouchedSymbols(
      [2, 3, 12],
      [
        { name: 'first', kind: 'function', startLine: 1, endLine: 5 },
        { name: 'second', kind: 'function', startLine: 10, endLine: 15 },
      ],
      1,
    );

    assert.deepEqual(result, [{ name: 'first', kind: 'function' }]);
  });
});
