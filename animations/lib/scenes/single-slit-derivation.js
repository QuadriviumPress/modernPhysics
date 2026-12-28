// Derive the single-slit intensity in nine steps. Diagrams, equations and
// wording are all functions of one timeline, so playing, scrubbing and
// stepping backward show the same frames.
import { COLORS } from '../style.js'
import { angleForPhase, chainPoint, edgePhase, intensityRatio } from '../models/single-slit.js'

const $=id=>document.getElementById(id), pi=Math.PI, {sin,cos}=Math
const frac=(a,b)=>'<span class="frac"><span>'+a+'</span><span>'+b+'</span></span>'
const x=frac('β','2'), sinc=frac('sin(β/2)','β/2')
const steps=[
 ['How far behind?', 'Δ = a sin θ','β = '+frac('2π','λ')+' <b>a sin θ</b>',
 'Light from the lower edge travels an extra distance Δ to reach the same wavefront. Each wavelength adds 2π radians of phase.'],
 ['Add the strips','θ = 0 &nbsp; ⇒ &nbsp; β = 0','<b>E₀</b> = N × '+frac('<b>E₀</b>','N'),
 'Look straight ahead. Divide the slit into N equal strips. Their electric fields point in phase, so the arrows add tip to tail into one straight line.'],
 ['Bend the chain','β = '+frac('2πa','λ')+' sin θ','Arc length = <b>E₀</b>',
 'Move off axis. Each successive strip adds the same phase increment. As N grows, the arrows trace a circular arc. Their lengths stay fixed.'],
 ['Find the radius','<b>E₀</b> = <i>R</i> β','<i>R</i> = '+frac('<b>E₀</b>','β'),
 'The radii turn through the same angle as the tangent arrows. In radians, arc length equals radius times angle. Divide by β to find R.'],
 ['Bisect the chord','sin '+x+' = '+frac('<em>E</em>/2','<i>R</i>'),'<em>E</em> = 2<i>R</i> sin '+x,
 'The red chord joins the first tail to the last tip. Bisect the isosceles triangle. The side opposite β/2 is half the chord. Multiply by 2R.'],
 ['Replace the radius','<em>E</em> = 2 '+frac('<b>E₀</b>','β')+' sin '+x,frac('<em>E</em>','<b>E₀</b>')+' = '+sinc,
 'Substitute the radius, divide by E₀, then move the factor of two into the denominator. This ratio is the signed field relative to the center.'],
 ['Square the field','I ∝ E² &nbsp; &nbsp; I₀ ∝ E₀²',frac('I','I₀')+' = ('+frac('<em>E</em>','<b>E₀</b>')+')² = ('+sinc+')²',
 'The detector measures intensity. Squaring removes the sign of the field. At the center the arc straightens, so the limiting ratio is one.'],
 ['Close the circle','β = 2π &nbsp; ⇒ &nbsp; sin π = 0','a sin θ = λ',
 'When the path difference reaches one wavelength, the last arrow lands on the first tail. The field vanishes. This is the first dark fringe.'],
 ['Explore the pattern','β = '+frac('2πa','λ')+' sin θ',frac('I','I₀')+' = ('+sinc+')²',
 'Find the first dark fringe. Now double the slit width. Where does the new minimum fall?']
]
// The arc is blue and the chord red, as in the neighboring phasor figure.
const {blue,red,green,gray,ink}=COLORS
for(const [name,color] of [['arc',blue],['chord',red],['radius',green]]){
 document.documentElement.style.setProperty('--'+name,color)
}
const wavelength=.5 // micrometers
const line=(a,b,c=gray,w=1.5,attr='')=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" ${attr}/>`
const label=(a,b,s,c=ink,attr='')=>`<text x="${a}" y="${b}" text-anchor="middle" fill="${c}" ${attr}>${s.replace(/^[aERβθN](?=₀?$|\/2$| = )/,'<tspan font-style="italic">$&</tspan>')}</text>`
const path=(pts,c,w=2,fill='none')=>`<polyline points="${pts.join(' ')}" stroke="${c}" stroke-width="${w}" fill="${fill}"/>`
function arrow(a,b,c){
 const t=Math.atan2(b[1]-a[1],b[0]-a[0])
 const tip=d=>[b[0]-7*cos(t+d),b[1]-7*sin(t+d)]
 return line(a,b,c,2.5)+path([tip(.5),b,tip(-.5)],c,2.5)
}
const points=(n,f)=>Array.from({length:n+1},(_,j)=>f(j/n))
const dash='stroke-dasharray="5 5"'
const fade=(o,s)=>o<=0?'':o>=1?s:`<g opacity="${o.toFixed(4)}">${s}</g>`
const mix=(a,b,p)=>a+(b-a)*p
const mixPt=(a,b,p)=>a.map((v,i)=>mix(v,b[i],p))

// Every diagram is a pure function of the timeline. Each step settles by
// u = .78, and its settled frame is the next step's opening frame.

// The aperture slides left as it opens into strips, clearing room for the chain.
function aperture(open,strips,o=1){
 const X=132-77*open, n=12, h=170/n
 let s=line([X,65],[X,128],gray,9)+line([X,298],[X,365],gray,9)
 let cells=''
 for(let j=0;j<n;j++)cells+=line([X,128+h*j+1.5],[X,128+h*(j+1)-1.5],blue,5)
 return fade(o,s+fade(strips,cells))
}
// tilt runs from 1 (off axis) to 0 (straight ahead); rays is their opacity.
function slit(t,tilt=1,rays=1){
 const A=[132,128],B=[132,298]
 const ray=(p,d)=>[p[0]+d*cos(t),p[1]-d*sin(t)]
 const C=ray(B,170*sin(t))
 let s=label(240,36,'Parallel rays to a distant detector')
 for(let i=3;i<7;i++)s+=line([16+16*i,125],[16+16*i,301],gray,1)
 s+=line(A,C,gray,2,dash)+line(B,[425,298],gray,1,dash)
 s+=arrow(A,ray(A,118),blue)+arrow(B,ray(B,318),blue)
 s+=line(B,C,red,5)+line([42,128],[42,298],gray)+line([35,128],[49,128])+line([35,298],[49,298])+label(24,218,'a',ink)
 s+=path(points(24,v=>[B[0]+111*cos(t*v),B[1]-111*sin(t*v)]),green)
 s+=fade(tilt,label(187,291,'Δ',red)+label(265,275,'θ',green)+label(149,190,'θ',green)+label(294,180,'Equal phase plane',gray)+line([255,186],[180,207],gray))
 return fade(rays,s)
}
const stripTitle=label(240,36,'N = 12 equal strips')
const stripNote=label(240,340,'All arrows point in the same direction',blue)
// Fly each arrow from its strip to its place in the tip-to-tail sum.
function assemble(appear,land){
 let s=''
 for(let j=0;j<12;j++){
  const a=mixPt([64,128+170/12*(j+.5)],[63+354*j/12,212],land(j))
  s+=arrow(a,[a[0]+354/12,a[1]],blue)
 }
 return fade(appear,s)
}
// Each part of the phasor construction has its own weight from 0 to 1.
function chain(beta,{top=88,L=354,arc=1,few=0,many=0,name=1,chord=1,full=0,above=0,slide=0,
 radii=0,radius=0,sweep=0,whole=0,bisect=0,half=0,triangle=0,build=1}={}){
 const curved=beta>1e-5, R=curved?L/beta:0, cy=top+R
 const pt=v=>{const [x,y]=chainPoint(v,beta,L);return [240+x,top+y]}
 const A=pt(0), B=pt(1), O=[240,cy], M=[240,A[1]]
 let s=fade(triangle,path([M,B,O,M],'none',0,COLORS.work)+path([[240,M[1]+10],[250,M[1]+10],[250,M[1]]],gray))
 if(bisect>0)s+=line(O,mixPt(O,M,bisect),gray,1.5,dash)
 if(radii>0)s+=line(A,mixPt(A,O,radii),green,2)+line(B,mixPt(B,O,radii),green,2)
 s+=fade(radius,label(329,cy-12,'R',green))
 if(sweep>0){
  // The angle opens from the left radius, then closes onto the bisector.
  const from=mix(-1.2,0,bisect), to=mix(-1.2,1.2,sweep)
  s+=path(points(40,v=>[240+19*sin(mix(from,to,v)),cy-19*cos(mix(from,to,v))]),green)
 }
 s+=fade(whole,label(240,cy-31,'β',green))+fade(half,label(263,cy-29,'β/2',green))
 s=fade(build,s)+fade(arc,path(points(160,pt),blue,3))
 const heads=n=>points(n-1,v=>v*(n-1)/n).map(v=>arrow(pt(v),pt(v+1/n),blue)).join('')
 if(few>0)s+=fade(few,heads(12))
 if(many>0)s+=fade(many,heads(24))
 let ends=line(A,B,red,3)
 for(const p of [A,B])ends+=`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${red}"/>`
 s+=fade(chord,ends)
 if(bisect>0)s+=fade(half*build,line(M,B,red,5))
 s+=fade(full,label(240,M[1]+23,'E',red))+fade(above,label(mix(240,309,slide),M[1]-10,'E',red))+fade(half*build,label(mix(240,309,slide||1),M[1]-10,'E/2',red))
 return s+fade(name,label(240,top-17,'E₀',blue))
}
// graph fades in the axes; reveal draws the curve outward from the center.
function pattern(angle,width,graph=1,reveal=1){
 const beta=edgePhase(angle,width,wavelength)
 const I=d=>intensityRatio(edgePhase(d,width,wavelength))
 const Y=d=>319-108*I(d)
 const X=d=>240+10*d
 const x=X(angle), y=Y(angle)
 let axes=label(240,180,'β = '+(beta/pi).toFixed(2)+'π     ·     <tspan font-style="italic">I / I₀</tspan> = '+I(angle).toFixed(4),red,'class="readout"')
 axes+=line([40,211],[40,319])+line([40,319],[440,319])
 axes+=label(23,217,'1')+label(23,325,'0')
 for(let d=-20;d<=20;d+=10)axes+=label(X(d),341,d+'°')
 axes+=label(240,395,'Screen brightness enhanced',gray)
 axes+=`<rect x="40" y="354" width="400" height="22" fill="${ink}"/>`
 let curve=''
 if(reveal>0){
  // Gamma lift only the simulated screen so weak side lobes remain visible.
  const stops=points(200,v=>`<stop offset="${v}" stop-color="${COLORS.excess}" stop-opacity="${I(40*v-20)**.38}"/>`)
  curve+=`<linearGradient id="screen" gradientUnits="userSpaceOnUse" x1="40" x2="440" y1="0" y2="0">${stops.join('')}</linearGradient>`
  curve+=`<rect x="${240-200*reveal}" y="354" width="${400*reveal}" height="22" fill="url(#screen)"/>`
 }
 if(reveal>0)curve+=path(points(800,v=>{const d=20*reveal*(2*v-1);return [X(d),Y(d)]}),blue,2.5)
 const marker=line([x,199],[x,319],red,1,dash)+line([x,350],[x,380],red,2)+`<circle cx="${x}" cy="${y}" r="5" fill="${red}"/>`
 return fade(graph,axes+curve+marker)
}
const small={top:46,L:216}
const angleFor=(beta,width=10)=>angleForPhase(beta,width,wavelength)
function diagram(k,u){
 // Eased progress through part of a step. Reduced motion shows the end pose.
 const seg=(a,b)=>reduced.matches?1:ease((u-a)/(b-a))
 if(k===0)return aperture(0,0)+slit(.48+.1*sin(pi*seg(0,.76))**2)
 if(k===1){
  const turn=seg(0,.24), open=seg(.24,.44)
  return slit(.48*(1-turn),1-seg(0,.14),1-seg(.2,.3))+aperture(open,seg(.24,.36))+
   fade(seg(.3,.4),stripTitle)+fade(seg(.62,.76),stripNote)+
   assemble(seg(.36,.44),j=>seg(.4+.012*j,.64+.012*j))
 }
 if(k===2){
  const out=1-seg(0,.14), bend=seg(.12,.72), finer=seg(.3,.55)
  return aperture(1,1,out)+fade(out,stripTitle+stripNote)+
   chain(2.4*bend,{top:mix(212,88,bend),arc:seg(0,.12),few:1-finer,many:finer,
    name:seg(.05,.2),chord:seg(.14,.34),full:seg(.3,.45)})
 }
 if(k===3)return chain(2.4,{many:1-seg(0,.2),full:1-seg(.05,.2),above:seg(.18,.34),radii:seg(.08,.42),radius:seg(.32,.46),
  sweep:seg(.38,.68),whole:seg(.6,.76)})
 if(k===4){
  const split=seg(.4,.54)
  return chain(2.4,{radii:1,radius:1,sweep:1,above:1-seg(.32,.42),slide:seg(.1,.48),whole:1-seg(.02,.16),
   bisect:seg(.04,.42),half:split,triangle:seg(.46,.72)})
 }
 if(k===5)return chain(2.4,{radii:1,radius:1,sweep:1,bisect:1,half:1,triangle:1})
 if(k===6){
  const clear=1-seg(0,.16), shrink=seg(.12,.36), beta=2.4*(1-seg(.52,.77))
  return chain(beta,{top:mix(88,46,shrink),L:mix(354,216,shrink),radii:1,radius:1,sweep:1,
   bisect:1,half:1,triangle:1,build:clear})+
   pattern(angleFor(beta),10,seg(.32,.42),seg(.36,.56))
 }
 if(k===7){
  const beta=2*pi*seg(.03,.75)
  return chain(beta,small)+pattern(angleFor(beta),10)
 }
 const angle=+$('angle').value, width=+$('width').value
 return chain(Math.abs(edgePhase(angle,width,wavelength)),small)+pattern(angle,width)
}
// Each row starts at the preceding result. Keep intermediate algebra on screen
// between moves, so a paused frame can be revisited exactly by scrubbing.
const E='<em>E</em>', E0='<b>E₀</b>', R='<i>R</i>'
const ratio=frac(E,E0), intensity=frac('I','I₀')
// Tag the coefficient separately from the 2 inside the sine argument.
const factor='<span data-term="factor">2</span>'
const divisor='<span data-term="divisor">β</span>'
const algebra=[
 [steps[0][2]],
 [steps[1][2]],
 [steps[2][2]],
 [steps[3][1],frac(E0,'β')+' = '+R,steps[3][2]],
 [steps[4][1],'2'+R+' sin '+x+' = '+E,steps[4][2]],
 [E+' = '+factor+' '+frac(E0,divisor)+' sin '+x,
  ratio+' = '+frac(factor,divisor)+' sin '+x,
  ratio+' = '+frac(factor+' sin(β/2)',divisor),
  ratio+' = '+frac('sin(β/2)',divisor+'/'+factor)],
 ['('+ratio+')² = ('+sinc+')²',steps[6][2]],
 [intensity+' = ('+frac('sin π','π')+')² = 0',
  '2π = '+frac('2πa','λ')+' sin θ','1 = '+frac('a sin θ','λ'),steps[7][2]],
 [steps[8][2]]
]
const clamp=value=>Math.max(0,Math.min(1,value))
const ease=value=>.5-.5*cos(pi*clamp(value))

// Preserve normal browser typesetting. Split formulas into glyphs, measure
// both poses once, then move the destination glyphs from their old positions.
function typeset(layer,html){
 layer.innerHTML=html
 const walker=document.createTreeWalker(layer,NodeFilter.SHOW_TEXT)
 const nodes=[]
 while(walker.nextNode())nodes.push(walker.currentNode)
 for(const node of nodes){
  const parts=node.data.split(/(Arc length|sin|[EI]₀|[^\s])/gu)
  node.replaceWith(...parts.map((part,index)=>{
   if(index%2===0)return part
   const glyph=document.createElement('span')
   glyph.className=/^[a-zA-Zβθλ]₀?$/.test(part)?'glyph variable':'glyph'
   glyph.textContent=part
   return glyph
  }))
 }
 for(const num of layer.querySelectorAll('.frac>span:first-child')){
  const bar=document.createElement('span')
  bar.className='bar'
  num.append(bar)
 }
 return layer
}
function equationLayer(html){
 const layer=document.createElement('div')
 layer.className='pose'
 return typeset(layer,html)
}
function measure(layer){
 return Array.from(layer.querySelectorAll('.glyph,.bar'),el=>{
  const r=el.getBoundingClientRect()
  return {el,key:el.closest('[data-term]')?.dataset.term||el.textContent||'bar',x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height}
 })
}
let poseKey='', moves=[]
function prepareMove(key,from,to){
 const start=equationLayer(from), end=equationLayer(to)
 $('result').replaceChildren(start,end)
 start.setAttribute('aria-hidden','true')
 const pool=measure(start)
 if(key==='5-0'){
  pool.find(a=>a.key==='2').key='factor'
 }
 moves=[]
 for(const dest of measure(end)){
  // Match repeated symbols to the nearest available copy in the old formula.
  const distance=a=>Math.hypot(a.x-dest.x,a.y-dest.y)
  const source=pool.filter(a=>a.key===dest.key).sort((a,b)=>distance(a)-distance(b))[0]
  if(!source){
   moves.push(p=>{
    const q=ease((p-.32)/.68)
    dest.el.style.opacity=q
    dest.el.style.transform='translateY('+((1-q)*8)+'px) scale('+(.8+.2*q)+')'
   })
   continue
  }
  pool.splice(pool.indexOf(source),1)
  source.el.style.visibility='hidden'
  const dx=source.x-dest.x, dy=source.y-dest.y
  const lift=Math.sign(dx)*Math.min(dest.h*.49,Math.abs(dx)*.28)
  const sweep=dest.key==='factor'&&key==='5-3'?dest.h*1.2:0
  moves.push(p=>{
   const q=1-ease(p)
   const y=dy*q+lift*sin(pi*q)
   dest.el.style.transform='translate('+(dx*q+sweep*sin(pi*q))+'px,'+y+'px) scale('+
    (1+q*(source.w/dest.w-1))+','+(1+q*(source.h/dest.h-1))+')'
  })
 }
 for(const {el} of pool)moves.push(p=>{
  const q=ease(p/.58)
  el.style.opacity=1-q
  el.style.transform='translateY('+(-7*q)+'px) scale('+(1-.25*q)+')'
 })
 poseKey=key
}
function drawEquation(k,u){
 const row=algebra[k]
 const phase=(reduced.matches||k===8?1:clamp(u/.78))*row.length
 const index=Math.min(row.length-1,Math.floor(phase))
 const key=k+'-'+index
 if(key!==poseKey){
  const from=index?row[index-1]:k?steps[k-1][2]:row[0]
  prepareMove(key,from,row[index])
 }
 const progress=clamp((phase-index)/.73)
 for(const move of moves)move(progress)
}
window.addEventListener('resize',()=>{poseKey='';render(time)})
let time=0, current=-1, playing=false, last=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function render(t){
 time=Math.min(8,Math.max(0,t))
 $('time').value=time
 const k=Math.floor(time), u=time-k
 const [title,given,,caption]=steps[k]
 const changed=current!==k
 if(changed){
  for(const old of document.querySelectorAll('.old'))old.remove()
  current=k
  if(k===8){
   // Open the lab where the derivation ended, at the first dark fringe.
   $('width').value=10
   $('angle').value=angleFor(2*pi)
  }
  $('heading').textContent=title
  typeset($('given'),given)
  if(k>0&&k<8&&!reduced.matches){
   ['heading','given',,'caption'].forEach((id,part)=>{
    const old=$(id).cloneNode()
    old.removeAttribute('id')
    old.removeAttribute('style')
    old.classList.add('old')
    old.setAttribute('aria-hidden','true')
    if(id==='given')typeset(old,steps[k-1][part])
    else old.textContent=steps[k-1][part]
    $(id).after(old)
   })
  }
  $('caption').textContent=caption
  $('step').textContent='Step '+(k+1)+' of 9'
  $('time').setAttribute('aria-valuetext',title)
  $('lab').hidden=k!==8
  // Keep focus on a button that has just run out of steps.
  $('prev').setAttribute('aria-disabled',k===0)
  for(const id of ['next','explore'])$(id).setAttribute('aria-disabled',k===8)
 }
 $('degrees').value=(+$('angle').value).toFixed(3)+'°'
 $('size').value=(+$('width').value).toFixed(1)+' μm'
 $('scene').innerHTML=diagram(k,u)
 // Clear the previous wording before the new wording arrives.
 const olds=document.querySelectorAll('.old')
 const reveal=olds.length?ease((u-.05)/.09):1
 for(const id of ['heading','given','caption'])$(id).style.opacity=reveal
 for(const old of olds)old.style.opacity=1-ease(u/.06)
 drawEquation(k,u)
 const readout=$('scene').querySelector('.readout')
 $('scene').setAttribute('aria-label',title+'. '+caption+(readout?' '+readout.textContent:''))
}
const play=document.createElement('button')
play.type='button'
play.className='anim-toggle'
$('controls').prepend(play)
let raf
function stop(){
 cancelAnimationFrame(raf)
 playing=false
 play.textContent='Play'
}
function seek(t){
 render(t)
 stop()
}
function frame(now){
 if(!playing)return
 render(time+Math.min(now-last,100)/8000)
 last=now
 if(time>=8)stop()
 else raf=requestAnimationFrame(frame)
}
play.onclick=()=>{
 if(playing)return stop()
 if(time===8)render(0)
 playing=true
 play.textContent='Pause'
 last=performance.now()
 raf=requestAnimationFrame(frame)
}
$('time').oninput=e=>seek(+e.target.value)
function step(direction){
 const target=current+direction
 if(target<0||target>8)return
 if(reduced.matches)return seek(target+.8)
 stop()
 const pace=k=>Math.max(5000,algebra[k].length*1500)
 const finish=Math.min(8,target+.8)
 const legs=[]
 if(direction<0)legs.push([time,finish,(time-finish)*pace(current)*.5])
 else{
  // Finish an interrupted step quickly instead of cutting to the next one.
  if(time>0&&time-current<.78)legs.push([time,target,600])
  legs.push([target,finish,(finish-target)*pace(target)])
 }
 playing=true
 play.textContent='Pause'
 let begin=performance.now()
 function tick(now){
  const [from,to,duration]=legs[0]
  const f=duration?clamp((now-begin)/duration):1
  render(mix(from,to,f))
  if(f===1){
   legs.shift()
   begin=now
  }
  if(legs.length)raf=requestAnimationFrame(tick)
  else stop()
 }
 tick(begin)
}
$('prev').onclick=()=>step(-1)
$('next').onclick=()=>step(1)
$('explore').onclick=()=>seek(8)
$('width').oninput=$('angle').oninput=()=>render(8)
$('center').onclick=()=>{$('angle').value=0;render(8)}
$('zero').onclick=()=>{$('angle').value=angleFor(2*pi,+$('width').value);render(8)}
seek(0)
