// Coordinates in millimetres. Positive Y points down in the plan.
const sample = {
 id:"PL-2026-001",material:"S355JR",length:6000,width:2500,thickness:20,
 parts:[
 ["Shoulder",180,170,[[0,0],[1540,0],[1540,460],[980,460],[980,1000],[210,1000],[0,790]]],
 ["Gusset",1940,170,[[0,0],[1740,0],[1740,340],[680,1000],[0,1000]]],
 ["Flange",3900,170,[[220,0],[1640,0],[1860,220],[1860,780],[1640,1000],[220,1000],[0,780],[0,220]],[[930,500,280]]],
 ["Web",180,1340,[[0,0],[930,0],[1320,380],[2000,380],[2000,980],[0,980]]],
 ["Bracket",2390,1340,[[0,0],[500,0],[500,480],[1100,480],[1100,980],[0,980]]],
 ["Taper",4110,1340,[[0,0],[1650,0],[1650,980],[620,980],[0,425]]]
 ].map(([name,x,y,points,holes=[]],i)=>({id:"CP-00"+(i+1),name,x,y,points,holes}))
};
function box(p){
 return [0,1].map(i=>Math.max(...p.points.map(v=>v[i])))
}
function valid(m){
 return m.parts.every((p,i)=>{
 const [w,h]=box(p);
 return p.x>=0&&p.y>=0&&p.x+w<=m.length&&p.y+h<=m.width&&
 m.parts.slice(0,i).every(q=>{
 const [a,b]=box(q);
 return p.x+w<q.x||q.x+a<p.x||p.y+h<q.y||q.y+b<p.y
 })
 })
}
function rotate(p){
 const h=box(p)[1];
 p.points=p.points.map(([x,y])=>[h-y,x]);
 p.holes=p.holes.map(([x,y,r])=>[h-y,x,r])
}
function area(p){
 return Math.abs(p.points.reduce((s,[x,y],i,a)=>{
 const [u,v]=a[(i+1)%a.length];return s+x*v-y*u
 },0))/2-p.holes.reduce((s,[,,r])=>s+Math.PI*r*r,0)
}
if(typeof module!=="undefined")module.exports={sample,box,valid,rotate,area};

