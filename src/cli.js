import { suma, resta, multiplicacion, division } from './calc.js';
const [,, op, aStr, bStr] = process.argv;
const a = Number(aStr), b = Number(bStr);
if (!op || Number.isNaN(a) || Number.isNaN(b)) {
  console.log('Uso: node src/cli.js <op> <a> <b>  (ops: suma|resta|mul|div)');
  process.exit(1);
}
try {
  const res = op === 'suma' ? suma(a,b)
    : op === 'resta' ? resta(a,b)
    : op === 'mul' ? multiplicacion(a,b)
    : op === 'div' ? division(a,b)
    : null;
  if (res === null) throw new Error('Operacion no valida');
  console.log(String(res));
} catch (e) {
  console.error('Error:', e.message);
  process.exit(1);
}
