const assert = require('node:assert/strict');
const {calculate} = require('../arithmetic');
const {validateInputs, resetState} = require('../state');
const cases = [
 ['DEF-01',()=>assert.equal(calculate('2','3','+'),5)],
 ['DEF-02',()=>assert.throws(()=>calculate('8','0','/'),/nol/)],
 ['DEF-03',()=>assert.equal(validateInputs('','4'),false)],
 ['DEF-04',()=>assert.deepEqual(resetState({a:'7',b:'2',result:'5'}),{a:'',b:'',result:''})],
 ['REG-01',()=>assert.equal(calculate('7','2','-'),5)],
 ['REG-02',()=>assert.equal(calculate('3','4','*'),12)],
 ['REG-03',()=>assert.equal(calculate('8','2','/'),4)],
 ['REG-04',()=>assert.equal(validateInputs('0','4'),true)]
];
let failures=0;
for(const [id,fn] of cases){try{fn();console.log(id+' PASS');}catch(e){failures++;console.error(id+' FAIL: '+e.message);}}
process.exitCode=failures?1:0;
