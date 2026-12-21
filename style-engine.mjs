// Style recommendations are transparent, preference-based rules, not an LLM.
export const palettes={
 ivory:{label:'Ivory / beige',colors:['#ede1cc','#815036','#c2a05e'],metal:'gold',note:'Warm tortoiseshell and soft gold add definition to light neutrals.'},
 black:{label:'Black',colors:['#232323','#b8bdc6','#f5f1e8'],metal:'silver',note:'Silver and pearl details brighten black; matching black frames keep the look polished.'},
 navy:{label:'Navy / blue',colors:['#233c63','#c5a468','#eee9df'],metal:'gold',note:'Gold and navy create a classic contrast; pearls soften the combination.'},
 white:{label:'White',colors:['#ffffff','#b7bfc8','#2a3435'],metal:'silver',note:'Cool silver and dark frames create a crisp, minimal contrast.'},
 green:{label:'Olive / green',colors:['#677448','#b18d4e','#64452e'],metal:'gold',note:'Gold and brown tones complement earthy greens.'},
 pink:{label:'Pink / blush',colors:['#d8a3ae','#f0e4d9','#b9b8bc'],metal:'silver',note:'Pearls and silver balance soft pink without overpowering it.'},
 burgundy:{label:'Red / burgundy',colors:['#78313d','#c7a365','#30282a'],metal:'gold',note:'Rich burgundy pairs well with gold and understated dark frames.'},
 grey:{label:'Grey / charcoal',colors:['#737b83','#c3c8d0','#202428'],metal:'silver',note:'Silver and black make a cohesive cool-neutral combination.'}
};
const shapeFrames={round:['square','meridian','muse'],square:['orbit','gold','altitude'],oval:['meridian','gold','muse','square','orbit'],long:['meridian','square','muse'],heart:['orbit','gold','meridian']};
const dayFrames=['meridian','square','gold','orbit','muse'];
export function recommend({occasion='office',outfit='ivory',metal='auto',vibe='minimal',shape='unknown'}={}){
 const pal=palettes[outfit]||palettes.ivory, tone=metal==='auto'?pal.metal:metal;
 const pool=occasion==='outdoor'?['altitude','coast']:dayFrames;
 const ranked=pool.map((id,i)=>{let score=0; if(shapeFrames[shape]?.includes(id))score+=3;
 if(['gold','orbit','altitude'].includes(id)&&tone==='gold')score+=2;
 if(['square','muse','coast'].includes(id)&&tone==='silver')score+=2;
 if(['ivory','green','burgundy'].includes(outfit)&&id==='meridian')score+=3;
 if(['black','white','grey'].includes(outfit)&&id==='square')score+=3;
 if(vibe==='minimal'&&['orbit','gold','square'].includes(id))score+=2;
 if(vibe==='statement'&&['muse','coast','altitude'].includes(id))score+=4;
 if(occasion==='office'&&['meridian','square'].includes(id))score+=2;
 if(['evening','wedding'].includes(occasion)&&['muse','gold'].includes(id))score+=2;
 return {id,score,i};}).sort((a,b)=>b.score-a.score||a.i-b.i).map(x=>x.id);
 const hoop=tone==='silver'?'silver-hoop':'hoop', chain=tone==='silver'?'silver-layered':'layered';
 const formal=['evening','wedding'].includes(occasion), titles={office:'Polished professional',casual:'Everyday ease',evening:'Evening elegance',wedding:'Occasion ready',outdoor:'Weekend outdoors'};
 let pair=tone==='silver'?['diamond-stud','silver-mist']:['stud','solitaire'];
 if(occasion==='casual'||occasion==='outdoor')pair=tone==='silver'?['silver-hoop','silver-mist']:['hoop','gold-whisper'];
 if(occasion==='evening')pair=tone==='silver'?['crystal-drop','silver-layered']:vibe==='minimal'?['pearl','solitaire']:['emerald-drop','emerald-grace'];
 if(occasion==='wedding')pair=tone==='silver'?['crystal-drop','silver-layered']:vibe==='statement'?['royal-jhumka','royal-heritage']:['pearl','pearl-essence'];
 if(vibe==='statement'&&!formal)pair=tone==='silver'?['crystal-drop','silver-layered']:['gold-knot','bold-links'];
 if(metal==='rose')pair=['heart-stud','rose-heart'];
 const simpler=tone==='silver'?'diamond-stud':metal==='rose'?'heart-stud':'stud';
 const extra=tone==='silver'?['silver-hoop','silver-layered']:metal==='rose'?['heart-stud','rose-heart']:formal?['pearl','pearl-essence']:['gold-knot','layered'];
 return [
 {title:titles[occasion]||'Your signature look',items:{eyewear:ranked[0],earrings:pair[0],necklaces:pair[1]},reason:`${pal.note} ${metal==='rose'?'The rose-gold pendant and warm gold-tone earrings create a mixed warm-metal look.':(tone==='gold'?'Gold-tone':'Silver-tone')+' jewellery coordinates with your chosen finish.'}${metal!=='auto'&&metal!==pal.metal?' Your chosen finish takes priority over the suggested palette.':''}`},
 {title:'Less is more',items:{eyewear:ranked[1]||ranked[0],earrings:simpler,necklaces:null},reason:'A simpler combination with an open neckline. Great when your outfit already has texture or detail.'},
 {title:'A little extra',items:{eyewear:ranked[2]||ranked[0],earrings:extra[0],necklaces:extra[1]},reason:'Coordinated jewellery adds interest to a plain neckline. Try it with a solid-colour outfit.'}
 ];
}
// Landmark-based heuristic, valid only for roughly frontal, visible faces.
export function estimateShape(lm,w,h){if(!lm||lm.length<455)return null; const d=(a,b)=>Math.hypot((lm[a].x-lm[b].x)*w,(lm[a].y-lm[b].y)*h);const width=d(234,454),height=d(10,152),jaw=d(172,397),brow=d(127,356);if(width<20||![width,height,jaw,brow].every(Number.isFinite))return null;const ratio=height/width,j=jaw/width,b=brow/width;const e1=d(33,133),e2=d(263,362);if(Math.min(e1,e2)/Math.max(e1,e2)<.68)return null;if(ratio>1.63)return 'long';if(j>.80&&ratio<1.48)return 'square';if(j<.68&&b>.84)return 'heart';if(ratio<1.30)return 'round';return 'oval';}
