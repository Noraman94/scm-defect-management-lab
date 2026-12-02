// Baseline simulasi: dua defect sengaja disisipkan untuk latihan SCM.
function validateInputs(a,b) {
  return Number.isFinite(Number(a)) && Number.isFinite(Number(b));
}
function resetState(previous) {
  return {a:'', b:'', result:previous.result};
}
if(typeof module !== 'undefined') module.exports = {validateInputs, resetState};
