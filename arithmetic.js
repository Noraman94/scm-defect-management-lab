function calculate(a,b,op) {
  a = Number(a); b = Number(b);
  if(op === '+') return a + b;
  if(op === '-') return a - b;
  if(op === '*') return a * b;
  if(op === '/') {
    if(b === 0) throw new Error('Tidak dapat membagi dengan nol');
    return a / b;
  }
  throw new Error('Operator tidak dikenal');
}
if(typeof module !== 'undefined') module.exports = {calculate};
