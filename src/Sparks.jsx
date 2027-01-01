import React,{useRef,useEffect} from 'react'

// Cache the curve in scene coordinates. Only run while the skills are visible.
export default function Sparks(){
 const el=useRef()
 useEffect(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const canvas=el.current,ctx=canvas.getContext('2d'),scene=canvas.parentElement
  const path=scene.querySelector('.trail path'),length=path.getTotalLength()
  let active=false,frame=0,w,h,route=[],last=0
  const stars=Array.from({length:200},()=>[Math.random(),Math.random(),Math.random()*5,Math.random()*1.5])
  const resize=new ResizeObserver(()=>{
   w=canvas.clientWidth;h=canvas.clientHeight
   const ratio=Math.min(1.5,devicePixelRatio)
   canvas.width=w*ratio;canvas.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0)
   if(path.ownerSVGElement.clientWidth){
    route=Array.from({length:1600},(_,i)=>{const p=path.getPointAtLength(length*i/1600);return [p.x*w/100,p.y*h/100]})
   }else{
    const points=[...scene.querySelectorAll('.tool')].map(node=>[node.offsetLeft+node.offsetWidth/2,node.offsetTop+node.offsetHeight/2])
    for(const start of [4,12])points.splice(start,4,...points.slice(start,start+4).reverse())
    route=Array.from({length:1600},(_,i)=>{
     const a=i*15/1600,j=Math.floor(a)
     return points[j].map((v,k)=>v+(points[j+1][k]-v)*(a-j))
    })
   }
  })
  function draw(ms){
   if(!active)return
   frame=requestAnimationFrame(draw)
   if(ms-last<24||!route.length)return
   last=ms
   ctx.clearRect(0,0,w,h)
   for(const [x,y,z,r] of stars){
    ctx.fillStyle='#e2cfff';ctx.globalAlpha=.48+.36*Math.sin(ms*.002*z+z)
    const px=x*w,py=(y*h-ms*.004*z%h+h)%h
    ctx.fillRect(px,py,r+1,r+1)
    if(z>4.45){ctx.fillRect(px-3,py+.5,8,.8);ctx.fillRect(px+.5,py-3,.8,8)}
   }
   ctx.globalCompositeOperation='lighter'
   const t=(ms/9000)%1
   for(let i=116;i>=0;i--){
    const f=1-i/117
    const [x,y]=route[Math.floor(((1+t-i*.00072)%1)*1600)]
    if(i>0&&t-i*.00072<0)continue
    ctx.fillStyle='#b98afe';ctx.globalAlpha=.52*f*f
    ctx.beginPath();ctx.arc(x,y,.6+f*2.2,0,Math.PI*2);ctx.fill()
    ctx.fillStyle='#ffedff'
    ctx.fillRect(x+Math.sin(i*3.13+ms*.01)*i*.18,y+Math.sin(i*17.4)*i*.19,2,2)
    if(!i){
     ctx.globalAlpha=1
     const g=ctx.createRadialGradient(x,y,1,x,y,32)
     g.addColorStop(0,'#fff');g.addColorStop(.23,'#d8adff');g.addColorStop(1,'#6522ff00')
     ctx.fillStyle=g;ctx.fillRect(x-32,y-32,64,64)
    }
   }
   ctx.globalCompositeOperation='source-over'
  }
  const io=new IntersectionObserver(([e])=>{active=e.isIntersecting;cancelAnimationFrame(frame);if(active)frame=requestAnimationFrame(draw)})
  resize.observe(canvas);io.observe(canvas)
  return ()=>{resize.disconnect();io.disconnect();cancelAnimationFrame(frame)}
 },[])
 return <canvas className="sparks" aria-hidden="true" ref={el}/>
}
