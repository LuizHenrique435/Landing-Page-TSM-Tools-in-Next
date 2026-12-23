import {useEffect,useRef,useState} from 'react'
import {millViewer} from './fresa'

export function useMill(id,ready,manufacturing=false){
 const viewer=useRef(null)
 const [loaded,setLoaded]=useState(false)
 useEffect(()=>{
  if(!ready)return
  try{
   viewer.current=millViewer(document.getElementById(id),window.THREE,manufacturing)
   setLoaded(true)
  }catch(error){console.warn('Visualização 3D indisponível',error)}
  return ()=>{viewer.current?.dispose();viewer.current=null}
 },[id,ready,manufacturing])
 return [viewer,loaded]
}

export function useSequence(id,items,duration,viewer){
 const [index,setIndex]=useState(0)
 const [active,setActive]=useState(false)
 const [visible,setVisible]=useState(false)
 const elapsed=useRef(0)
 useEffect(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const pause=()=>{if(reduced.matches)setActive(false)}
  setActive(!reduced.matches)
  reduced.addEventListener('change',pause)
  const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting))
  observer.observe(document.getElementById(id).closest('.quality-panel,section'))
  return ()=>{observer.disconnect();reduced.removeEventListener('change',pause)}
 },[id])
 useEffect(()=>{
  if(!active||!visible)return
  let last=performance.now(),raf
  const button=document.getElementById(id).children[index]
  function tick(now){
   elapsed.current+=Math.min(100,now-last)
   last=now
   if(elapsed.current>=duration){
    elapsed.current=0
    setIndex((index+1)%items.length)
    return
   }
   const t=elapsed.current/duration
   button.style.setProperty('--progress',t)
   viewer?.current?.stage(index,t)
   raf=requestAnimationFrame(tick)
  }
  raf=requestAnimationFrame(tick)
  return ()=>cancelAnimationFrame(raf)
 },[active,visible,index,id,items,duration,viewer])
 function select(i){
  elapsed.current=active?0:duration*.8
  setIndex(i)
  viewer?.current?.stage(i,elapsed.current/duration)
 }
 const making=id==='stages'
 const action=active?'Pausar':'Reproduzir'
 const controls=<>
  <div id={id} aria-label={making?'Etapas de fabricação':'Pilares da qualidade'}>
   {items.map(([name],i)=><button key={name} aria-pressed={index===i} onClick={()=>select(i)} style={{'--progress':i===index?elapsed.current/duration:0}}><span>0{i+1}</span>{name}</button>)}
  </div>
  <button id={making?'run':'rotate'} className="pause" aria-label={action+(making?' fabricação':' pilares da qualidade')} onClick={()=>setActive(!active)}>{active?'Ⅱ  ':'▶  '}{action}</button>
 </>
 return [index,controls]
}

export function useEntrance(){
 useEffect(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const compare=document.querySelector('.compare')
const slider=compare.querySelector('input')
function split(value){
 slider.value=value
 compare.style.setProperty('--split',slider.value+'%')
 slider.setAttribute('aria-valuetext',slider.value+'% projeto, '+(100-slider.value)+'% fabricação')
}
split(42)
let sweep
function stopSweep(){cancelAnimationFrame(sweep)}
slider.onpointerdown=slider.onfocus=stopSweep
slider.oninput=()=>{stopSweep();split(slider.value)}
function preview(){
 if(compare.contains(document.activeElement))return
 const start=performance.now()
 function frame(now){
  const t=Math.min(1,(now-start)/2400)
  split(42+35*Math.sin(t*Math.PI*2))
  if(t<1&&!reduced.matches)sweep=requestAnimationFrame(frame)
 }
 sweep=requestAnimationFrame(frame)
}

// Reveal headings, copy and media separately, keeping the page usable without animation.
const reveal=new IntersectionObserver(entries=>{
 for(const {isIntersecting,target:item} of entries){
  if(!isIntersecting)continue
  reveal.unobserve(item)
  if(reduced.matches||item.contains(document.activeElement))continue
  if(item===compare)preview()
  const media=item.matches('figure,img,.compare,#machine,.drawing')
  const children=item.matches('.quality-intro,.making-copy,#grupo>div,#contato>div,#quem-somos>div:not(.compare),#servicos>div')?[...item.children]:[item]
  children.forEach((node,i)=>{
   const start=media?'translateX(35px) scale(.96)':'translateY(48px)'
   node.animate([{opacity:0,transform:start},{opacity:1,transform:'none'}],
    {duration:media?950:680,easing:'cubic-bezier(.22,.65,.3,1)',fill:'backwards',delay:i*165})
  })
 }
},{rootMargin:'0px 0px -6% 0px'})
document.querySelectorAll('main section:not(#inicio,#mapa)>:not(.quality-panel),.quality-panel>*,footer>div').forEach(item=>reveal.observe(item))


 return ()=>{
  reveal.disconnect()
  stopSweep()
  slider.onpointerdown=slider.onfocus=slider.oninput=null
 }
 },[])
}
