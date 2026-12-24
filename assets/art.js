/* Original procedural cover art. A deterministic seed keeps covers consistent. */
function paint(el){
 const c=el.getContext('2d'),type=el.dataset.art;
 let seed=214;function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
 const {sin,cos,exp,PI,pow}=Math,tau=PI*2;
 el.width=1440;el.height=900;c.scale(1.5,1.5)
 function path(p,fill,stroke,w=1){c.beginPath();p.forEach(a=>c.lineTo(...a));if(fill){c.closePath();c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
 function dot(x,y,r,col,line,w=1){c.beginPath();c.arc(x,y,r,0,tau);if(col){c.fillStyle=col;c.fill()}if(line){c.strokeStyle=line;c.lineWidth=w;c.stroke()}}
 function grad(a,b){let g=c.createLinearGradient(0,0,0,600);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,960,600)}
 function cross(x,y,col){path([[x-6,y],[x+6,y]],null,col,1.7);path([[x,y-6],[x,y+6]],null,col,1.7)}
 function mesh(){
 grad('#10112c','#312572')
 const flare=c.createRadialGradient(570,320,10,570,320,510);flare.addColorStop(0,'#5c41cc');flare.addColorStop(1,'#100f2c00');c.fillStyle=flare;c.fillRect(0,0,960,600)
 for(let i=0;i<3000;i++){dot(rnd()*960,rnd()*600,rnd()**4*1.6+.21,'#e2ddff'+(Math.floor(rnd()*170)+25).toString(16))}
 for(let j=0;j<12;j++)path([[j*88+40,0],[j*88+40,600]],null,'#dedcff16')
 for(let j=0;j<7;j++)path([[0,j*88+40],[960,j*88+40]],null,'#dedcff13')
 const peaks=(x,y)=>220+y*3.77-163*exp(-(((x-579+y*.76)/143)**2+((y-34)/21)**2))-109*exp(-(((x-143-y*2)/140)**2+((y-57)/25)**2))-136*exp(-(((x-905+y*1.7)/180)**2+((y-91)/31)**2))-45*sin(x*.009+y*.066)-20*sin(x*.016-y*.045)-9*sin(x*.027+y*.12)
 for(let y=0;y<=135;y++){
 const p=[];for(let x=-20;x<=980;x+=4)p.push([x,peaks(x,y)])
 const col='hsl('+(244+y*.08)+' 55% '+(18+10*sin(y*.12)+5*cos(y*.26))+'%)'
 path([...p,[980,830],[-20,830]],col)
 let g=c.createLinearGradient(0,0,920,0);g.addColorStop(0,'#888afb');g.addColorStop(.33,'#baadff');g.addColorStop(.62,'#f7eeff');g.addColorStop(.93,'#8d7bee')
 c.globalAlpha=.47+.3*sin(y*.2);path(p,null,g,1.3);c.globalAlpha=1
 for(let x=0;x<970;x+=9){let xx=x+2*sin(y/9);dot(xx,peaks(xx,y),.79+rnd()*.65,'#d4caffbb')}
 }
 let beacons=[[135,44,180],[275,60,126],[448,70,142],[558,34,70],[772,85,207],[856,57,124]]
 for(const [x,y,h] of beacons){
 let bottom=peaks(x,y),top=bottom-h
 path([[x,bottom],[x,top]],null,'#fff9dbbd',1.5)
 dot(x,bottom,4,'#ffffff')
 dot(x,top,6,'#ffb364');dot(x,top,12,null,'#ffd4a060',1)
 }
 let x=558,y=peaks(x,34);for(let r of [83,64,43,26])dot(x,y,r,'#ff9c5013','#ffc68dc0',1.5)
 dot(x,y,13,'#ff8a38','#ffe8ca',3)
 for(let i=0;i<9;i++)cross(30+113*i,33,'#c6c1ff80')
 }
 function land(){
 grad('#b5d9ec','#e2f6fb')
 for(let j=0;j<4;j++){
 c.save();c.translate(95+134*j,174-25*j);c.transform(1,-.11,0,1,0,0)
 c.beginPath();c.rect(0,0,371,355);c.clip();grad('#76b2cc','#ecfbff');dot(240,112,55,'#fff8d9')
 for(let i=0;i<5;i++){
 const p=[];for(let x=0;x<380;x+=2)p.push([x,154+i*47+36*sin(.02*x+i+j*.6)+16*sin(x*.045+i*4)+3*rnd()+7*sin(x*.081+j)])
 path([...p,[380,370],[0,370]],['#91c4d2','#5d99b0','#336e8e','#15455f','#112f47'][i])}
 c.strokeStyle='#eafaff';c.lineWidth=7;c.strokeRect(0,0,371,355)
 c.restore()
 }}
 function cubes(){
 grad('#ffceb3','#ffeed7')
 for(let i=-10;i<12;i++){path([[i*96,0],[i*96+1090,600]],null,'#b65e3822',1.6);path([[i*96,0],[i*96-1090,600]],null,'#b65e3822',1.6)}
 function cube(x,y,r,k){
 const p=[[x,y-r],[x+r,y-r*.48],[x,y],[x-r,y-r*.48],[x+r,y+r*.53],[x,y+r],[x-r,y+r*.53]]
 const f=(is,col)=>path(is.map(i=>p[i]),col,'#913e29',2)
 f([0,1,2,3],k?'#ff8c45':'#fff4df');f([3,2,5,6],k?'#ef5d28':'#ffbc88');f([1,4,5,2],k?'#aa361c':'#d97449')
 for(let i=1;i<r;i+=6){path([[x+i,y-.475*i],[x+i,y+r-.475*i]],null,'#66291f85',1.7)}
 }
 for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){
 let x=480+(a-b)*86,y=303+(a+b)*43
 if(Math.abs(a)+Math.abs(b)<=3)cube(x,y,72,(a+b)%2===0)}
 cube(480,168,109,true)
 }
 function curve(){
 grad('#b7e0d1','#e5f1d9')
 for(let j=0;j<110;j++){
 let p=[];for(let i=-5;i<970;i+=4){let y=444+j*.75-335/(1+exp(-(i-365-j*2.6)/94))+32*sin(i*.009+j*.025);p.push([i,y])}
 path(p,null,j%15?'#17604b93':'#173e36',j%15?1.1:2.7)
 }
 for(let i=0;i<430;i++){let x=rnd()*960,y=455-280/(1+exp(-(x-520)/85))+(rnd()+rnd()+rnd()-1.5)*194;dot(x,y,2+4*rnd(),i%7?'#164c40ac':'#eb744c')}
 c.setLineDash([9,9]);path([[488,35],[488,575]],null,'#144c38',2);c.setLineDash([])
 dot(488,299,18,'#fb753d','#fff6d9',4)
 }
 ;({video:land,cluster:cubes,threshold:curve,signal:mesh}[type]||mesh)()
 let data=c.getImageData(0,0,1440,900),buf=data.data;for(let i=0;i<buf.length;i+=4){let q=(rnd()-.5)*(type==='signal'?14:25);buf[i]+=q;buf[i+1]+=q;buf[i+2]+=q}c.putImageData(data,0,0)
}
document.querySelectorAll('canvas[data-art]').forEach(paint)
