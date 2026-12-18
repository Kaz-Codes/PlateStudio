const amber='#e8a542';
function remnant(notch=1200,depth=800,dia=600){
 return {id:'PL-2026-001',length:6000,width:2500,thickness:20,grade:'S355JR',notch,depth,dia,
 area:(sample.length*sample.width-notch*depth-Math.PI*(dia/2)**2)/1e6}
}
function mapped(y,rec,progress=1,dim=true){
 const scale=.15,x=dim?90:-450,top=y-187.5;
 g.save();g.translate(x,top);g.scale(scale,scale);
 const n=rec.notch,h=rec.depth,r=rec.dia/2;
 const outer=new Path2D('M0 '+h+'H'+n+'V0H6000V2500H0Z'),path=new Path2D(outer);
 if(r){path.moveTo(4200+r,1250);path.arc(4200,1250,r,0,Math.PI*2)}
 g.save();g.clip(path,'evenodd');
 const q=g.createLinearGradient(0,0,6000,1600);['#394748','#8d9a9c','#d2d9d8','#657378','#404b4e'].forEach((c,i)=>q.addColorStop(i/4,c));g.fillStyle=q;g.fillRect(0,0,6000,2500);g.drawImage(tex,0,0,6000,2500);
 g.fillStyle='rgba(2,38,29,'+(.68*progress)+')';g.fillRect(0,0,6000,2500);
 for(let i=0;i<6000;i+=250)line(i,0,i,2500,'#e5fff52b',4);
 for(let i=0;i<2500;i+=250)line(0,i,6000,i,'#e5fff52b',4);
 g.restore();g.strokeStyle=mint;g.lineWidth=20;g.setLineDash([17000*progress,18000]);g.stroke(outer);g.setLineDash([]);
 if(r){g.beginPath();g.arc(4200,1250,r,-Math.PI/2,2*Math.PI*clamp(progress*2-.95)-Math.PI/2);g.strokeStyle=amber;g.stroke()}
 if(n){g.strokeStyle=amber;g.lineWidth=11;g.setLineDash([48,38]);g.strokeRect(0,0,n,h)}
 g.restore();
 if(dim){
 g.save();g.globalAlpha=ease(progress*3-2);
 if(n){line(90+n*.075,top+h*.075,90+n*.075,top-47,amber,2);tx(n+' × '+h+' mm',90,top-64,31,amber,600,true)}
 if(r){line(720,y+r*scale,720,y+235,amber,2);tx('Ø '+rec.dia+' mm',720,y+277,32,amber,600,true,'center')}
 g.restore()
 }
}
const values=[...document.querySelectorAll('input')];
function update(){
 let a=values.map((el,i)=>{el.nextElementSibling.value=el.value+' mm';return +el.value});
 if(!a[0]||!a[1])a[0]=a[1]=0;
 let rec=remnant(...a);size(1080,610);bg();mapped(293,rec);
 document.getElementById('math').textContent='Original 15.000 m²   −   notch '+(a[0]*a[1]/1e6).toFixed(3)+' m²   −   opening '+(Math.PI*a[2]**2/4e6).toFixed(3)+' m²';
 document.querySelector('strong').textContent='Remaining area ≈ '+rec.area.toFixed(3)+' m²';
}
document.querySelector('form').oninput=update;
document.querySelector('button').onclick=()=>{document.querySelector('form').reset();update()};update()
