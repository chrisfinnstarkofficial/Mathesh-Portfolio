// Front-projected suit texture on a jointed, perspective-rendered figure.
// Units are atlas pixels. +z points towards the camera, y points down.
const {sin,cos,PI,sqrt,min,max}=Math
const W=552, H=1350, atlas=520, tau=2*PI
const sat=x=>max(0,min(1,x))
export function stride(image){
 const surface=document.createElement('canvas')
 surface.width=W;surface.height=H
 const ctx=surface.getContext('2d')
 ctx.drawImage(image,0,0)
 const skin=ctx.getImageData(0,0,atlas,1254).data, frame=ctx.createImageData(W,H)
 const pixels=frame.data

 // Scan-convert a strip between two cross-sections, sampling the original texture.
 function strip(a,b,c){
  const x0=max(0,Math.ceil(min(a.x,b.x,c.x))), x1=min(W-1,max(a.x,b.x,c.x))
  const y0=max(0,Math.ceil(min(a.y,b.y,c.y))), y1=min(H-1,max(a.y,b.y,c.y))
  const X=b.x-a.x,Y=b.y-a.y,R=c.x-a.x,S=c.y-a.y,det=X*S-Y*R
  if(Math.abs(det)<.001)return
  const k=S/det,l=-Y/det
  for(let y=y0;y<=y1;y++){
   let p=(x0-a.x)*k-(y-a.y)*R/det,q=(x0-a.x)*l+(y-a.y)*X/det
   for(let x=x0;x<=x1;x++,p+=k,q+=l){
    if(p<-.001||q<-.001||p+q>1.001)continue
    const u=(a.u+p*(b.u-a.u)+q*(c.u-a.u)+.5)|0
    const v=(a.v+p*(b.v-a.v)+q*(c.v-a.v)+.5)|0
    const j=(u+v*atlas)*4
    if(skin[j+3]<16)continue
    const i=(x+y*W)*4,f=a.f+p*(b.f-a.f)+q*(c.f-a.f)
    pixels[i]=skin[j]*f;pixels[i+1]=skin[j+1]*f;pixels[i+2]=skin[j+2]*f;pixels[i+3]=skin[j+3]
   }
  }
 }
 function shell(rows,model){
  let previous
  for(const [v,left,right,depth] of rows){
   const row=[]
   for(let n=0;n<=12;n++){
    const t=n/6-1,u=left+(right-left)*n/12
    const [x,y,z,light]=model(u,v,depth*sqrt(max(0,1-t*t)),t)
    const scale=1/(1-z/2550)
    row.push({x:W/2+(x-280)*scale,y:560+(y-560)*scale,u,v,f:light})
    if(n&&previous){
     strip(row[n-1],previous[n-1],row[n])
     strip(previous[n-1],previous[n],row[n])
    }
   }
   previous=row
  }
 }
 function pose(phase,energy=1){
  pixels.fill(0)
  const turn=sin(phase-.14)*energy,bob=9*cos(phase*2)*energy
  const shift=-11*sin(phase-1.15)*energy
  const parts=[]
  for(const side of [-1,1]){
   const left=side<0, t=phase+(left?PI:0),swing=sin(t)*energy
   const hipX=280+side*57+shift,hipY=664+bob+side*shift*.4
   const flex=sat(-cos(t))*energy
   // Leg swings forward as the opposite shoulder advances. Knee flex peaks
   // just after toe-off, then releases before the heel strikes.
   const thigh=.37*swing+.12*sat(cos(t))*energy
   const shin=thigh-(.075+.64*sat(cos(t+.62))**2+.1*flex)*energy
   const kneeY=hipY+255*cos(thigh),kneeZ=255*sin(thigh)+swing*12
   const footZ=kneeZ+250*sin(shin)
   const ankleY=kneeY+250*cos(shin)
   const leg=left?[[633,167,286,35],[693,165,285,41],[759,166,281,45],[830,175,276,42],[896,184,272,40],[930,185,271,40],[999,188,273,39],[1085,194,273,34],[1166,207,273,30],[1185,210,277,33],[1210,195,279,54],[1249,187,281,71]]:
   [[633,281,399,35],[693,281,397,41],[765,283,394,45],[833,291,384,42],[885,295,377,40],[926,289,373,40],[993,286,364,39],[1060,275,353,34],[1120,272,340,30],[1141,273,349,33],[1167,278,365,54],[1203,282,369,71]]
   parts.push({z:footZ-600,draw:()=>shell(leg,(u,v,d)=>{
    const ratio=sat((v-664)/(left?502:456)),length=ratio*505
    const knee=length-255, shoe=max(0,v-(left?1166:1120))
    const x=hipX+(u-(left?224:338))+(left?-13:27)*ratio-side*12*ratio*swing
    const y=(knee<0?hipY+length*cos(thigh):kneeY+knee*cos(shin))+shoe*(.94-.24*swing)
    const z=(knee<0?swing*12+length*sin(thigh):kneeZ+knee*sin(shin))+d+shoe*.8
    return [x,y,z,.92+z*.00069]
   })})
   const upper=-swing*.36-.075,lower=-swing*.46+.26
   const sleeve=left?[[266,134,159,16],[303,124,159,28],[364,112,169,34],[434,103,177,35],[488,97,174,37],[539,92,165,37],[597,89,158,31],[668,93,156,28],[682,100,157,25],[725,104,164,23],[778,107,168,17]]:
   [[260,406,430,16],[303,407,442,28],[364,400,451,34],[434,388,462,35],[488,396,471,37],[539,404,477,37],[603,409,476,31],[661,408,475,28],[679,405,467,25],[719,394,463,23],[764,390,453,17]]
   const arm=()=>shell(sleeve,(u,v,d)=>{
    const len=max(0,v-297),a=min(201,len),b=len-a
    const z=-swing*20+a*sin(upper)+b*sin(lower)+d
    const y=v+bob-a*(1-cos(upper))-b*(1-cos(lower))
    const x=u+shift*.65-side*sat((v-291)/412)*(swing<0?-swing*37:6*swing)
    return [x,y,z,.98+z*.00077]
   })
   parts.push({z:-swing*170-12,draw:arm})
  }
  parts.push({z:0,draw:()=>shell([[10,205,354,0],[80,205,354,12],[160,204,356,12],[195,225,335,8],[217,225,334,12],[243,174,387,21],[264,129,436,28],[278,139,429,32],[348,158,409,39],[425,175,391,42],[484,175,394,42],[540,165,403,36],[588,157,411,29],[645,154,411,26],[683,157,401,20]],(u,v,d)=>{
   const h=sat((v-155)/160),yaw=-turn*(.12-.19*sat((v-310)/340))*h
   return [u+shift*(.47+.53*sat(v/675))+d*sin(yaw),v+bob*(.73+.27*h),d+(u-280)*yaw,.99+(u-280)*yaw*.0016]
  })})
  parts.sort((a,b)=>a.z-b.z).forEach(part=>part.draw())
  ctx.putImageData(frame,0,0)
  return surface
 }
 return {pose,skin,atlas}
}
