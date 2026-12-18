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
const fs=require('node:fs');
assert.deepEqual(JSON.parse(fs.readFileSync('sample.json','utf8')),sample);
for (const degrees of [0,90]) {
 const pairs=fs.readFileSync('examples/CP-005-'+degrees+'deg.dxf','utf8').trim().split(/\r?\n/);
 const vertex=[];
 const bracket=structuredClone(sample.parts[4]);
 if (degrees) rotate(bracket);
 const height=Math.max(...bracket.points.map(p=>p[1]));
 for (let i=0;i<pairs.length;i+=2) {
   if (pairs[i+1]==='VERTEX') vertex.push([+pairs[i+5],height-Number(pairs[i+7])]);
 }
 assert.equal(pairs[pairs.indexOf('70')+1],'1');
 assert.deepEqual(vertex,bracket.points);
 assert.equal(area(bracket),790000);
}
console.log('Sample and DXF checks passed');
