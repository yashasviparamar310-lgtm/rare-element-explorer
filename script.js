// [symbol, number, English name, Hindi name, colour hex, colour English, colour Hindi, shells, English use, Hindi use]
const E=[
['Sc',21,'Scandium','स्कैंडियम','#c0c4cc','Silvery white','चांदी जैसा सफेद',[2,8,9,2],'Light aluminium alloys, sports gear','हल्के एल्युमिनियम मिश्रधातु, खेल सामान'],
['Y',39,'Yttrium','इट्रियम','#b8bcc4','Silvery white','चांदी जैसा सफेद',[2,8,18,9,2],'LEDs, lasers, TV phosphors','एलईडी, लेज़र, टीवी फॉस्फर'],
['La',57,'Lanthanum','लैंथेनम','#c9cdd3','Silvery white','चांदी जैसा सफेद',[2,8,18,18,9,2],'Camera lenses, hybrid car batteries','कैमरा लेंस, हाइब्रिड कार बैटरी'],
['Ce',58,'Cerium','सेरियम','#d0d0c8','Silvery white','चांदी जैसा सफेद',[2,8,18,19,9,2],'Catalytic converters, glass polishing','कैटेलिटिक कन्वर्टर, कांच पॉलिश'],
['Pr',59,'Praseodymium','प्रेजियोडिमियम','#d8e060','Silvery with a yellowish tint','हल्के पीलेपन के साथ चांदी जैसा',[2,8,18,21,8,2],'Strong magnets, yellow glass','मज़बूत चुंबक, पीला कांच'],
['Nd',60,'Neodymium','नियोडिमियम','#c8c8a0','Silvery with a yellowish tint','हल्के पीलेपन के साथ चांदी जैसा',[2,8,18,22,8,2],'Strongest magnets, wind turbines, EV motors','सबसे मज़बूत चुंबक, पवन टरबाइन, ईवी मोटर'],
['Pm',61,'Promethium','प्रोमीथियम','#7fffd4','Metallic, glows pale blue or green','धात्विक, हल्का नीला या हरा चमकता है',[2,8,18,23,8,2],'Luminous paint, nuclear batteries','चमकीला पेंट, परमाणु बैटरी'],
['Sm',62,'Samarium','समैरियम','#d0d0d0','Silvery white','चांदी जैसा सफेद',[2,8,18,24,8,2],'High-temperature magnets, cancer treatment','उच्च तापमान चुंबक, कैंसर उपचार'],
['Eu',63,'Europium','यूरोपियम','#e0e0e8','Silvery white','चांदी जैसा सफेद',[2,8,18,25,8,2],'Red colour in screens, euro banknote security','स्क्रीन में लाल रंग, यूरो नोट सुरक्षा'],
['Gd',64,'Gadolinium','गैडोलिनियम','#d8e0e8','Silvery white','चांदी जैसा सफेद',[2,8,18,25,9,2],'MRI contrast agent','एमआरआई कंट्रास्ट एजेंट'],
['Tb',65,'Terbium','टर्बियम','#c0d8c0','Silvery grey','चांदी जैसा स्लेटी',[2,8,18,27,8,2],'Green phosphors, sensors','हरे फॉस्फर, सेंसर'],
['Dy',66,'Dysprosium','डिस्प्रोसियम','#c8c8c0','Silvery','चांदी जैसा',[2,8,18,28,8,2],'Heat-proof magnets for EVs','ईवी के लिए गर्मी सहने वाले चुंबक'],
['Ho',67,'Holmium','होल्मियम','#d0c8c0','Silvery white','चांदी जैसा सफेद',[2,8,18,29,8,2],'Strongest magnetic field, lasers','सबसे तेज़ चुंबकीय क्षेत्र, लेज़र'],
['Er',68,'Erbium','अर्बियम','#e0b0c0','Silvery, with pink salts','चांदी जैसा, गुलाबी लवण',[2,8,18,30,8,2],'Fibre-optic internet amplifiers','फाइबर ऑप्टिक इंटरनेट एम्पलीफायर'],
['Tm',69,'Thulium','थूलियम','#c8d0d8','Silvery grey','चांदी जैसा स्लेटी',[2,8,18,31,8,2],'Portable X-ray machines, lasers','पोर्टेबल एक्स-रे मशीन, लेज़र'],
['Yb',70,'Ytterbium','इटर्बियम','#d8d8c8','Silvery with a slight yellow','हल्के पीले रंग के साथ चांदी जैसा',[2,8,18,32,8,2],'Atomic clocks, steel improvement','परमाणु घड़ी, स्टील सुधार'],
['Lu',71,'Lutetium','ल्यूटेशियम','#d0d8e0','Silvery white','चांदी जैसा सफेद',[2,8,18,32,9,2],'PET scan detectors, cancer therapy','पीईटी स्कैन डिटेक्टर, कैंसर थेरेपी']
];

// Approximate deposit regions, shared by all elements except promethium
const WORLD=[[41.8,109.97,'Bayan Obo, China'],[25.4,114.9,'Southern China'],[-28.86,122.55,'Mount Weld, Australia'],[35.48,-115.53,'Mountain Pass, USA'],[67.9,34.8,'Lovozero, Russia'],[-14.2,-51.9,'Brazil'],[-20.2,44.5,'Madagascar']];
const INDIA=[[9.0,76.5,'Chavara, Kerala'],[8.15,77.3,'Manavalakurichi, Tamil Nadu'],[18.3,83.9,'Srikakulam, Andhra Pradesh'],[19.36,84.98,'Chatrapur, Odisha'],[25.65,72.4,'Siwana, Rajasthan']];

const T={
 en:{uses:'Uses: ',sh:'Electron shells: ',z:'Atomic number ',nopm:'Promethium is radioactive and almost absent in nature, so no real deposits exist.'},
 hi:{uses:'उपयोग: ',sh:'इलेक्ट्रॉन कोश: ',z:'परमाणु क्रमांक ',nopm:'प्रोमीथियम रेडियोधर्मी है और प्रकृति में लगभग नहीं मिलता, इसलिए कोई वास्तविक भंडार नहीं है।'}
};

const langSel=document.getElementById('lang');
let cur=E[0];

// element grid
const grid=document.getElementById('grid');
E.forEach(e=>{
 const d=document.createElement('div');
 d.className='el';d.style.background=e[4];
 d.innerHTML=e[0]+'<small>'+e[1]+'</small>';
 d.onclick=()=>{cur=e;render()};
 grid.appendChild(d);
});
// maps (Fixed Bounds, Zero White Boxes & Guaranteed Location Pins)
function makeMap(id,center,zoom,isWorld){
 const m=L.map(id,{
  minZoom:isWorld?2:4,
  maxZoom:10,
  maxBounds:[[-85,-180],[85,180]],
  maxBoundsViscosity:1.0,
  zoomAnimation:false,
  fadeAnimation:false
 }).setView(center,zoom);

 const base='https://'+'server.'+'arcgisonline'+'.com/ArcGIS/rest/services/Canvas/';
 L.tileLayer(base+'World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',{
  attribution:'&copy; Esri',
  noWrap:true
 }).addTo(m);

 L.tileLayer(base+'World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}',{
  noWrap:true
 }).addTo(m);

 m.pins=L.layerGroup().addTo(m);
 return m;
}
const wm=makeMap('wmap',[20,25],2,true), im=makeMap('imap',[22,80],4,false);

function marks(m,list,color){
 m.pins.clearLayers();
 list.forEach(p=>{
  const lat=Array.isArray(p)?p[0]:p.lat;
  const lng=Array.isArray(p)?p[1]:p.lng;
  const label=Array.isArray(p)?p[2]:p.name;
  L.circleMarker([lat,lng],{
   radius:8,
   color:'#ffffff',
   weight:1.5,
   fillColor:color,
   fillOpacity:0.9
  }).bindPopup(label).bindTooltip(label).addTo(m.pins);
 });
}


// 3D atom
const box=document.getElementById('atom');
const scene=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(50,box.clientWidth/320,.1,100);
cam.position.z=14;
const ren=new THREE.WebGLRenderer({antialias:true});
ren.setSize(box.clientWidth,320);
box.appendChild(ren.domElement);
const ctl=new THREE.OrbitControls(cam,ren.domElement);
scene.add(new THREE.AmbientLight(0xffffff,.6));
const pl=new THREE.PointLight(0xffffff,1);pl.position.set(10,10,10);scene.add(pl);
let grp=new THREE.Group();scene.add(grp);
let electrons=[];

function buildAtom(e){
 scene.remove(grp);
 grp=new THREE.Group();electrons=[];
 const nuc=new THREE.Mesh(new THREE.SphereGeometry(1.1,32,32),new THREE.MeshStandardMaterial({color:e[4],emissive:e[4],emissiveIntensity:.3}));
 grp.add(nuc);
 e[7].forEach((n,i)=>{
  const r=2+i*1.1, tilt=Math.PI/2+(i%2?.4:-.3);
  const ring=new THREE.Mesh(new THREE.RingGeometry(r-.01,r+.01,64),new THREE.MeshBasicMaterial({color:0x5566aa,side:THREE.DoubleSide}));
  ring.rotation.x=tilt;grp.add(ring);
  const pivot=new THREE.Group();pivot.rotation.x=tilt;grp.add(pivot);
  const show=Math.min(n,12);
  for(let k=0;k<show;k++){
   const s=new THREE.Mesh(new THREE.SphereGeometry(.14,12,12),new THREE.MeshBasicMaterial({color:0x66ccff}));
   s.userData={r:r,a:k/show*Math.PI*2,sp:.02/(1+i*.3)};
   pivot.add(s);electrons.push(s);
  }
 });
 scene.add(grp);
}
(function loop(){
 requestAnimationFrame(loop);
 electrons.forEach(s=>{
  s.userData.a+=s.userData.sp;
  s.position.set(Math.cos(s.userData.a)*s.userData.r,0,Math.sin(s.userData.a)*s.userData.r);
 });
 ctl.update();
 ren.render(scene,cam);
})();

// page content
function render(){
 const hi=langSel.value==='hi', t=T[langSel.value], e=cur;
 document.getElementById('title').textContent=(hi?e[3]:e[2])+' ('+e[0]+') — '+t.z+e[1];
 document.getElementById('sw').style.background=e[4];
 document.getElementById('colname').textContent=hi?e[6]:e[5];
 document.getElementById('info').textContent=hi?e[3]+' एक दुर्लभ मृदा तत्व है।':e[2]+' is one of the 17 rare earth elements.';
 document.getElementById('uses').textContent=t.uses+(hi?e[9]:e[8]);
 document.getElementById('shells').textContent=t.sh+e[7].join(', ');
 buildAtom(e);
 if(e[0]==='Pm'){
  wm.pins.clearLayers();im.pins.clearLayers();
  document.getElementById('note').textContent=t.nopm;
 }else{
  document.getElementById('note').textContent='';
  marks(wm,WORLD,'#ff5252');marks(im,INDIA,'#ff9800');
 }
}
langSel.onchange=render;

// voice with Stop button & auto-stop on element change
const spkBtn=document.getElementById('speak');
const stopBtn=document.createElement('button');
stopBtn.id='stopSpeak';
stopBtn.textContent='⏹ Stop / रोकें';
stopBtn.style.cssText='margin-left:8px;padding:8px 14px;border:none;border-radius:8px;background:#ff5252;color:#fff;font-weight:bold;cursor:pointer;display:none;';
spkBtn.after(stopBtn);

function stopVoice(){
 speechSynthesis.cancel();
 stopBtn.style.display='none';
}

function playVoice(){
 stopVoice();
 const hi=langSel.value==='hi';
 const ids=['title','colname','info','uses','shells'];
 const text=ids.map(i=>document.getElementById(i).textContent).join('. ');
 const u=new SpeechSynthesisUtterance(text);
 u.lang=hi?'hi-IN':'en-IN';
 u.onstart=()=>{stopBtn.style.display='inline-block';};
 u.onend=()=>{stopBtn.style.display='none';};
 u.onerror=()=>{stopBtn.style.display='none';};
 speechSynthesis.speak(u);
}

spkBtn.onclick=playVoice;
stopBtn.onclick=stopVoice;

// Stop old voice & play new element automatically when clicked
const oldRenderFn=render;
render=function(){
 const wasSpeaking=speechSynthesis.speaking;
 stopVoice();
 oldRenderFn();
 if(wasSpeaking){
  playVoice();
 }
};

render();
