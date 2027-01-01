import React,{useLayoutEffect,useRef,useState} from 'react'
import {ChevronLeft,ChevronRight,Pause,Play,Expand} from 'lucide-react'
import {certs} from './data'

const n=certs.length
const wrap=i=>((i%n)+n)%n
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
export default function Carousel({open}){
 const [index,setIndex]=useState(0),[paused,setPaused]=useState(reduced)
 const stage=useRef(),motion=useRef({phase:0,paused,hold:0})
 const m=motion.current
 const step=delta=>{
  m.target=Math.round(m.target??m.phase)+delta
  m.hold=performance.now()+2600
  m.wake()
 }
 useLayoutEffect(()=>{
  const root=stage.current,cards=[...root.children]
  let then=0,frame=0,seen=false,last,currentWidth
  function draw(){
   // Two laps occupy opposite halves of the cylinder. Only the near half
   // is interactive, so each credential has one accessible instance.
   const r=currentWidth*1.62
   for(let i=0;i<cards.length;i++){
    const card=cards[i],angle=(i-m.phase)*Math.PI/n
    const c=Math.cos(angle),s=Math.sin(angle),back=c<0
    const offset=1-c
    const tilt=Math.atan2(s,Math.abs(c))*.93
    card.style.transform='translate(-50%,-50%) translate3d('+r*s+'px,'+(-currentWidth*.236*offset)+'px,'+(-r*offset)+'px) rotateY('+tilt+'rad)'
    card.style.zIndex=Math.round(101+c*100)
    card.style.setProperty('--shade',Math.min(.84,offset*.64))
    if(card.ariaHidden!==String(back)){
     card.ariaHidden=String(back);card.inert=back
    }
   }
   const current=wrap(Math.round(m.phase))
   if(current!==last){last=current;setIndex(current)}
  }
  function tick(now){
   frame=0
   const dt=Math.min(.12,(now-then)/1000);then=now
   if(m.target!=null){
    const diff=m.target-m.phase
    m.phase+=diff*(1-Math.exp(-dt*9))
    if(Math.abs(diff)<.002||reduced()){m.phase=m.target;m.target=null}
   }else if(!m.paused&&!m.hover&&!m.key&&!m.touch&&now>=m.hold&&!document.querySelector('dialog[open]')){
    m.phase+=dt*(.54-(innerWidth<880?.43:.30)*Math.cos(m.phase*2*Math.PI))
   }else if(m.paused||m.hover||m.key||m.touch)return
   draw();wake()
  }
  function wake(){if(!frame&&(seen||m.target!=null))frame=requestAnimationFrame(tick)}
  m.wake=wake
  function update(){const rect=root.getBoundingClientRect();seen=rect.top<innerHeight&&rect.bottom>0;wake()}
  window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update)
  const resize=new ResizeObserver(()=>{currentWidth=cards[0].offsetWidth;draw();update()})
  currentWidth=cards[0].offsetWidth;draw()
  resize.observe(cards[0]);update()
  document.addEventListener('visibilitychange',wake)
  return ()=>{window.removeEventListener("scroll",update);window.removeEventListener("resize",update);resize.disconnect();cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',wake)}
 },[])
 return <div id="certificates" className="gallery" role="region" aria-label="Certificates" aria-roledescription="carousel"
 onKeyDown={e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}}}>
 <div className="stage" ref={stage}
 onPointerMove={e=>{if(e.pointerType==='mouse'){m.hover=!!e.target.closest('.cert');m.wake()}}}
 onPointerLeave={()=>{m.hover=false;m.wake()}}
 onFocus={e=>{m.key=e.target.matches(':focus-visible')}} onBlur={()=>{m.key=false;m.wake()}}
 onTouchStart={e=>{m.touch=e.touches[0].clientX}}
 onTouchCancel={()=>{m.touch=null;m.wake()}}
 onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-m.touch;m.touch=null;if(Math.abs(dx)>32)step(dx<0?1:-1);else m.wake()}}>
 {[...certs,...certs].map(([name,by,date,img],i)=><button aria-label={'View '+name+' from '+by} className="cert glass" key={i} onClick={()=>open({cert:wrap(i)})}>
 <img src={'/assets/'+img+'.jpg'} draggable="false" loading="lazy" alt={name}/><div className="flex items-center justify-between gap-2"><div>{name}<p>{by}</p></div><Expand size={18}/></div></button>)}
 </div>
 <div className="controls"><button aria-label="Previous certificate" onClick={()=>step(-1)}><ChevronLeft/></button><span>{index+1} / {n}</span>
 <button aria-label="Next certificate" onClick={()=>step(1)}><ChevronRight/></button>
 <button aria-label={(paused?'Play':'Pause')+' certificate rotation'} onClick={()=>{m.paused=!paused;setPaused(!paused);m.hold=0;m.wake()}}>{paused?<Play size={17}/>:<Pause size={17}/>}</button></div>
 </div>
}
