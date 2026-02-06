import assert from 'assert/strict';
import { suma, resta, multiplicacion, division } from '../src/calc.js';

try {
  assert.equal(suma(2,3), 5);
  assert.equal(resta(5,3), 2);
  assert.equal(multiplicacion(4,3), 12);
  assert.equal(division(8,2), 4);
  let threw = false;
  try { division(1,0); } catch { threw = true; }
  assert.equal(threw, true);
  console.log('calc tests passed');
} catch (e) {
  console.error('calc tests failed:', e.message);
  process.exit(1);
}
