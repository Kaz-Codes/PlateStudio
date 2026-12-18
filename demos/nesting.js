const parts=sample.parts;
const amber='#ffb451',pi=Math.PI;
const fixed=[[0,1350,140],[3,180,1310],[5,2320,1480]];
function pose(deg,x=3700,y=750){
 let a=deg*pi/180,c=Math.cos(a),s=Math.sin(a);
 return parts[4].points.map(([u,v])=>[x+(u-550)*c-(v-490)*s,y+(u-550)*s+(v-490)*c])
}
function gap(deg,x=3700,y=750){
 let a=deg*pi/180,c=Math.cos(a),s=Math.sin(a),u=(4200-x)*c+(1250-y)*s+550,v=-(4200-x)*s+(1250-y)*c+490;
 const rect=(w,b)=>Math.hypot(Math.max(-u,u-w,0),Math.max(b-v,v-980,0));
 return Math.min(rect(500,0),rect(1100,480))-300
}
function poly(p){return new Path2D('M'+p.join('L')+'Z')}
function plate(x,y,k,deg,extra=0,dx=0,dy=0){
 g.save();g.translate(x,y);g.scale(k,k);let shape=new Path2D('M0 800H1200V0H6000V2500H0Z');shape.moveTo(4500,1250);shape.arc(4200,1250,300,0,pi*2);
 g.save();g.clip(shape,'evenodd');let q=g.createLinearGradient(0,0,5000,1800);q.addColorStop(0,'#30413d');q.addColorStop(.62,'#51625f');q.addColorStop(1,'#293736');g.fillStyle=q;g.fillRect(0,0,6000,2500);g.drawImage(tex,0,0,6000,2500);
 for(let j=0;j<6000;j+=250)line(j,0,j,2500,'#fff2',1/k);for(let j=0;j<2500;j+=250)line(0,j,6000,j,'#fff2',1/k);g.restore();
 g.strokeStyle='#9cc7ba';g.lineWidth=2/k;g.stroke(shape);
 fixed.forEach(([id,l,t],j)=>{let f=ease(extra*3-j);if(!f)return;g.save();g.globalAlpha=f;g.translate(l-32*(1-f),t);let p=poly(parts[id].points),r=g.createLinearGradient(0,0,1300,930);r.addColorStop(0,'#617373');r.addColorStop(.55,'#dde6e6');r.addColorStop(1,'#8fa0a1');g.fillStyle=r;g.fill(p);g.strokeStyle=white;g.stroke(p);g.restore()});
 const px=3700+dx,py=750+dy,br=poly(pose(deg,px,py)),bad=gap(deg,px,py)<=0;
 g.fillStyle='#118359';g.fill(br);g.lineWidth=3/k;g.strokeStyle=mint;g.stroke(br);
 let hole=new Path2D();hole.arc(4200,1250,300,0,pi*2);
 g.save();g.clip(br);g.fillStyle=amber;g.fill(hole);g.restore();g.strokeStyle=bad?amber:white;g.lineWidth=2.5/k;g.stroke(hole);
 line(px-12/k,py,px+12/k,py,white,2/k);line(px,py-12/k,px,py+12/k,white,2/k);
 g.restore()
}
const ins=[...document.querySelectorAll('input')],statusLine=document.querySelector('h2');
function refresh(all=false){
 const [d,x,y]=ins.map((el,j)=>{el.previousElementSibling.value=el.value+(j?' mm':'°');return +el.value});
 size(1080,480);bg();plate(30,27.5,.17,d,all?1:0,x-3700,y-750);
 let dist=gap(d,x,y);
 statusLine.textContent=dist<-.00001?'Overlap with opening':dist<.00001?'Touching the opening':'Gap to opening · '+dist.toFixed(1)+' mm';
 statusLine.style.color=dist<=.00001?amber:mint
}
function preset(d,all=false){[d,3700,750].forEach((v,i)=>ins[i].value=v);refresh(all)}
ins.forEach(el=>el.oninput=()=>refresh());
document.querySelector('#reset').onclick=()=>preset(0);
document.querySelector('#turn').onclick=()=>{ins[0].value=(+ins[0].value+90)%360;refresh()};
document.querySelector('#demo').onclick=()=>preset(90,true);
function move(e){const b=cv.getBoundingClientRect();ins[1].value=((e.clientX-b.left)/b.width*1080-30)/.17;ins[2].value=((e.clientY-b.top)/b.height*480-27.5)/.17;refresh()}
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);move(e)};cv.onpointermove=e=>{if(cv.hasPointerCapture(e.pointerId))move(e)};refresh()
