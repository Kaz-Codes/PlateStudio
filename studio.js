const $=id=>document.getElementById(id), names=['Studio','Geometry','Layout','Drawing'], keys=['length','width','thickness'];
let m=structuredClone(sample),mode=0,sel=2,angle=-.38,zoom=1,dims=true,drag=null,timer=0;
const c=$('canvas'),green='#35d995';
function message(t,error=false){$('status').textContent=t;$('status').style.color=error?'#e8a542':green}
function path(p){
 return 'M'+p.points.join('L')+'Z'+p.holes.map(([x,y,r])=>'M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0Z').join('')
}
$('modes').innerHTML=names.map((s,i)=>'<button data-mode="'+i+'">0'+(i+1)+' &nbsp; '+s+'</button>').join('');
$('fields').innerHTML=keys.map((k,i)=>'<label>'+k[0].toUpperCase()+k.slice(1)+' · mm<input id="'+k+'" type="number" required min="1" max="'+[20000,12000,200][i]+'"></label>').join('');
function sync(){keys.forEach(k=>$(k).value=m[k]);$('grade').value=m.material}
function row(k,v){return '<p>'+k+'<output>'+v+'</output></p>'}
function draw(){
 const {length:L,width:W,thickness:T,parts}=m,p=parts[sel],a=mode?0:angle,cos=Math.cos(a),sin=Math.sin(a),tilt=mode?1:.62;
 const s=zoom*Math.min(810/(Math.abs(L*cos)+Math.abs(W*sin)),430/((Math.abs(L*sin)+Math.abs(W*cos))*tilt+T));
 const X=(x,y)=>500+s*((x-L/2)*cos-(y-W/2)*sin),Y=(x,y)=>335+s*tilt*((x-L/2)*sin+(y-W/2)*cos);
 const matrix='matrix('+[s*cos,s*sin*tilt,-s*sin,s*cos*tilt,X(0,0),Y(0,0)].join(' ')+')';
 let v='<defs><linearGradient id="steel" x2="80%" y2="45%"><stop stop-color="#484f50"/><stop offset=".28" stop-color="#929b9e"/><stop offset=".47" stop-color="#e0e4e3"/><stop offset=".59" stop-color="#a5aeaf"/><stop offset="1" stop-color="#51595a"/></linearGradient><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M0 32V0H32" stroke="#88bba0" opacity=".13" fill="none"/></pattern></defs><rect width="100%" height="100%" fill="#101512"/><rect width="100%" height="100%" fill="url(#grid)"/>';
 const label=(x,y,t,r=0,color='#e8f0eb')=>'<text transform="translate('+x+' '+y+') rotate('+r+')" fill="'+color+'" text-anchor="middle" font-family="Consolas,monospace" font-size="17">'+t+'</text>';
 const rect='width="'+L+'" height="'+W+'"';
 if(!mode)v+='<g transform="translate(0 '+(s*T*Math.sqrt(1-tilt**2))+')"><rect transform="'+matrix+'" '+rect+' fill="#40494a" stroke="#687779"/></g>';
 v+='<g transform="'+matrix+'" id="plane"><rect '+rect+' fill="'+(mode?'#192920':'url(#steel)')+'" stroke="'+green+'" stroke-width="'+1.7/s+'"/>';
 if(!mode){
 for(let y=0;y<W;y+=W/450)v+='<path d="M0 '+y+'h'+L+'" stroke="white" opacity="'+(.08+.07*Math.sin(y*4))+'" stroke-width="'+W/900+'"/>';
 }else parts.forEach((q,i)=>{
 const active=sel===i&&mode!==3;
 v+='<path data-part="'+i+'" transform="translate('+q.x+' '+q.y+')" fill-rule="evenodd" d="'+path(q)+'" fill="'+(active?'#205f46':mode===2?'url(#steel)':'#101512')+'" stroke="'+(active?green:mode===3?'#e8f0eb':'#8fc6ae')+'" stroke-width="'+(active?3:1.5)/s+'"/>';
 });
 v+='</g>';
 if(mode)parts.forEach((q,i)=>{v+='<g pointer-events="none">'+label(X(q.x+box(q)[0]/2,q.y),Y(q.x,q.y)-5,q.id,0,i===sel?green:'#b6c8bc')+'</g>'});
 if(dims){
 function measure(x1,y1,x2,y2,value){
 const d=Math.hypot(x2-x1,y2-y1),r=Math.atan2(y2-y1,x2-x1)*180/Math.PI;
 return '<g transform="translate('+x1+' '+y1+') rotate('+r+')"><path d="M0 -12V-62 M'+d+' -12V-62 M0 -50H'+d+' M-6 -44l12 -12 M'+(d-6)+' -44l12 -12" stroke="#8abda4" fill="none"/>'+label(d/2,-62,value+' mm')+'</g>'
 }
 v+=measure(X(0,0),Y(0,0),X(L,0),Y(L,0),L)+measure(X(L,0),Y(L,0),X(L,W),Y(L,W),W);
 }
 if(mode===3)v+='<rect x="'+X(0,0)+'" y="'+(Y(0,W)+52)+'" width="'+L*s+'" height="'+T*s+'" fill="none" stroke="white"/>'+label(500,Y(0,W)+88,'FRONT   /   '+T+' mm   •   '+m.material);
 else v+=label(500,663,m.material+'    /    '+T+' mm    /    '+(L*W/1e6).toFixed(3)+' m²');
 c.innerHTML=v;
 $('title').textContent=names[mode];$('scale').textContent=Math.round(zoom*100)+'%';
 $('hint').textContent=['Drag to orbit · Scroll to zoom','Select a profile to inspect it','Drag a part · Rotate with R','Plan + front elevation · Concept only'][mode];
 $('dim').classList.toggle('active',dims);
 [...$('modes').children].forEach((b,i)=>b.classList.toggle('active',i===mode));
 $('list').innerHTML=parts.map((q,i)=>'<button data-i="'+i+'" class="'+(mode&&sel===i?'active':'')+'"><svg viewBox="0 0 '+box(q).join(' ')+'"><path fill="currentColor" fill-rule="evenodd" d="'+path(q)+'"/></svg>'+q.name+'</button>').join('');
 $('info').innerHTML=mode?'<small>SELECTED COMPONENT</small><b>'+p.id+' · '+p.name+'</b>'+row('Bounds',box(p).join(' × '))+row('X / Y',p.x+' / '+p.y)+row('Area',(area(p)/1e6).toFixed(3)+' m²'):'<small>STOCK</small>'+row('Area',(L*W/1e6).toFixed(3)+' m²')+row('Profiles',parts.length);
 $('turn').disabled=mode!==2
}
function stop(){clearInterval(timer);timer=0;$('play').textContent='▶  Play tour'}
function view(i){mode=i;zoom=1;draw();message('Sample · Layout checked')}
$('modes').onclick=e=>{if(e.target.dataset.mode){stop();view(+e.target.dataset.mode)}};
$('list').onclick=e=>{let b=e.target.closest('button');if(b){stop();sel=+b.dataset.i;view(mode||1)}};
$('form').onsubmit=e=>{
 e.preventDefault();stop();let next=structuredClone(m);keys.forEach(k=>next[k]=+$(k).value);next.material=$('grade').value;
 if(!valid(next)){message('Parts exceed plate · Changes rejected',true);sync();return}
 m=next;view(mode)
};
$('reset').onclick=()=>{stop();m=structuredClone(sample);sel=2;angle=-.38;dims=true;sync();view(0)};
function edit(fn){
 const old=structuredClone(m.parts[sel]);fn(m.parts[sel]);
 if(!valid(m)){m.parts[sel]=old;message('Blocked · Check bounds and clearance',true);return}
 message('Placement accepted');draw()
}
$('turn').onclick=()=>edit(rotate);
onkeydown=e=>{if(e.key.toLowerCase()==='r'&&mode===2&&!e.target.matches('input,select'))$('turn').click()};
function point(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform($('plane').getScreenCTM().inverse())}
c.onpointerdown=e=>{
 stop();const i=e.target.dataset.part;if(mode&&i===undefined)return;
 if(mode)sel=+i;const p=m.parts[sel];
 drag={start:point(e),left:e.clientX,a:angle,x:p.x,y:p.y};c.setPointerCapture(e.pointerId);draw()
};
c.onpointermove=e=>{
 if(!drag)return;
 if(!mode){angle=Math.max(-1.1,Math.min(.6,drag.a+(e.clientX-drag.left)/220));draw()}
 if(mode===2){const q=point(e);edit(p=>{p.x=Math.round(drag.x+q.x-drag.start.x);p.y=Math.round(drag.y+q.y-drag.start.y)})}
};
c.onlostpointercapture=c.onpointercancel=c.onpointerup=()=>drag=null;
function magnify(n){zoom=Math.min(3,Math.max(.5,n));draw()}
$('fit').onclick=()=>magnify(1);$('plus').onclick=()=>magnify(zoom*1.2);$('minus').onclick=()=>magnify(zoom/1.2);
c.onwheel=e=>{e.preventDefault();magnify(zoom*(e.deltaY>0?.9:1.1))};
$('dim').onclick=()=>{dims=!dims;draw()};
$('play').onclick=()=>{
 if(timer)return stop();view(0);$('play').textContent='Ⅱ  Stop tour';const start=performance.now();
 timer=setInterval(()=>{let t=(performance.now()-start)/1000;
 if(t>=16){stop();return}
 mode=Math.floor(t/4);if(!mode)angle=-.67+.54*(1-Math.cos(t*Math.PI/4))/2;
 if(mode===1)sel=Math.floor(t*1.5)%6;draw()
 },65)
};
function download(body,type,ext){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type}));a.download=m.id+'-'+names[mode]+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
$('save').onclick=()=>download(JSON.stringify(m,null,2),'application/json','.json');
$('svg').onclick=()=>download(c.outerHTML.replace('<svg ','<svg width="1000" height="700" '),'image/svg+xml','.svg');
sync();view(0);
