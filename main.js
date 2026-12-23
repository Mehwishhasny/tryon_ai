import {palettes,recommend,estimateShape} from './style-engine.mjs';
const $=id=>document.getElementById(id), canvas=$('view'), ctx=canvas.getContext('2d'), video=$('video');
const frames=[
 {id:'meridian',name:'Tortoise Classic',kind:'eyewear',material:'Acetate',asset:'meridian-front',thumb:'meridian',color:'#815036',tint:'clear',desc:'Warm tortoiseshell with a structured silhouette.'},
 {id:'gold',name:'Golden Aviator',kind:'eyewear',material:'Metal',asset:'gold-front',thumb:'gold',color:'#c0a063',tint:'clear',desc:'Delicate gold metal with a double bridge.'},
 {id:'square',name:'Urban Square',kind:'eyewear',material:'Acetate',asset:'square-front',thumb:'square',color:'#282727',tint:'clear',desc:'A clean black everyday frame.'},
 {id:'muse',name:'The Muse',kind:'eyewear',material:'Acetate',asset:'muse-front',thumb:'muse',color:'#282727',tint:'clear',desc:'A softly upswept cat-eye silhouette.'},
 {id:'orbit',name:'The Orbit',kind:'eyewear',material:'Metal',asset:'orbit-front',thumb:'orbit',color:'#c0a063',tint:'clear',desc:'Fine gold-tone round frames.'},
 {id:'altitude',name:'Altitude Sun',kind:'eyewear',material:'Sunglasses',asset:'altitude-front',thumb:'altitude',color:'#bf9a5a',tint:'smoke',desc:'Gold-tone aviator with dark lenses.'},
 {id:'coast',name:'Midnight Cat-Eye',kind:'eyewear',material:'Sunglasses',asset:'coast-front',thumb:'coast',color:'#282727',tint:'smoke',desc:'Bold dark sunglasses.'},
 {id:'pearl',name:'Pearl Drops',kind:'earrings',material:'Gold tone / pearl',asset:'pearl',color:'#c9ad70',desc:'A delicate pearl drop for an elegant look.'},
 {id:'hoop',name:'Golden Hoops',kind:'earrings',material:'Gold tone',asset:'hoop-single',thumb:'hoop',color:'#d2a64c',desc:'Polished rounded hoops.'},
 {id:'silver-hoop',name:'Silver Hoops',kind:'earrings',material:'Silver tone',asset:'hoop-single-silver',color:'#aaaeb0',desc:'A cool-tone polished hoop.'},
 {id:'stud',name:'Pearl Studs',kind:'earrings',material:'Pearl / gold tone',asset:'stud',color:'#d7c29b',desc:'A subtle everyday stud.'},
 {id:'layered',name:'Golden Layers',kind:'necklaces',material:'Gold tone',asset:'layered-fit',thumb:'layered',color:'#c9a45f',desc:'Two delicate chains with a pendant.'},
 {id:'silver-layered',name:'Silver Layers',kind:'necklaces',material:'Silver tone',asset:'layered-silver-fit',thumb:'layered-silver',color:'#aeb1b5',desc:'A silver-tone layered chain.'},
 {"id": "diamond-stud", "name": "Diamond Studs", "kind": "earrings", "material": "Silver tone / crystal", "asset": "diamond-stud", "color": "#c0c6cf", "metal": "silver", "style": "minimal", "fitScale": 0.046, "desc": "A small faceted crystal stud with a polished silver-tone setting."},
 {"id": "heart-stud", "name": "Heart Studs", "kind": "earrings", "material": "Gold tone", "asset": "heart-stud", "color": "#c9a45f", "metal": "gold", "style": "minimal", "fitScale": 0.053, "desc": "A small polished heart for everyday wear."},
 {"id": "gold-thread", "name": "Golden Threads", "kind": "earrings", "material": "Gold tone", "asset": "gold-thread", "color": "#c9a45f", "metal": "gold", "style": "minimal", "fitScale": 0.036, "desc": "Fine threader earrings with a tiny crystal accent."},
 {"id": "crystal-drop", "name": "Crystal Drops", "kind": "earrings", "material": "Silver tone / crystal", "asset": "crystal-drop", "color": "#bfc5cd", "metal": "silver", "style": "classic", "fitScale": 0.067, "desc": "Faceted teardrops for evening outfits."},
 {"id": "emerald-drop", "name": "Emerald Drops", "kind": "earrings", "material": "Gold tone / emerald colour", "asset": "emerald-drop", "color": "#c9a45f", "metal": "gold", "style": "statement", "fitScale": 0.07, "desc": "An emerald-coloured faceted stone in a gold-tone setting."},
 {"id": "gold-knot", "name": "Golden Knots", "kind": "earrings", "material": "Gold tone", "asset": "gold-knot", "color": "#c9a45f", "metal": "gold", "style": "statement", "fitScale": 0.09, "desc": "Sculptural polished knot earrings."},
 {"id": "royal-jhumka", "name": "Royal Jhumkas", "kind": "earrings", "material": "Gold tone / pearl", "asset": "royal-jhumka", "color": "#c9a45f", "metal": "gold", "style": "festive", "fitScale": 0.1, "desc": "Traditional bell-shaped earrings with pearl accents."},
 {"id": "gold-whisper", "name": "Golden Whisper", "kind": "necklaces", "material": "Gold tone", "asset": "gold-whisper", "color": "#c9a45f", "metal": "gold", "style": "minimal", "fitScale": 1.0, "desc": "A fine single gold-tone chain."},
 {"id": "silver-mist", "name": "Silver Mist", "kind": "necklaces", "material": "Silver tone", "asset": "silver-mist", "color": "#bfc5cd", "metal": "silver", "style": "minimal", "fitScale": 1.0, "desc": "A fine silver-tone everyday chain."},
 {"id": "pearl-essence", "name": "Pearl Essence", "kind": "necklaces", "material": "Pearl", "asset": "pearl-essence", "color": "#e3d7c7", "metal": "neutral", "style": "classic", "fitScale": 0.96, "desc": "A strand of softly luminous pearls."},
 {"id": "solitaire", "name": "Solitaire", "kind": "necklaces", "material": "Gold tone / crystal", "asset": "solitaire", "color": "#c9a45f", "metal": "gold", "style": "classic", "fitScale": 1.0, "desc": "A delicate chain with a round crystal pendant."},
 {"id": "gold-choker", "name": "Golden Choker", "kind": "necklaces", "material": "Gold tone", "asset": "gold-choker", "color": "#c9a45f", "metal": "gold", "style": "statement", "fitScale": 0.92, "desc": "A closer-fitting polished gold-tone collar."},
 {"id": "emerald-grace", "name": "Emerald Grace", "kind": "necklaces", "material": "Gold tone / emerald colour", "asset": "emerald-grace", "color": "#c9a45f", "metal": "gold", "style": "statement", "fitScale": 1.04, "desc": "A slender chain with an emerald-coloured pendant."},
 {"id": "rose-heart", "name": "Rose Heart", "kind": "necklaces", "material": "Rose gold tone", "asset": "rose-heart", "color": "#c68c7c", "metal": "rose", "style": "classic", "fitScale": 1.0, "desc": "A softly coloured rose-gold-tone heart pendant."},
 {"id": "bold-links", "name": "Bold Links", "kind": "necklaces", "material": "Gold tone", "asset": "bold-links", "color": "#c9a45f", "metal": "gold", "style": "statement", "fitScale": 1.04, "desc": "A statement chain of oval links."},
 {"id": "royal-heritage", "name": "Royal Heritage", "kind": "necklaces", "material": "Gold tone / pearl", "asset": "royal-heritage", "color": "#c9a45f", "metal": "gold", "style": "festive", "fitScale": 1.09, "desc": "An occasion necklace with crystal and pearl details."}
];
const oldStyles={pearl:'classic',hoop:'minimal','silver-hoop':'classic',stud:'minimal',layered:'classic','silver-layered':'classic'};
for(const f of frames){if(f.kind!=='eyewear'){f.metal=f.metal||(f.id.startsWith('silver-')?'silver':'gold');f.style=f.style||oldStyles[f.id]||'classic'}}
const categories=['eyewear','earrings','necklaces'], titleCase={eyewear:'Eyewear',earrings:'Earrings',necklaces:'Necklaces'};
const assetImages={};for(const name of new Set(frames.flatMap(f=>[f.asset,f.thumb||f.asset]))){const im=new Image();im.src=`assets/${name}.png`;im.onload=()=>{if(typeof source!=='undefined')redraw()};assetImages[name]=im}
let preferredSize=100;try{const v=Number(localStorage.getItem('tryon-eyewear-size'));if(v>=65&&v<=145)preferredSize=v}catch{}
const freshFit=(kind)=>({x:0,y:0,scale:kind==='eyewear'?preferredSize/100:1,rotation:0,drape:1,spacing:1,leftX:0,leftY:0,rightX:0,rightY:0});let fits=Object.fromEntries(categories.map(k=>[k,freshFit(k)]));let worn={eyewear:frames[0],earrings:null,necklaces:null};let selected=frames[0],filter='eyewear',favorites=new Set(),savedLooks=[];try{favorites=new Set(JSON.parse(localStorage.getItem('tryon-favorites')||'[]'));savedLooks=JSON.parse(localStorage.getItem('tryon-looks-v2')||'[]');if(!Array.isArray(savedLooks))savedLooks=[]}catch{}
let color=selected.color,tint=selected.tint||'clear';
function productImage(c,f,x,y,width,angle=0,mirror=false,top=false,drape=1){
 const im=assetImages[f.asset];if(!im?.complete||!im.naturalWidth)return;
 const h=width*im.naturalHeight/im.naturalWidth*drape;
 c.save();c.translate(x,y);c.rotate(angle);if(mirror)c.scale(-1,1);
 // Gentle contact shadow, scaled to the image rather than a heavy artificial outline.
 c.shadowColor=f.kind==='necklaces'?'rgba(68,37,22,.20)':'rgba(38,24,16,.15)';
 c.shadowBlur=Math.max(.4,width*.006);c.shadowOffsetY=width*.004;
 c.drawImage(im,-width/2,top?0:-h/2,width,h);c.restore();
}
const earProfiles={pearl:[.060,.50,.13],hoop:[.082,.53,.075],'silver-hoop':[.082,.53,.075],stud:[.050,.50,.50],'diamond-stud':[.046,.50,.50],'heart-stud':[.053,.50,.45],'gold-thread':[.030,.45,.027],'crystal-drop':[.060,.50,.10],'emerald-drop':[.063,.50,.09],'gold-knot':[.081,.43,.32],'royal-jhumka':[.088,.50,.085]};
function earPositions(p,w,h,t){
 const anchors=p.ears||[{x:p.x-p.width*.46,y:p.y+p.width*w/h*.27},{x:p.x+p.width*.46,y:p.y+p.width*w/h*.27}];
 const fw=p.width*w,roll=p.angle*(mirrored?-1:1),nx=Math.cos(roll),ny=Math.sin(roll);
 return anchors.map((q,i)=>{const side=(mirrored?1-i:i)===0?'left':'right';const x=(mirrored?1-q.x:q.x)*w,y=q.y*h;const center=(mirrored?1-p.x:p.x)*w;const along=(x-center)*nx+(y-p.y*h)*ny;const shift=along*((t.spacing||1)-1);return {side,i,x:x+shift*nx+t.x*w+(t[side+'X']||0)*fw,y:y+shift*ny+t.y*h+(t[side+'Y']||0)*fw}})
}
function drawEarring(c,e,q,w,p,t){
 const im=assetImages[e.asset];if(!im?.complete||!im.naturalWidth)return;
 const [scale,ax,ay]=earProfiles[e.id]||[.065,.5,.1];const width=p.width*w*scale*t.scale,height=width*im.naturalHeight/im.naturalWidth;
 c.save();c.translate(q.x,q.y);c.rotate(t.rotation+(e.id.includes('stud')||e.id==='gold-knot'?p.angle*(mirrored?-1:1)*.65:0));
 if((q.i===1)!==mirrored)c.scale(-1,1);c.shadowColor='rgba(40,25,19,.19)';c.shadowBlur=Math.max(.4,width*.025);c.shadowOffsetY=.5;c.drawImage(im,-width*ax,-height*ay,width,height);c.restore();
}
function drawAccessories(c,p,w,h){
 const m=mirrored?-1:1,xx=x=>mirrored?w-x*w:x*w,a=p.angle*m;
 const f=worn.eyewear;if(f){const t=fits.eyewear;productImage(c,f,xx(p.x)+t.x*w,p.y*h+t.y*h,p.width*w*t.scale,a+t.rotation)}
 const e=worn.earrings;if(e){const t=fits.earrings;earPositions(p,w,h,t).forEach(q=>drawEarring(c,e,q,w,p,t))}
 const n=worn.necklaces;if(n){const t=fits.necklaces;const q=p.neck||{x:p.x,y:p.y+p.width*w/h*.86,width:p.width*.84};const nw=q.width*w*t.scale*(n.fitScale||1)*(n.fitScale ? .90 : 1);const ny=q.y*h+t.y*h+(n.fitScale?p.width*w*.035:0)-(n.id==='gold-choker'?p.width*w*.045:0);
 // Necklace rests on the neckline; keep the chain's drape substantially wider than tall.
 productImage(c,n,xx(q.x)+t.x*w,ny,nw,a*.30+t.rotation,false,true,t.drape||1)}
}
function syncFit(){fit=fits[selected.kind];$('earFineTune').hidden=selected.kind!=='earrings';syncEarControls();$('jewelFitRow').hidden=selected.kind==='eyewear';$('jewelFitLabel').textContent=selected.kind==='necklaces'?'Chain drape':'Earring spacing';$('jewelFit').value=Math.round((selected.kind==='necklaces'?(fit.drape||1):(fit.spacing||1))*100);$('jewelFitOut').value=$('jewelFit').value+'%';$('size').value=Math.round(fit.scale*100);$('offsetY').value=Math.round(fit.y*1000);$('rotation').value=Math.round(fit.rotation*180/Math.PI);$('sizeOut').value=$('size').value+'%';$('yOut').value=$('offsetY').value;$('rotOut').value=$('rotation').value+'°'}
function choose(f){drag=null;selected=f;worn[f.kind]=f;color=f.color;tint=f.tint||'clear';syncFit();renderSelection();renderCatalog();renderSummary();redraw()}
function renderCatalog(){const grid=$('frameGrid');grid.replaceChildren();const metalFilter=$('catalogMetal').value, styleFilter=$('catalogStyle').value;const visible=frames.filter(f=>(f.kind===filter||(filter==='saved'&&favorites.has(f.id)))&&(filter==='eyewear'||((metalFilter==='all'||f.metal===metalFilter)&&(styleFilter==='all'||f.style===styleFilter))));$('catalogCount').textContent=visible.length+' designs';if(!visible.length){grid.innerHTML='<p class="empty">No matching designs. Try another filter or save a favourite.</p>';return}for(const f of visible){const b=document.createElement('button');b.className='frame-card'+(worn[f.kind]?.id===f.id?' selected':'');b.setAttribute('aria-pressed',String(worn[f.kind]?.id===f.id));const pic=document.createElement('img');pic.src=`assets/${f.thumb||f.asset}.png`;pic.alt='';b.append(pic);const text=document.createElement('span');text.className='card-copy';text.innerHTML=`<strong>${f.name}</strong><small>${f.material}</small>`;b.append(text);if(worn[f.kind]?.id===f.id){const check=document.createElement('span');check.className='check';check.textContent='✓';b.append(check)}b.onclick=()=>choose(f);grid.append(b)}}
function renderSelection(){$('frameName').textContent=selected.name;$('frameType').textContent=titleCase[selected.kind]+' · '+selected.material;$('frameDesc').textContent=selected.desc;$('lensRow').hidden=true;const fav=favorites.has(selected.id);$('favoriteBtn').setAttribute('aria-pressed',String(fav));$('favoriteBtn').textContent=fav?'♥':'♡';$('colors').replaceChildren();const sw=document.createElement('span');sw.className='finish-dot';sw.style.background=selected.color;$('colors').append(sw,document.createTextNode(' Original finish'));$('matchLook').hidden=selected.kind==='eyewear';$('removeItem').textContent=worn[selected.kind]?'Remove '+titleCase[selected.kind].toLowerCase():'Wear '+titleCase[selected.kind].toLowerCase()}
function renderSummary(){const e=$('lookSummary');e.replaceChildren();for(const k of categories){const b=document.createElement('button');b.className='look-chip'+(worn[k]?' on':'');b.textContent=titleCase[k]+(worn[k]?' ✓':' +');b.onclick=()=>{setFilter(k);if(worn[k]){selected=worn[k];syncFit();renderSelection()}};e.append(b)}}
function setFilter(k){if(filter!==k){$('catalogMetal').value='all';$('catalogStyle').value='all'}filter=k;$('jewelFilters').hidden=k==='eyewear';for(const t of $('filters').children){t.classList.toggle('active',t.dataset.filter===k);t.setAttribute('aria-pressed',String(t.dataset.filter===k))}if(categories.includes(k)){selected=worn[k]||frames.find(f=>f.kind===k);syncFit();renderSelection()}renderCatalog()}
$('catalogMetal').onchange=$('catalogStyle').onchange=renderCatalog;
const earKeys=['leftX','leftY','rightX','rightY'];
function syncEarControls(){for(const key of earKeys){const v=Math.round((fits.earrings[key]||0)*100);$('ear'+key).value=v;$('ear'+key+'Out').value=(v>0?'+':'')+v+'%'}}
for(const key of earKeys){$('ear'+key).oninput=()=>{fits.earrings[key]=Number($('ear'+key).value)/100;syncEarControls();redraw()}}
$('resetEars').onclick=()=>{fits.earrings=freshFit('earrings');syncFit();redraw();status('Earring adjustments reset.')};
$('jewelFit').oninput=()=>{const v=Number($('jewelFit').value)/100;if(selected.kind==='necklaces')fit.drape=v;else if(selected.kind==='earrings')fit.spacing=v;$('jewelFitOut').value=$('jewelFit').value+'%';redraw()};
$('filters').onclick=e=>{const b=e.target.closest('button');if(b)setFilter(b.dataset.filter)};$('favoriteBtn').onclick=()=>{favorites.has(selected.id)?favorites.delete(selected.id):favorites.add(selected.id);try{localStorage.setItem('tryon-favorites',JSON.stringify([...favorites]))}catch{}renderSelection();renderCatalog()};$('removeItem').onclick=()=>{const k=selected.kind;if(worn[k])worn[k]=null;else worn[k]=selected;renderSummary();renderSelection();renderCatalog();redraw()};
function renderLooks(){const root=$('savedLooks');root.replaceChildren();if(!savedLooks.length){root.textContent='No saved looks yet. Try a few accessories and save your combination.';return}savedLooks.forEach((look,i)=>{const row=document.createElement('div');row.className='saved-look';const thumbs=document.createElement('div');thumbs.className='look-thumbs';for(const id of Object.values(look.items||{})){const f=frames.find(x=>x.id===id);if(f){const im=document.createElement('img');im.src=`assets/${f.thumb||f.asset}.png`;im.alt=f.name;thumbs.append(im)}}const label=document.createElement('strong');label.textContent='Look '+(i+1);const apply=document.createElement('button');apply.className='outline';apply.textContent='Apply';apply.onclick=()=>{for(const k of categories){worn[k]=frames.find(f=>f.id===look.items?.[k]&&f.kind===k)||null;fits[k]={...freshFit(k),...look.fits?.[k]}}selected=worn.eyewear||worn.earrings||worn.necklaces||frames[0];setFilter(selected.kind);renderSummary();redraw();status('Saved look applied.')};const del=document.createElement('button');del.className='plain';del.textContent='Delete';del.onclick=()=>{savedLooks.splice(i,1);persistLooks()};row.append(thumbs,label,apply,del);root.append(row)})}
function persistLooks(){try{localStorage.setItem('tryon-looks-v2',JSON.stringify(savedLooks))}catch{}renderLooks()}
$('saveLook').onclick=()=>{if(!Object.values(worn).some(Boolean)){status('Choose at least one accessory first.');return}savedLooks.unshift({items:Object.fromEntries(categories.map(k=>[k,worn[k]?.id||null])),fits:JSON.parse(JSON.stringify(fits))});savedLooks=savedLooks.slice(0,12);persistLooks();status('Your accessory combination has been saved locally.')};
let source='sample', img=null, stream=null, raf=0, generation=0, mirrored=false, original=false, pose=null, automatic=false, lastTime=-1, lastDetect=0, mode=null, model=null, busy=false;
let fit=fits.eyewear;const samplePose={x:.505,y:.342,width:.42,angle:0,skew:0,ears:[{x:.309,y:.452},{x:.705,y:.451}],neck:{x:.505,y:.675,width:.34}};
function status(text){$('status').textContent=text}function label(text,note=text){$('trackingLabel').textContent=text;$('stageNote').textContent=note}function stageMessage(text=''){$('stageMessage').hidden=!text;$('stageMessage').textContent=text}
function defaultPose(){return {x:.5,y:.4,width:.55,angle:0,skew:0}}
function resize(w,h){const factor=Math.min(1,1100/Math.max(w,h));canvas.width=Math.max(1,Math.round(w*factor));canvas.height=Math.max(1,Math.round(h*factor))}
function draw(){const media=source==='camera'?video:img;if(!media||(source==='camera'&&video.readyState<2))return;const w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);ctx.save();if(mirrored){ctx.translate(w,0);ctx.scale(-1,1)}ctx.drawImage(media,0,0,w,h);ctx.restore();if(original||!pose)return;drawAccessories(ctx,pose,w,h)}
function redraw(){draw()}
function reset(){fit=fits[selected.kind]=freshFit(selected.kind);$('size').value=Math.round(fit.scale*100);$('offsetY').value=0;$('rotation').value=0;syncFit();updateFit()}
function updateFit(){fit.scale=Number($('size').value)/100;fit.y=Number($('offsetY').value)/1000;fit.rotation=Number($('rotation').value)*Math.PI/180;$('sizeOut').value=$('size').value+'%';$('yOut').value=$('offsetY').value;$('rotOut').value=$('rotation').value+'°';redraw()}
for(const id of ['size','offsetY','rotation'])$(id).oninput=updateFit;$('resetFit').onclick=reset;$('manualBtn').onclick=()=>{if(busy)return;automatic=false;trackingState='';pose=pose||defaultPose();label('Manual fit','MANUAL FIT');stageMessage();status('Drag the selected accessory or use the adjustment sliders.');redraw()};
$('compareBtn').onclick=()=>{original=!original;$('compareBtn').setAttribute('aria-pressed',String(original));$('compareBtn').textContent=original?'Show accessories':'Original';redraw()};$('mirrorBtn').onclick=()=>{mirrored=!mirrored;$('mirrorBtn').setAttribute('aria-pressed',String(mirrored));redraw()};
let drag=null;const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
canvas.addEventListener('pointerdown',e=>{if(original||!pose)return;
 if(selected.kind==='earrings'&&worn.earrings){const r=canvas.getBoundingClientRect(),w=canvas.width,h=canvas.height,t=fits.earrings;const x=(e.clientX-r.left)*w/r.width,y=(e.clientY-r.top)*h/r.height;
 const q=earPositions(pose,w,h,t).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];if(Math.hypot(q.x-x,q.y-y)>pose.width*w*.30)return;
 drag={side:q.side,x:e.clientX,y:e.clientY,px:t[q.side+'X']||0,py:t[q.side+'Y']||0,fw:pose.width*w};
 }else{if(automatic)return;drag={x:e.clientX,y:e.clientY,px:fit.x,py:fit.y}}canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(!drag)return;const r=canvas.getBoundingClientRect();if(drag.side){const t=fits.earrings;t[drag.side+'X']=clamp(drag.px+(e.clientX-drag.x)*canvas.width/r.width/drag.fw,-.25,.25);t[drag.side+'Y']=clamp(drag.py+(e.clientY-drag.y)*canvas.height/r.height/drag.fw,-.25,.25);syncEarControls()}else{fit.x=clamp(drag.px+(e.clientX-drag.x)/r.width,-.5,.5);fit.y=clamp(drag.py+(e.clientY-drag.y)/r.height,-.15,.15);$('offsetY').value=Math.round(fit.y*1000);$('yOut').value=Math.round(fit.y*1000)}redraw()});
for(const evt of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(evt,()=>drag=null);

// Real MediaPipe model. All frame processing remains in the browser.
const VERSION='0.10.21';
const CDN=`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${VERSION}`;
const MODEL='https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';
const mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&window.matchMedia('(pointer: coarse)').matches);
const cameraProfiles=mobile
 ? [{delegate:'CPU',mode:'IMAGE'},{delegate:'CPU',mode:'VIDEO'},{delegate:'GPU',mode:'IMAGE'}]
 : [{delegate:'GPU',mode:'VIDEO'},{delegate:'CPU',mode:'IMAGE'},{delegate:'CPU',mode:'VIDEO'}];
let sdkPromise=null, modelDelegate=null, profileIndex=0, searchSince=0, lastSeen=0, lastFrameTimestamp=0, trackingState='';
const frameCanvas=document.createElement('canvas');
const frameCtx=frameCanvas.getContext('2d',{alpha:false,willReadFrequently:true});
function getSDK(){
 if(!sdkPromise)sdkPromise=(async()=>{const {FaceLandmarker,FilesetResolver}=await import(`${CDN}/vision_bundle.mjs`);const files=await FilesetResolver.forVisionTasks(`${CDN}/wasm`);return {FaceLandmarker,files}})().catch(e=>{sdkPromise=null;throw e});
 return sdkPromise;
}
function frameFrom(media,max=720){
 const w=media.videoWidth||media.naturalWidth||media.width,h=media.videoHeight||media.naturalHeight||media.height;
 if(!w||!h)return null;
 const f=Math.min(1,max/Math.max(w,h)),fw=Math.max(1,Math.round(w*f)),fh=Math.max(1,Math.round(h*f));
 if(frameCanvas.width!==fw||frameCanvas.height!==fh){frameCanvas.width=fw;frameCanvas.height=fh}
 // Use an unmirrored, downscaled RGB snapshot rather than the hidden video texture.
 frameCtx.drawImage(media,0,0,fw,fh);
 return frameCanvas;
}
async function loadProfile(profile,id){
 if(id!==generation)return null;
 if(model&&modelDelegate===profile.delegate&&mode===profile.mode)return model;
 const {FaceLandmarker,files}=await getSDK();
 if(id!==generation)return null;
 // Keep the old usable model until a new one has successfully initialized.
 const fresh=await FaceLandmarker.createFromOptions(files,{
   baseOptions:{modelAssetPath:MODEL,delegate:profile.delegate},
   runningMode:profile.mode,numFaces:1,
   minFaceDetectionConfidence:.35,minFacePresenceConfidence:.35,minTrackingConfidence:.4
 });
 if(id!==generation){fresh.close();return null}
 const old=model;model=fresh;modelDelegate=profile.delegate;mode=profile.mode;
 if(old&&old!==fresh){try{old.close()}catch{}}
 return model;
}
function trackLabel(state,text,note,message=''){
 if(trackingState===state)return;
 trackingState=state;label(text,note);stageMessage(message);
}
async function activateCamera(id,from=0){
 if(id!==generation||source!=='camera')return;
 // Reset the old pose so accessories are not drawn over an unrelated location.
 automatic=false;pose=null;lastSeen=0;setBusy(true);
 trackingState='';trackLabel('loading','Loading model','LIVE · LOADING AI');
 status(from?'Trying a more compatible face detector. Please hold still.':'Loading the face detector. Internet is needed on the first use.');
 try{
   for(let i=from;i<cameraProfiles.length;i++){
     if(id!==generation||source!=='camera')return;
     try{
       const m=await loadProfile(cameraProfiles[i],id);
       if(!m||id!==generation||source!=='camera')return;
       profileIndex=i;automatic=true;lastTime=-1;lastDetect=0;searchSince=performance.now();
       trackLabel('search','Searching for face','LIVE · FIND YOUR FACE','Look straight at the camera in good light.');
       status('Position your face in the center, about an arm’s length from the camera.');
       return;
     }catch(e){console.warn('Face detector profile unavailable:',cameraProfiles[i],e)}
   }
   if(id!==generation)return;
   // If a fallback could not load, retain the working detector and keep scanning.
   if(from&&model){profileIndex=cameraProfiles.length-1;automatic=true;lastTime=-1;lastDetect=0;searchSince=performance.now();
     trackLabel('search','Searching for face','LIVE · FIND YOUR FACE','Face not detected yet. Face the camera in good light.');
     status('Compatibility check finished. Move closer, or upload a clear photo for automatic fitting.');return}
   automatic=false;pose=defaultPose();trackLabel('failed','Manual fit','MODEL UNAVAILABLE · MANUAL FIT');
   status('AI could not load. Check your connection and retry AI auto-fit, or upload a photo.');
 }finally{if(id===generation)setBusy(false)}
}
function facePose(lm){if(!lm||lm.length<455)return null;const w=canvas.width,h=canvas.height;const avg=(a,b)=>({x:(lm[a].x+lm[b].x)*.5,y:(lm[a].y+lm[b].y)*.5});let a=avg(33,133),b=avg(362,263);if(a.x>b.x)[a,b]=[b,a];const dx=(b.x-a.x)*w,dy=(b.y-a.y)*h,dist=Math.hypot(dx,dy),span=Math.hypot((lm[454].x-lm[234].x)*w,(lm[454].y-lm[234].y)*h);if(dist<8||!Number.isFinite(dist))return null;const eye1=Math.hypot((lm[33].x-lm[133].x)*w,(lm[33].y-lm[133].y)*h),eye2=Math.hypot((lm[263].x-lm[362].x)*w,(lm[263].y-lm[362].y)*h);const width=Math.min(dist*2.32,Math.max(dist*1.85,span*.94))/w;const x=(a.x+b.x)*.5,y=(a.y+b.y)*.5;let sides=[lm[234],lm[454]].sort((a,b)=>a.x-b.x);const chin=lm[152];const angle=Math.atan2(dy,dx),ux=Math.cos(angle),uy=Math.sin(angle),vx=-uy,vy=ux;
 const faceHeight=(chin.x-x)*w*vx+(chin.y-y)*h*vy;
 const ears=sides.map((q,i)=>{const side=i?1:-1;const qx=(q.x-x)*w,qy=(q.y-y)*h;const lateral=qx*ux+qy*uy+side*width*w*.038;const vertical=Math.max(width*w*.18,Math.min(width*w*.42,faceHeight*.43));return {x:x+(lateral*ux+vertical*vx)/w,y:y+(lateral*uy+vertical*vy)/h}});
 return {x,y,width,shape:estimateShape(lm,w,h),angle:Math.atan2(dy,dx),skew:Math.max(-.18,Math.min(.18,(eye1-eye2)/Math.max(1,eye1+eye2))),ears,neck:{x:chin.x,y:chin.y+width*w/h*.13,width:width*.87}}}
function smooth(p){if(!pose||!automatic){pose=p;return}const t=.4;pose.shape=p.shape;for(const k of ['x','y','width','angle','skew'])pose[k]+=t*(p[k]-pose[k]);for(let i=0;i<2;i++){if(!pose.ears)break;for(const k of ['x','y'])pose.ears[i][k]+=t*(p.ears[i][k]-pose.ears[i][k])}if(pose.neck){for(const k of ['x','y','width'])pose.neck[k]+=t*(p.neck[k]-pose.neck[k])}else pose.neck=p.neck;if(!pose.ears)pose.ears=p.ears}
function stopCamera(){cancelAnimationFrame(raf);raf=0;automatic=false;trackingState='';if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}video.srcObject=null;$('cameraBtn').innerHTML='<span class="btn-icon">◉</span> Start camera';$('liveDot').classList.remove('live')}
function setBusy(v){busy=v;$('autoBtn').disabled=v;$('manualBtn').disabled=v;$('sampleBtn').disabled=v;$('uploadBtn').disabled=v;$('cameraBtn').disabled=v&&source!=='camera'}
function loadImage(url){return new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(new Error('Image could not be opened.'));im.src=url})}
async function showSample(){const id=++generation;stopCamera();setBusy(false);source='sample';automatic=false;mirrored=false;$('mirrorBtn').setAttribute('aria-pressed','false');stageMessage();try{const p=await loadImage('assets/demo.jpg');if(id!==generation)return;img=p;resize(p.naturalWidth,p.naturalHeight);pose=JSON.parse(JSON.stringify(samplePose));reset();$('sourceTitle').textContent='Sample preview';label('Manual fit','SAMPLE PHOTO · MANUAL PREVIEW');status('Try accessories on the sample, or choose AI auto-fit to load the real model.');draw()}catch(e){status(e.message)}}
async function autoFit(){
 if(busy||(!img&&source!=='camera'))return;
 const id=generation;
 if(source==='camera'){await activateCamera(id,0);return}
 setBusy(true);automatic=false;label('Loading model','LOADING AI MODEL');
 status('Loading the face-landmark model. Internet is needed for the initial download.');
 try{
   let detected=null,ready=false;
   const frame=frameFrom(img,1000);
   if(!frame)throw new Error('Image is not available');
   for(const delegate of mobile?['CPU','GPU']:['GPU','CPU']){
     if(id!==generation)return;
     try{
       const m=await loadProfile({delegate,mode:'IMAGE'},id);
       if(!m||id!==generation)return;
       const result=m.detect(frame);ready=true;
       detected=facePose(result.faceLandmarks?.[0]);
       if(detected)break;
     }catch(e){console.warn('Image face detection failed:',e)}
   }
   if(id!==generation)return;
   if(!detected){
     automatic=false;
     label('Manual fit',ready?'NO FACE DETECTED · MANUAL FIT':'MODEL UNAVAILABLE · MANUAL FIT');
     status(ready?'No face detected. Try a clear front-facing photo or use the adjustment controls.':'AI could not load. Check your connection and retry AI auto-fit.');
     draw();return;
   }
   pose=detected;automatic=true;syncFit();label('AI fitted','PHOTO · AI FITTED');stageMessage();
   status('Face detected. Eyewear is fitted to facial landmarks; jewellery positions are estimated.');draw();renderRecommendations();
 }catch(e){
   if(id!==generation)return;
   automatic=false;pose=pose||defaultPose();label('Manual fit','MODEL UNAVAILABLE · MANUAL FIT');
   status('AI could not load. Check your connection and retry AI auto-fit.');console.warn(e);draw();
 }finally{if(id===generation)setBusy(false)}
}
function tick(now){
 if(source!=='camera'||!stream)return;
 if(video.readyState>=2&&video.videoWidth&&video.videoHeight){
   // A phone can rotate or change video dimensions while the camera is active.
   if(Math.abs(canvas.width/canvas.height-video.videoWidth/video.videoHeight)>.015){resize(video.videoWidth,video.videoHeight);pose=null}
   if(automatic&&!busy&&model&&video.currentTime!==lastTime&&now-lastDetect>=(mobile?115:55)){
     lastTime=video.currentTime;lastDetect=now;
     let p=null,failed=false;
     try{
       const frame=frameFrom(video,mobile?720:900);
       if(frame){
         const ts=Math.max(performance.now(),lastFrameTimestamp+1);lastFrameTimestamp=ts;
         const result=mode==='VIDEO'?model.detectForVideo(frame,ts):model.detect(frame);
         p=facePose(result.faceLandmarks?.[0]);
       }
     }catch(e){failed=true;console.warn('Tracking inference failed:',e)}
     if(p){
       const wasTracking=trackingState==='tracked';smooth(p);lastSeen=now;searchSince=now;
       trackLabel('tracked','Face tracked','LIVE · AI TRACKING');
       if(!wasTracking){status('Face detected. You can now try accessories.');renderRecommendations()}
     }else{
       if(!lastSeen||now-lastSeen>400)pose=null;
       if(!pose){
         trackLabel('search','Searching for face','LIVE · FIND YOUR FACE','Look straight at the camera in good light.');
         if((failed||now-searchSince>4200)&&profileIndex<cameraProfiles.length-1){
           void activateCamera(generation,profileIndex+1);
         }else if(failed&&profileIndex>=cameraProfiles.length-1){
           automatic=false;pose=null;trackLabel('failed','Tracking paused','LIVE · TRACKING PAUSED','Retry AI auto-fit, or upload a photo.');
           status('The browser could not process the camera frames. Retry AI auto-fit or upload a photo.');
         }else if(now-searchSince>8500){
           status('Still looking for a face. Move closer, remove dark glasses, and face the camera. You can also upload a clear photo.');
         }
       }
     }
   }
   draw();
 }
 raf=requestAnimationFrame(tick);
}
async function startCamera(){
 if(source==='camera'){await showSample();return}
 if(!navigator.mediaDevices?.getUserMedia){status('Camera requires HTTPS or localhost. Open the secure website or upload a photo.');return}
 const id=++generation;setBusy(true);status('Allow camera access when your browser asks.');
 try{
   const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:mobile?720:960},height:{ideal:mobile?960:720},frameRate:{ideal:24,max:30}},audio:false});
   if(id!==generation){s.getTracks().forEach(t=>t.stop());return}
   stream=s;source='camera';automatic=false;img=null;
   video.muted=true;video.playsInline=true;video.srcObject=s;await video.play();
   if(id!==generation)return;
   if(!video.videoWidth||!video.videoHeight){
     await new Promise((resolve,reject)=>{const timer=setTimeout(()=>{video.removeEventListener('loadedmetadata',done);reject(new Error('Camera metadata timeout'))},8000);function done(){clearTimeout(timer);resolve()}video.addEventListener('loadedmetadata',done,{once:true})});
   }
   if(id!==generation)return;
   resize(video.videoWidth,video.videoHeight);mirrored=true;$('mirrorBtn').setAttribute('aria-pressed','true');pose=null;
   reset();$('cameraBtn').textContent='■ Stop camera';$('liveDot').classList.add('live');$('sourceTitle').textContent='Live camera';
   label('Loading model','LIVE · LOADING AI');stageMessage();setBusy(false);
   raf=requestAnimationFrame(tick);await autoFit();
 }catch(e){
   if(id!==generation)return;
   await showSample();
   status(e.name==='NotAllowedError'?'Camera permission was denied. Allow camera access or upload a photo.':'Camera unavailable. Check whether another app is using it, or upload a photo.');
   console.warn('Camera start failed:',e);
 }
}
$('cameraBtn').onclick=startCamera;$('sampleBtn').onclick=showSample;$('autoBtn').onclick=autoFit;$('uploadBtn').onclick=()=>$('file').click();$('file').onchange=async e=>{const f=e.target.files?.[0];e.target.value='';if(!f)return;if(f.size>25*1024*1024){status('Please choose an image smaller than 25 MB.');return}const url=URL.createObjectURL(f);try{const p=await loadImage(url);++generation;stopCamera();setBusy(false);img=p;source='photo';automatic=false;mirrored=false;$('mirrorBtn').setAttribute('aria-pressed','false');resize(p.naturalWidth,p.naturalHeight);pose=defaultPose();reset();$('sourceTitle').textContent='Your photo';label('Manual fit','YOUR PHOTO · MANUAL FIT');stageMessage();draw();await autoFit()}catch(err){status('Could not read that image. Try a JPG, PNG or WebP.')}finally{URL.revokeObjectURL(url)}};
$('captureBtn').onclick=()=>{if(!img&&!stream)return;canvas.toBlob(blob=>{if(!blob){status('Could not save this image.');return}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='tryon-'+selected.id+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status('Your snapshot is ready in your browser downloads.')},'image/png')};
const dialog=$('infoDialog');function info(type){$('dialogTitle').textContent=type==='privacy'?'Your face stays yours.':'Your fitting room';$('dialogBody').innerHTML=type==='privacy'?'<p>Camera and uploaded photos are processed in your browser. The app does not upload them to a backend. Model files and code are fetched from jsDelivr and Google when AI fitting is requested.</p><p>Favourite accessory IDs, saved look settings and optional preferred eyewear size are stored locally. Outfit and style choices are processed locally. Facial proportions are not stored. Camera access starts after permission and can be stopped at any time.</p><p>Sample portrait and earlier accessory imagery are AI-generated design assets. The expanded jewellery collection is digitally rendered artwork, not photographs of actual products. Jewellery positions are estimated from facial landmarks; they are not a measured fit.</p>':'<p>1. Start your camera or upload a well-lit, front-facing photo.</p><p>2. Allow the AI model to load, then choose eyewear and jewellery. Adjust size or position if needed.</p><p>3. Compare the original, save a snapshot, or favourite a style. If AI is unavailable, manually drag the frame into place.</p>';dialog.showModal()};$('privacyBtn').onclick=()=>info('privacy');$('privacyFooter').onclick=()=>info('privacy');$('helpBtn').onclick=()=>info('help');$('closeDialog').onclick=$('dialogOkay').onclick=()=>dialog.close();window.addEventListener('pagehide',()=>{++generation;stopCamera()});
$('matchLook').onclick=()=>{if(selected.kind==='eyewear'){status('Choose an earring or necklace to find its matching pair.');return}const other=selected.kind==='earrings'?'necklaces':'earrings';const pairs={'diamond-stud':'silver-mist','heart-stud':'gold-whisper','gold-thread':'gold-whisper','crystal-drop':'silver-layered','emerald-drop':'emerald-grace','gold-knot':'layered','royal-jhumka':'royal-heritage',pearl:'pearl-essence',stud:'solitaire',hoop:'gold-whisper','silver-hoop':'silver-mist','gold-choker':'gold-knot','rose-heart':'heart-stud','bold-links':'gold-knot'};const id=pairs[selected.id]||Object.keys(pairs).find(k=>pairs[k]===selected.id);let f=frames.find(x=>x.id===id&&x.kind===other);if(!f)f=frames.find(x=>x.kind===other&&x.metal===selected.metal&&x.style===selected.style)||frames.find(x=>x.kind===other&&x.metal===selected.metal)||frames.find(x=>x.kind===other);worn[selected.kind]=selected;worn[other]=f;renderSummary();renderCatalog();renderSelection();if(original)$('compareBtn').click();redraw();status('Matching '+f.name+' added to your look.');};
renderCatalog();renderSelection();renderSummary();renderLooks();showSample();
function refreshFitPref(){$('fitPreference').textContent=preferredSize===100?'Default: 100%':`Preferred: ${preferredSize}%`}
$('rememberFit').onclick=()=>{preferredSize=Math.round(fits.eyewear.scale*100);try{localStorage.setItem('tryon-eyewear-size',String(preferredSize))}catch{}refreshFitPref();status(`Preferred eyewear size: ${preferredSize}%.`)};refreshFitPref();
const shapeNames={oval:'Oval',round:'Round',square:'Square',heart:'Heart',long:'Oblong'};
function renderRecommendations(){const detected=automatic&&pose?.shape;const shape=$('shape').value==='auto'?(detected||'unknown'):$('shape').value;
$('shapeStatus').textContent=detected?`Landmark estimate: ${shapeNames[detected]}. You can override it.`:'No frontal AI estimate available. Outfit and preferences still work.';
const options=Object.fromEntries(['occasion','outfit','metal','vibe'].map(k=>[k,$(k).value]));const pal=palettes[options.outfit];$('paletteName').textContent=pal.label+' · suggested palette';$('paletteReason').textContent=pal.note;$('paletteSwatches').replaceChildren();for(const hex of pal.colors){const el=document.createElement('i');el.style.background=hex;el.title=hex;$('paletteSwatches').append(el)}
const root=$('recommendations');root.replaceChildren();for(const rec of recommend({...options,shape})){const card=document.createElement('article');card.className='recommendation';const title=document.createElement('h3');title.textContent=rec.title;const thumbs=document.createElement('div');thumbs.className='recommendation-items';for(const id of Object.values(rec.items)){const item=frames.find(f=>f.id===id);if(!item)continue;const el=document.createElement('div');const im=document.createElement('img');im.src=`assets/${item.thumb||item.asset}.png`;im.alt='';const name=document.createElement('small');name.textContent=item.name;el.append(im,name);thumbs.append(el)}const why=document.createElement('p');why.textContent=rec.reason;const b=document.createElement('button');b.className='outline';b.textContent='Try this look ↗';b.onclick=()=>{for(const k of categories)worn[k]=frames.find(f=>f.id===rec.items[k]&&f.kind===k)||null;setFilter('eyewear');renderSummary();renderSelection();redraw();if(original)$('compareBtn').click();status(rec.title+' applied. Your fit adjustments are retained.');$('stage').scrollIntoView({behavior:'smooth',block:'center'})};card.append(title,thumbs,why,b);root.append(card)}}
$('styleForm').onsubmit=e=>{e.preventDefault();renderRecommendations()};for(const id of ['occasion','outfit','metal','vibe','shape'])$(id).addEventListener('change',renderRecommendations);renderRecommendations();
