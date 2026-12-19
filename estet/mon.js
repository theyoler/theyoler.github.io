// Món de blocs en 3D (three.js r128) i textures de les portes. Tot dibuixat per codi.
{
let sd=11;const R=()=>(sd=(sd*48271)%2147483647)/2147483647;
const pick=a=>a[R()*a.length|0];
// textura de 16x16 píxels
function tex(cols,paint){const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d');
  for(let y=0;y<16;y++)for(let x=0;x<16;x++){g.fillStyle=pick(cols);g.fillRect(x,y,1,1)}
  paint?.((x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)});return c}
const brickLines=k=>p=>{for(const y of[0,8])p(0,y,16,1,k);p(7,0,1,8,k);p(0,8,1,8,k);p(15,8,1,8,k)};
const T={
  grassTop:tex(['#6aa53c','#5f9a35','#74b044','#588f30']),
  dirt:tex(['#866043','#79553a','#94694a','#6b4a32']),
  brick:tex(['#8b8a90','#7f7e85','#97969c'],brickLines('#55545c')),
  slate:tex(['#3d3a46','#37343f','#45414f'],brickLines('#211f28')),
  quartz:tex(['#f2ece2','#ece5da','#f7f2ea'],p=>{p(0,15,16,1,'#d3c9bb');p(15,0,1,16,'#ddd4c7')}),
  pillar:tex(['#f5efe6','#efe8dd'],p=>{for(const x of[2,6,10,14])p(x,0,1,16,'#cfc4b4')}),
  oak:tex(['#4a2f17','#432a14','#52351b'],p=>{for(const y of[3,7,11,15])p(0,y,16,1,'#2a190a');p(4,0,1,3,'#2a190a');p(11,4,1,3,'#2a190a');p(6,8,1,3,'#2a190a');p(13,12,1,3,'#2a190a')}),
  log:tex(['#4b3620','#3e2c19','#5a4227'],p=>{for(const x of[3,8,13])p(x,0,1,16,'#2b1d0f')}),
  red:tex(['#a3262b','#962026','#b02c31'],p=>{p(0,0,16,1,'#c2444a');p(0,15,16,1,'#6c1519');p(7,0,1,16,'#82191e')}),
  gold:tex(['#f8d03c','#f2c52c','#ffe066'],p=>{p(0,0,16,1,'#fff3a0');p(0,0,1,16,'#fff3a0');p(0,15,16,1,'#b8860b');p(15,0,1,16,'#b8860b')}),
  lamp:tex(['#ffd98a','#ffc65c','#fff0b8'],p=>{p(0,0,16,1,'#8a5a22');p(0,15,16,1,'#8a5a22');p(0,0,1,16,'#8a5a22');p(15,0,1,16,'#8a5a22')}),
  win:tex(['#ffcf70','#ffc257','#ffdc8c'],p=>{p(0,0,16,1,'#5b3b1c');p(0,0,1,16,'#5b3b1c');p(8,0,1,16,'#5b3b1c');p(0,8,16,1,'#5b3b1c')}),
  leaf:tex(['#3d7a2b','#2f6321','#4a8c35','#244f19']),
  water:tex(['#3f76e4','#4a83ee','#3869d2','#6fa4ff'])
};
const gs=T.grassSide=tex(['#866043','#79553a','#94694a']);{const g=gs.getContext('2d');for(let x=0;x<16;x++){g.fillStyle=pick(['#6aa53c','#5f9a35']);g.fillRect(x,0,1,3+(R()*3|0))}}

// portes: 16x9 blocs
{const c=document.createElement('canvas');c.width=256;c.height=144;const g=c.getContext('2d');
  for(let y=0;y<9;y++)for(let x=0;x<16;x++){const m=Math.min(x,15-x),e=Math.min(y,8-y);
    let k='oak';if(m===0||e===0)k='slate';if(m===7)k='log';if(e===0&&m%3===2)k='lamp';if((m===0&&e===0)||(m===6&&y===5))k='gold';
    g.drawImage(T[k],x*16,y*16)}
  g.fillStyle='#0009';g.fillRect(127,0,2,144);
  document.documentElement.style.setProperty('--gate','url('+c.toDataURL()+')')}

function build(){
  const blocks=new Map(),key=(x,y,z)=>x+','+y+','+z;
  const put=(k,x,y,z)=>blocks.set(key(x,y,z),[k,x,y,z]);
  const sym=(k,x,y,z)=>{put(k,x,y,z);put(k,-x,y,z)};
  const box=(k,x0,x1,y0,y1,z0,z1)=>{for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)sym(k,x,y,z)};
  // terreny i muntanyes
  for(let x=-64;x<=64;x++)for(let z=-46;z<=40;z++){
    const far=Math.max(0,Math.abs(x)-27,(-z-18)*1.1),h=Math.round(Math.min(17,far*.5)*(0.75+.35*Math.sin(x*.23)*Math.cos(z*.19))+(far>2?Math.sin(x*.5+z*.3):0));
    for(let y=Math.max(0,h-2);y<=Math.max(0,h);y++)put(h>12&&y===h?'quartz':h>8?'slate':y===Math.max(0,h)?'grass':'dirt',x,y,z)}
  // camí, base i escales
  box('brick',0,3,0,0,7,40);box('brick',0,23,1,3,-14,5);box('quartz',0,23,3,3,5,5);
  for(let s=0;s<3;s++)box('quartz',0,6,1,3-s,6+s*2,7+s*2);
  // cos central
  box('quartz',0,10,4,14,-10,1);box('oak',0,10,9,9,1,1);
  for(const x of[3,6,9])for(const y of[5,6,7,10,11,12])sym('win',x,y,1);
  for(const y of[11,12])sym('win',0,y,1);
  box('oak',0,1,4,7,1,1);box('gold',2,2,4,8,1,1);box('gold',0,1,8,8,1,1);
  // pòrtic
  for(const x of[2,5,8,10]){box('pillar',x,x,4,13,4,4);sym('gold',x,13,4)}
  box('quartz',0,11,14,14,0,5);
  for(let k=0;k<7;k++)box('red',0,12-k*1,15+k,15+k,-11+k,5-k);
  // llanterna central
  box('quartz',0,3,20,24,-7,-1);for(const y of[21,22,23]){box('win',0,2,y,y,-1,-1)}
  for(let k=0;k<4;k++)box('red',0,4-k,25+k,25+k,-8+k,k);put('gold',0,29,-4);put('gold',0,30,-4);put('lamp',0,31,-4);
  // ales
  box('quartz',11,18,4,11,-9,0);box('oak',11,18,8,8,0,0);
  for(const x of[12,14,16])for(const y of[5,6,9,10])sym('win',x,y,0);
  for(let k=0;k<4;k++)box('red',11,18,12+k,12+k,-10+k,1-k);
  // torres
  box('quartz',18,22,4,18,-5,2);box('oak',18,22,12,12,-5,2);
  for(const y of[6,7,8,14,15,16])sym('win',20,y,2);
  for(const y of[9,10,11])sym('red',20,y,3);
  for(let k=0;k<4;k++)box('red',17+k,23-k,19+k,19+k,-6+k,3-k);sym('gold',20,23,-1);sym('lamp',20,24,-1);
  // pissarra i or (proposta de Gemini)
  box('slate',0,23,1,2,-14,5);for(let s=0;s<3;s++)box('quartz',0,6,1,3-s,6+s*2,7+s*2);
  box('slate',0,12,15,15,5,5);for(let k=0;k<7;k++)sym('slate',12-k,15+k,5-k);
  box('slate',11,18,12,12,1,1);box('slate',17,23,19,19,3,3);for(let k=0;k<4;k++){sym('slate',17+k,19+k,3-k);sym('slate',23-k,19+k,3-k)}
  for(let x=0;x<=10;x+=2)sym('gold',x,14,5);sym('gold',20,12,3);sym('red',20,8,3);
  // balustrada
  for(let x=7;x<=23;x++)sym(x%4===3?'lamp':'brick',x,4,5);
  // fonts
  for(const z0 of[17]){for(let x=8;x<=16;x++)for(let z=z0-4;z<=z0+4;z++){const e=x===8||x===16||z===z0-4||z===z0+4;sym(e?'quartz':'water',x,1,z)}
    for(let y=1;y<=5;y++)sym('pillar',12,y,z0);
    for(let x=10;x<=14;x++)for(let z=z0-2;z<=z0+2;z++)if(Math.abs(x-12)+Math.abs(z-z0)<3)sym('quartz',x,4,z);
    for(const[a,b]of[[2,0],[-2,0],[0,2],[0,-2]])for(let y=2;y<=5;y++)sym('water',12+a*1.0+(a?Math.sign(a):0),y,z0+b+(b?Math.sign(b):0));
    sym('water',12,6,z0);sym('water',12,7,z0)}
  // fanals i xiprers
  for(const z of[13,19,25,31]){sym('log',5,1,z);sym('log',5,2,z);sym('lamp',5,3,z)}
  const cyp=(x,z,h)=>{sym('log',x,1,z);for(let y=2;y<h;y++){sym('leaf',x,y,z);if(y<h-2)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])sym('leaf',x+a,y,z+b)}};
  cyp(7,10,9);cyp(19,12,11);cyp(19,20,10);cyp(25,8,13);cyp(8,24,8);
  const tree=(x,z,h)=>{for(let y=1;y<h;y++)sym('log',x,y,z);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let y=0;y<4;y++)if(Math.abs(a)+Math.abs(b)<(y>1?3:4))sym('leaf',x+a,h-1+y,z+b)};
  tree(15,27,5);tree(24,18,6);tree(25,28,6);
  // només les cares que la càmera pot veure (davant, costats i dalt), unides per material
  const solid=(x,y,z)=>{const b=blocks.get(key(x,y,z));return b&&b[0]!=='water'},by={};
  const F=[[0,0,1,[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],[1,0,0,[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]],[-1,0,0,[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],[0,1,0,[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]]];
  for(const[k,x,y,z]of blocks.values())for(const[nx,ny,nz,...q]of F){
    if(solid(x+nx,y+ny,z+nz)||(k==='water'&&blocks.has(key(x+nx,y+ny,z+nz)))||(nx>0&&x>30)||(nx<0&&x<-30))continue;
    const name=k==='grass'&&!ny?'grassSide':k==='grass'?'grassTop':k,o=by[name]??={p:[],n:[],u:[],i:[]},s=o.p.length/3;
    q.forEach((c,i)=>{o.p.push(x+c[0]/2,y+c[1]/2,z+c[2]/2);o.n.push(nx,ny,nz);o.u.push(i===1||i===2?1:0,i>1?1:0)});
    o.i.push(s,s+1,s+2,s,s+2,s+3)}
  return by}

window.startWorld=(canvas,calm)=>{
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(50,1,.5,400);
  const ren=new THREE.WebGLRenderer({canvas,antialias:true});ren.outputEncoding=THREE.sRGBEncoding;
  ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFShadowMap;
  const sky=document.createElement('canvas');sky.width=2;sky.height=64;{const g=sky.getContext('2d'),q=g.createLinearGradient(0,0,0,64);
    [[0,'#1c1650'],[.35,'#55308a'],[.58,'#c9507c'],[.76,'#ff9450'],[1,'#ffc46b']].forEach(a=>q.addColorStop(...a));g.fillStyle=q;g.fillRect(0,0,2,64)}
  const st=new THREE.CanvasTexture(sky);st.encoding=THREE.sRGBEncoding;scene.background=st;scene.fog=new THREE.Fog('#c86a78',95,220);
  const map=c=>{const t=new THREE.CanvasTexture(c);t.magFilter=THREE.NearestFilter;t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
  const lam=(n,o={})=>new THREE.MeshLambertMaterial({map:map(T[n]),...o});
  const glow=n=>{const m=lam(n);m.emissive=new THREE.Color('#fff');m.emissiveMap=m.map;m.emissiveIntensity=.85;return m};
  const mat={lamp:glow('lamp'),win:glow('win'),water:lam('water',{transparent:true,opacity:.85,emissive:new THREE.Color('#16336e')})},by=build();let tris=0;
  for(const k in by){const o=by[k],g=new THREE.BufferGeometry(),mt=mat[k]||lam(k);mt.shadowSide=THREE.FrontSide;tris+=o.i.length/3;
    g.setAttribute('position',new THREE.Float32BufferAttribute(o.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(o.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(o.u,2));g.setIndex(o.i);
    const me=new THREE.Mesh(g,mt);me.castShadow=k!=='water'&&k!=='lamp';me.receiveShadow=true;scene.add(me)}
  scene.add(new THREE.HemisphereLight('#8a76d0','#4a2c33',.6));
  const sun=new THREE.DirectionalLight('#ff9f5c',1.25);sun.position.set(-55,30,34);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;
  Object.assign(sun.shadow.camera,{left:-60,right:60,top:50,bottom:-40,near:1,far:180});scene.add(sun);
  for(const[x,y,z]of[[-12,6,21],[12,6,21],[0,9,4],[-20,16,5],[20,16,5],[0,24,1]]){const p=new THREE.PointLight('#ffaa44',1.1,26,1.5);p.position.set(x,y,z);scene.add(p)}
  // sol quadrat, estrelles i núvols de blocs
  const plain=(c,o)=>new THREE.MeshBasicMaterial({color:c,fog:false,transparent:true,...o});
  for(const[s,c,o]of[[58,'#ffb46a',.25],[44,'#ffd08a',.35],[32,'#fff3c4',1]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(s,s),plain(c,{opacity:o}));m.position.set(0,26,-150-s/10);scene.add(m)}
  const bc=new THREE.Group();bc.position.set(0,86,-4);for(const[w,c,o]of[[.7,'#fff8d6',.75],[1.8,'#ffd166',.28]])bc.add(new THREE.Mesh(new THREE.BoxGeometry(w,110,w),plain(c,{opacity:o,depthWrite:false})));scene.add(bc);
  const cl=new THREE.Group(),cm=plain('#ffd9dc',{opacity:.5});for(let i=0;i<26;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(10+(R()*5|0)*4,2,6+(R()*3|0)*4),cm);m.position.set(R()*280-140,52+R()*34,-60-R()*70);cl.add(m)}scene.add(cl);
  const sm=plain('#fff',{opacity:.8});for(let i=0;i<70;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.8,.8),sm);m.position.set(R()*360-180,85+R()*90,-170);scene.add(m)}
  let q=Math.min(devicePixelRatio,1.25);
  const size=()=>{const w=innerWidth,h=innerHeight;ren.setPixelRatio(q);ren.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?62:50;cam.updateProjectionMatrix();one(performance.now())};
  function one(t){const a=calm?0:t/1000,z=innerWidth<innerHeight?92:74;cam.position.set(Math.sin(a*.12)*13,13+Math.sin(a*.17)*2,z+Math.cos(a*.1)*3);cam.lookAt(0,innerWidth<innerHeight?22:26,-4);
    mat.water.map.offset.y=Math.floor(a*8)/16;bc.rotation.y=a*.8;cl.position.x=Math.sin(a*.01)*40;ren.render(scene,cam)}
  addEventListener('resize',size);size();ren.shadowMap.autoUpdate=false;
  // 30 imatges per segon com a màxim; si l'ordinador no arriba, baixa la resolució i al final atura la càmera
  if(!calm){let last=0,prev=0,slow=0,seen=0,stop=false;
    const loop=t=>{if(stop)return;requestAnimationFrame(loop);const d=t-prev;prev=t;if(d>400)return void(seen=slow=0); if(d>55)slow++;
      if(++seen>=40){if(slow>20){if(q>.5){q=q>.8?.75:.5;size()}else stop=true}seen=slow=0}
      if(document.hidden||t-last<30)return;last=t;one(t)};requestAnimationFrame(loop)}
  window.worldInfo=()=>({tris,q,ren,one});
};
}
