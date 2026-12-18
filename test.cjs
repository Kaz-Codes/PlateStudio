const assert=require('node:assert/strict');
const {sample,valid,area,rotate}=require('./model');
assert(valid(sample));
const m=structuredClone(sample);
m.parts[0].x=2000;assert(!valid(m));
m.parts[0].x=-5;assert(!valid(m));
m.parts[0].x=180;m.width=2000;assert(!valid(m));
for(const p of m.parts){
 const original=structuredClone(p);
 for(let i=0;i<4;i++){rotate(p);assert(Math.abs(area(p)-area(original))<.01)}
 assert.deepEqual(p,original)
}
assert(Math.abs(area(sample.parts[2])-(1860000-2*220*220-Math.PI*280**2))<.01);
console.log('All geometry checks passed');
