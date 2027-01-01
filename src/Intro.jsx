import React,{useState,useLayoutEffect,useRef} from 'react'
import {RotateCcw,SkipForward} from 'lucide-react'
import {stride} from './stride'

const cap=x=>Math.min(1,Math.max(0,x))
const ease=(t,a,b)=>{const x=cap((t-a)/(b-a));return x*x*(3-2*x)}
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
function dust({skin,atlas},count){
 const points=[]
 // Each spark travels to a sampled point of the suit, hands or face.
 let seed=3005
 const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647}
 while(points.length<count){
  const u=94+Math.floor(rand()*380),v=Math.floor(rand()*1249),j=(v*atlas+u)*4
  if(skin[j+3]<180)continue
  const warm=skin[j]>skin[j+2]+14
  points.push({u:u-280,v,x:rand()*1.22-.61,y:rand()*.88-.05,r:.6+rand()**3*1.8,
   time:1.99-.62*v/1250-rand()*.14,spin:rand()*6.28,color:warm?'#ffd1af':rand()<.42?'#caa6ff':'#fff5ff'})
 }
 return points
}
function play(canvas,rig,end){
 const hero=canvas.parentElement,face=hero.querySelector('.face'),ctx=canvas.getContext('2d')
 const sparks=dust(rig,innerWidth<700?2180:4150)
 let w,h,headY,headH,start,frame,prev=-1,surface
 function resize(){
  if(w===hero.clientWidth&&h===hero.clientHeight)return
  w=hero.clientWidth;h=hero.clientHeight
  const ratio=Math.min(2,devicePixelRatio,2000/w)
  canvas.width=w*ratio;canvas.height=h*ratio
  ctx.setTransform(ratio,0,0,ratio,0,0)
  headY=face.offsetTop;headH=face.offsetHeight
 }
 function tick(now){
  if(start==null)start=now
  const t=(now-start)/1000
  if(t>4.6||scrollY>36||reduce()){end();return}
  const approach=ease(t,1.86,4.37)**1.22
  const finish=ease(t,4.09,4.39)
  const a=h*(w>h?.62:.585)/1250,b=headH*.00239
  const zoom=1/((1-approach)/a+approach/b)
  const y=h*(w>h?.135:.172)*(1-approach)+(headY+.041*headH)*approach
  const x=w*.5
  const nameProgress=cap((t-1.75)/1.22)
  hero.style.setProperty('--nameScale',1-.95*(1-nameProgress)**3)
  hero.style.setProperty('--nameLight',ease(t,1.73,2.05))
  hero.style.setProperty('--darkness',1-ease(t,2.46,4.48))
  hero.style.setProperty('--photo',finish)
  hero.style.setProperty('--landing',ease(t,3.97,4.6))
  ctx.clearRect(0,0,w,h)
  if(t>1.14&&finish<1){
   if(t-prev>.026){
    surface=rig.pose((t-1.63)*6.03+.6,ease(t,1.44,1.99)*(1-ease(t,3.78,4.42)))
    prev=t
   }
   ctx.save()
   ctx.globalAlpha=1-ease(t,4.32,4.47)
   ctx.translate(x,y);ctx.scale(zoom,zoom)
   // Bottom-up materialisation with a feathered edge.
   const floor=ctx.createRadialGradient(0,0,0,0,0,1)
   floor.addColorStop(0,'#080410');floor.addColorStop(.45,'#2b1c3488');floor.addColorStop(1,'#27123700')
   ctx.save();ctx.translate(0,1234);ctx.scale(746,97);ctx.fillStyle=floor
   ctx.globalAlpha*=ease(t,1.21,1.65);ctx.fillRect(-1,-1,2,2);ctx.restore()
   ctx.drawImage(surface,-276,0)
   if(t<2.09){
    const edge=1250*(1-(t-1.32)/.67)
    const mask=ctx.createLinearGradient(0,edge-145,0,edge+145)
    mask.addColorStop(0,'#000');mask.addColorStop(1,'transparent')
    ctx.globalCompositeOperation='destination-out';ctx.fillStyle=mask;ctx.fillRect(-790,-175,1580,1650)
   }
   ctx.restore()
  }
  if(t<2.22){
   ctx.save();ctx.globalCompositeOperation='lighter'
   const size=Math.max(.7,Math.min(w/850,1.6))
   for(const p of sparks){
    if(t>p.time+.18)continue
    const f=ease(t,p.time-1.29,p.time),g=(1-f*f)**2
    const angle=p.spin+t*3.5
    const px=x+p.u*zoom*f+(p.x*w+Math.sin(angle)*w*.049)*g
    const py=y+p.v*zoom*f+((p.y*h-y)+Math.cos(angle)*h*.06)*g
    const r=p.r*size
    ctx.globalAlpha=cap(ease(t,0,.51)*(1-ease(t,p.time-.07,p.time+.18))*(.56+.27*Math.cos(angle*2)+.24*f))
    ctx.fillStyle=p.color;ctx.fillRect(px,py,r,r)
    if(p.r>1.85){ctx.globalAlpha*=.12;ctx.fillRect(px-r,py-r,r*3,r*3)}
   }
   ctx.restore()
  }
  frame=requestAnimationFrame(tick)
 }
 resize()
 const observer=new ResizeObserver(resize);observer.observe(hero)
 frame=requestAnimationFrame(tick)
 return ()=>{observer.disconnect();cancelAnimationFrame(frame)}
}
export function Intro(){
 const canvas=useRef()
 const [running,set]=useState(()=>!reduce()&&scrollY<36&&(!location.hash||location.hash==='#home'))
 useLayoutEffect(()=>{
  if(!running)return
  const el=canvas.current,hero=el.parentElement
  let disposed=false,stop
  const end=()=>set(false)
  hero.classList.remove('landed');hero.classList.add('arriving')
  const img=new Image()
  img.src='/assets/poses.png'
  const timeout=setTimeout(end,3500)
  img.decode().then(()=>{
   if(disposed)return
   clearTimeout(timeout)
   stop=play(el,stride(img),end)
  }).catch(end)
  const skip=e=>{if(e.key==='Escape'||scrollY>36)end()}
  window.addEventListener('keydown',skip);window.addEventListener('scroll',skip)
  return ()=>{
   disposed=true;clearTimeout(timeout);stop?.()
   window.removeEventListener('keydown',skip);window.removeEventListener('scroll',skip)
   hero.classList.remove('arriving');hero.classList.add('landed')
   for(const key of ['nameScale','nameLight','darkness','photo','landing'])hero.style.removeProperty('--'+key)
  }
 },[running])
 return <>{running&&<canvas ref={canvas} className="intro" aria-hidden="true"/>}
 <button className="replay" onClick={()=>{if(!running)window.scrollTo({top:0,behavior:'instant'});set(!running)}} aria-label={running?'Skip intro':'Replay intro'}>
 {running?<SkipForward size={17}/>:<RotateCcw size={17}/>}<span>{running?'Skip intro':'Replay intro'}</span></button></>
}
