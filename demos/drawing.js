const $=id=>document.getElementById(id),parts=sample.parts;
let turn=90,stage='layout';
const p=parts[4].points;
const pts=()=>turn?p.map(([x,y])=>[980-y,x]):p;
function shape(a,fill='none',stroke='#35d995',w=4){return '<polygon points="'+a.join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'}
const label=(x,y,t,n=26,clr='#e8f0eb')=>'<text text-anchor="middle" fill="'+clr+'" x="'+x+'" y="'+y+'" font-size="'+n+'" font-family="Consolas,monospace">'+t+'</text>';
const path=(d,col='#aac8b9',w=1.6)=>'<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'"/>';
function dim(x,y,len,value,rot=0,offset=43){
return '<g transform="translate('+x+' '+y+') rotate('+rot+')">'+path('M0 0v-'+(offset+10)+'M'+len+' 0v-'+(offset+10)+'M0 -'+offset+'h'+len+'M-7 '+(7-offset)+'l14 -14M'+(len-7)+' '+(7-offset)+'l14 -14')+label(len/2,-offset-10,value,26,'#35d995')+'</g>'
}
function svg(mode){
 let body='',a=pts(),w=turn?980:1100,h=turn?1100:980;
 if(mode==='layout'){
 body='<g transform="translate(40 125) scale(.15)">'+path('M0 800H1200V0H6000V2500H0Z','#bed4c7',14)+'<circle cx="4200" cy="1250" r="300" stroke="#e8a542" stroke-width="16" fill="#090c0b"/>';
 for(let [i,x,y] of [[0,1350,140],[3,180,1310],[5,2320,1480]])body+=shape(parts[i].points.map(([u,v])=>[u+x,v+y]),'#40554c','#b2c1bb',12);
 body+=shape(a.map(([x,y])=>[x+3700-w/2,y+750-h/2]),'#177853','#35d995',18)+'</g>'+label(490,578,'6 000 × 2 500 mm   /   REMNANT');
 }else{
 let k=mode==='profile'?.46:.36,x=490-w*k/2,y=mode==='profile'?300-h*k/2:94,X=x+w*k,Y=y+h*k;
 body=shape(a.map(([u,v])=>[x+u*k,y+v*k]),mode==='profile'?'url(#steel)':'#1b3027');
 if(mode==='profile')body+=label(490,611,'CP-005   /   '+turn+'°   /   '+w+' × '+h+' mm');
 else{
 body+=dim(x,Y,h*k,h,-90)+dim(x,y,w*k,w);
 if(turn)body+=dim(X,y,500*k,500,90)+dim(x,Y,500*k,500,0).replace(/translate\([^)]*\)/,'translate('+x+' '+(Y+85)+')').replace(/v-53/g,'v-85');
 else body+=dim(X,y+480*k,500*k,500,90)+dim(x,y+480*k,500*k,500);
 body+=path('M'+x+' 580h'+w*k+'v7.2H'+x+'Z','#e8f0eb',2)+(turn?path('M'+(x+500*k)+' 580v7.2','#e8f0eb',2):'')+label(490,630,'FRONT   /   20 mm',22);
 body+=label(120,60,'PLAN   /   mm',21)+label(855,615,'CP-005',24);
 }}
 return '<svg xmlns="http://www.w3.org/2000/svg" width="980" height="650" viewBox="0 0 980 650" style="height:auto"><defs><linearGradient id="steel" x2="1" y2=".4"><stop stop-color="#515f61"/><stop offset=".46" stop-color="#d3dcdc"/><stop offset="1" stop-color="#495359"/></linearGradient><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">'+path('M0 32V0H32','#27372e',1)+'</pattern></defs><rect width="980" height="650" fill="#101a15"/><rect width="980" height="650" fill="url(#grid)"/>'+body+'</svg>'
}
function show(m){stage=m;if(m==='layout')turn=90;for(let id of ['layout','outline','drawing'])$(id).classList.toggle('on',m===id);$('rotate').disabled=m==='layout';$('rotate').style.visibility=m==='layout'?'hidden':'visible';$('view').innerHTML=svg(m==='outline'?'profile':m);$('data').innerHTML=[['Material','S355JR'],['Thickness','20 mm'],['Orientation',turn+'°'],['Overall size',turn?'980 × 1,100 mm':'1,100 × 980 mm'],['Profile area','0.790 m²']].map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')}
for(let id of ['layout','outline','drawing'])$(id).onclick=()=>show(id);
$('rotate').onclick=()=>{turn=90-turn;show(stage)};
function dxf(){let h=turn?1100:980;return [0,'SECTION',2,'HEADER',9,'$ACADVER',1,'AC1009',0,'ENDSEC',0,'SECTION',2,'ENTITIES',0,'POLYLINE',8,'0',66,1,70,1,10,0,20,0,30,0,...pts().flatMap(([x,y])=>[0,'VERTEX',8,'0',10,x,20,h-y,30,0]),0,'SEQEND',8,'0',0,'ENDSEC',0,'EOF',''].join('\r\n')}
function save(txt,ext){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt]));a.download='CP-005-'+turn+'deg.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
$('save').onclick=()=>save(svg('drawing'),'svg');$('cad').onclick=()=>save(dxf(),'dxf');show('layout')
