// Baseline simulasi: dua defect sengaja disisipkan untuk latihan SCM.
function calculate(a,b,op) {
  if(op === '+') return a + b;
  if(op === '-') return Number(a) - Number(b);
  if(op === '*') return Number(a) * Number(b);
  if(op === '/') return Number(a) / Number(b);
  throw new Error('Operator tidak dikenal');
}
if(typeof module !== 'undefined') module.exports = {calculate};
