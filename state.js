function validateInputs(a,b) {
  return String(a).trim() !== '' && String(b).trim() !== '' && Number.isFinite(Number(a)) && Number.isFinite(Number(b));
}
function resetState(previous) {
  return {a:'', b:'', result:''};
}
if(typeof module !== 'undefined') module.exports = {validateInputs, resetState};
