const cv=document.querySelector('canvas'),g=cv.getContext('2d'),mint='#35d995',white='#e8f0eb',muted='#acbfb6',dark='#101512';
let W,H;
const clamp=x=>Math.max(0,Math.min(x,1)),ease=x=>(x=clamp(x),x*x*(3-2*x));
function size(w,h){if(cv.width!==w||cv.height!==h){cv.width=W=w;cv.height=H=h}}
function tx(t,x,y,n,col=white,b=500,mono=false,align='left'){
 g.fillStyle=col;g.font=b+' '+n+'px '+(mono?'Consolas':'"Segoe UI",Arial');g.textAlign=align;g.fillText(t,x,y)
}
function line(x,y,a,b,color,w=1){g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.strokeStyle=color;g.lineWidth=w;g.stroke()}
function bg(){
 let r=g.createRadialGradient(W*.54,H*.56,0,W*.52,H*.55,W*.69);r.addColorStop(0,'#24322e');r.addColorStop(1,'#090e0c');g.fillStyle=r;g.fillRect(0,0,W,H);
 g.save();g.translate(W/2,H*.59);g.scale(1,.55);g.rotate(-.4);
 for(let i=-2200;i<2300;i+=82){line(i,-2300,i,2300,'#aecab511');line(-2300,i,2300,i,'#aecab511')}g.restore()
}
let seed=71;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
let tex=document.createElement('canvas');tex.width=2400;tex.height=1000;let ctx=tex.getContext('2d');
for(let j=0;j<37000;j++){let l=rnd()>.5?255:0;ctx.fillStyle='rgba('+l+','+l+','+l+','+rnd()*.11+')';ctx.fillRect(rnd()*2600-200,rnd()*1000,20+rnd()*360,.35+rnd())}
