import React,{useEffect,useState,useRef,useLayoutEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {motion,MotionConfig,AnimatePresence} from 'framer-motion'
import {Zap,Award,Camera,Mail,Box,Cpu,Menu,X,GraduationCap,BriefcaseBusiness,Layers,ChevronLeft,ChevronRight,Copy,Check,FileText,Printer,Expand,CodeXml,Workflow,RadioTower,ShieldCheck,Orbit,Blocks,BookOpen,ScanEye,ShoppingBag,Sprout,Globe,Database,PanelTop,MessageSquare,Send,Grid2X2} from 'lucide-react'
import {DiJava,DiPostgresql,DiReact,DiDocker,DiPython,DiNodejsSmall,DiMongodb,DiMysql,DiLinux} from 'react-icons/di'
import {SiSpringboot,SiAngular,SiFastapi,SiTypescript,SiTailwindcss,SiGit,SiCloudflare,SiGithub,SiLinkedin} from 'react-icons/si'
import {person as me,experience,education,roles,skillset,projects,album,certs,topics,milestones,tech} from './data'
import './style.css'
import './motion.css'
import Carousel from './Carousel'
import {Intro} from './Intro'
import Sparks from './Sparks'

const icons=[DiJava,SiSpringboot,DiPostgresql,DiReact,SiAngular,DiDocker,DiPython,SiFastapi,DiNodejsSmall,SiTypescript,SiTailwindcss,SiGit,DiMongodb,DiMysql,DiLinux,SiCloudflare]
const projectIcons=[Workflow,RadioTower,ShieldCheck,Orbit,Blocks,BookOpen,ScanEye,ShoppingBag,Sprout]
const links=['Home','Experience','Skills','Education','Journey','Work','Let’s talk']
const anchor=s=>s==='Let’s talk'?'contact':s.toLowerCase()
const asset=i=>'/assets/'+i+'.jpg'
const clamp=(n,m=1)=>Math.max(0,Math.min(m,n))
const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches
const short=()=>window.matchMedia('(max-width: 760px), (max-height: 540px), (prefers-reduced-motion: reduce)').matches
const go=(id,ratio=0)=>{const el=document.getElementById(id);window.scrollTo({top:el.offsetTop+Math.max(0,el.offsetHeight-innerHeight)*ratio,behavior:reduced()?'instant':'smooth'})}
function useScene(callback){
 const ref=useRef(),fn=useRef(callback);fn.current=callback
 useLayoutEffect(()=>{
  const el=ref.current
  let request=0
  function draw(){
   request=0
   const {top,height}=el.getBoundingClientRect()
   if(top>innerHeight*1.5||top< -height-innerHeight*.5)return
   const p=clamp(-top/Math.max(1,height-innerHeight))
   fn.current(p,el,top)
  }
  const tick=()=>{if(!request)request=requestAnimationFrame(draw)}
  const observer=new ResizeObserver(tick);observer.observe(el)
  draw()
  window.addEventListener('scroll',tick,{passive:true});window.addEventListener('resize',tick)
  return ()=>{observer.disconnect();cancelAnimationFrame(request);window.removeEventListener('scroll',tick);window.removeEventListener('resize',tick)}
 },[])
 return ref
}
function Header({showResume}){
 const [open,setOpen]=useState(false),[active,setActive]=useState('home'),bar=useRef()
 useEffect(()=>{
  const sections=[...document.querySelectorAll('main>section')]
  function update(){
   const current=sections.filter(n=>n.getBoundingClientRect().top<innerHeight*.38).at(-1)
   setActive(current?.id||'home')
   bar.current.style.transform='scaleX('+scrollY/Math.max(1,document.body.scrollHeight-innerHeight)+')'
  }
  const esc=e=>{if(e.key==='Escape')setOpen(false)}
  update();window.addEventListener('scroll',update);window.addEventListener('keydown',esc)
  return ()=>{window.removeEventListener('scroll',update);window.removeEventListener('keydown',esc)}
 },[])
 return <header className={active==='home'&&!open?'top':''}><div className="flex items-center justify-between">
 <a href="#home" className="brand" onClick={()=>setOpen(false)}>{me.name}</a>
 <nav className={open?'open':''} aria-label="Portfolio">{links.map((l,i)=><a key={l} href={'#'+anchor(l)} className={(i>3?'pill ':'')+(i===6?'primary ':'')+(active===anchor(l)?'current':'')} onClick={()=>setOpen(false)}>{l}</a>)}<button className="pill quick" onClick={()=>{setOpen(false);showResume()}}><FileText size={16}/>Résumé</button></nav>
 <button aria-expanded={open} aria-label="Toggle navigation" className="burger" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
 <div className="progress" ref={bar}/></header>
}
function Portrait(){
 return <svg viewBox="0 0 1187 1536" role="img" aria-label="Mathesh S" className="portrait">
 <image href={asset(20)} width="1187" height="1536" clipPath="url(#silhouette)"/></svg>
}
function Shape(){
 return <svg width="0" height="0" className="absolute" aria-hidden="true"><defs>
 <clipPath id="silhouette"><path d="M0 1536L7 1415 Q29 1250 65 1068 Q75 987 107 990 Q127 976 162 966 L249 928 Q354 878 385 867 L421 830 L451 792 L450 753 Q416 710 411 624 Q385 634 370 611 Q347 577 341 530 Q340 512 355 485 Q366 471 384 494 L372 335 L356 312 L357 277 L363 284 Q357 250 379 212 L368 222 Q379 199 423 167 L414 180 Q446 137 483 130 L465 145 Q478 129 509 129 L500 135 Q513 114 543 117 L529 126 Q552 107 575 117 L565 114 Q596 103 608 115 Q646 97 657 118 Q672 105 697 124 L680 119 Q720 126 734 147 L726 135 Q753 164 771 168 L754 162 Q806 188 811 222 L809 212 L826 242 L817 236 L828 275 L824 270 L830 302 L818 292 L821 313 L812 312 Q820 362 806 389 L796 487 Q819 463 831 491 Q853 546 807 611 Q793 633 764 621 L752 675 L732 724 L730 793 L743 800 Q788 858 813 866 L960 929 L1089 985 Q1118 990 1122 1044 Q1173 1288 1182 1536Z"/></clipPath>
 </defs></svg>
}
function Figure({arms=false}){return <div aria-hidden="true" className={'figure '+(arms?'arms':'')}/>}
function Hero(){
 const ref=useScene((p,el,top)=>el.style.setProperty('--p',reduced()?0:clamp(-top/innerHeight*1.75)))
 return <section id="home" ref={ref}><div className="hero">
 <h1 aria-label="Mathesh"><svg viewBox="0 0 1100 174" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="letter" x2="0" y2="1"><stop offset=".19" stopColor="#fff"/><stop offset=".42" stopColor="#f5ddff"/><stop offset=".74" stopColor="#d47afb"/><stop offset="1" stopColor="#a62de3"/></linearGradient></defs>
 <g fill="url(#letter)"><text x="4" y="164" textLength="419" lengthAdjust="spacingAndGlyphs">MAT</text><path d="M431 7H468V70H632V7H669V164H632V99H468V164H431Z"/><text x="683" y="164" textLength="413" lengthAdjust="spacingAndGlyphs">ESH</text></g><text className="phone-name" x="4" y="164" textLength="1092" lengthAdjust="spacingAndGlyphs" fill="url(#letter)">MATHESH</text></svg></h1>
 <Intro/><div className="face"><Portrait/></div><div className="fade"/>
 <div className="orbit">{[[Zap,'Projects','work'],[Award,'Certificates','certificates'],[Camera,'Journey','journey'],[Mail,'Contact','contact'],[Cpu,'Skills','skills'],[Box,'Experience','experience']].map(([Icon,label,id],i)=><a className={'bubble b'+i} key={id} href={'#'+id}><Icon size={17}/>{label}</a>)}</div>
 <div className="title"><h2>{me.role}</h2><p>{me.location}</p></div>
 </div></section>
}
function Profile(){
 return <section id="about" className="profile"><div className="profilepic"><Figure/></div>
 <svg className="branches" viewBox="0 0 100 300" preserveAspectRatio="none"><path d="M0 150C60 150 38 50 100 50M0 150H100M0 150C60 150 38 250 100 250" fill="none" stroke="#bf99ff" strokeWidth="1.5"/>{[50,150,250].map(y=><circle key={y} cx="99" cy={y} r="4" fill="white"/>)}</svg>
 <div className="details">{[[BriefcaseBusiness,'My focus','Java backend & full stack','I build APIs in Spring Boot and connect them to React and Angular interfaces.','experience'],[Layers,'My stack','Java, Spring Boot & PostgreSQL','Docker, React, TypeScript and Python','skills'],[GraduationCap,'Education','B.E. Computer Science Engineering','Cyber Security · Sethu Institute of Technology','education']].map(([Icon,l,t,d,a],i)=><motion.a initial={{opacity:0,x:22}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*.1,duration:.46}} className="glass" key={a} href={'#'+a}><small><Icon size={15}/>{l}</small><h3>{t}</h3><p>{d}</p></motion.a>)}</div></section>
}
function Clock({open}){
 const [index,set]=useState(0)
 const ref=useScene((p,el)=>{if(!short()){set(Math.round(p*2));el.style.setProperty('--angle',(48-96*p)+'deg')}})
 return <section id="experience" ref={ref}><div className="scene clock">
 <div className="dial"><div className="hand"/></div>
 <div className="heading"><small>Experience</small><h2>Where I’ve built.</h2></div>
 <div className="timeline">{experience.map(([place,date,job,desc,cert],i)=><article className={'glass '+(i===index?'lit':'')} key={job}>
 <button className="text-left" onClick={()=>{set(i);if(!short())go('experience',i/2)}}><div className="name">{place}</div><time>{date}</time><h3>{job}</h3></button><p>{desc}</p>{cert!==undefined&&<button className="pill" onClick={()=>open({cert})}><Award size={16}/> Certificate</button>}</article>)}</div>
 <Figure/><div className="floor"/></div></section>
}
function Roles({open}){
 const ref=useScene((p,el,top)=>el.style.setProperty('--spread',short()?1:clamp((innerHeight*.65-top)/(innerHeight*.74))))
 return <section id="roles" ref={ref}><div className="scene room"><div className="floor"/><Figure/><div className="heading"><small>Full stack developer</small><h2>One job title.<br/>Many roles.</h2></div>
 <div className="screens">{roles.map(([title],i)=><button key={title} className={'screen s'+i} onClick={()=>open({role:i})} style={{'--x':(i%2)*100+'%','--y':Math.floor(i/2)*50+'%'}}><span>{title}</span></button>)}</div>
 </div></section>
}
const coords=[[9,25],[22,16],[34,30],[16,44],[30,53],[6,65],[22,77],[34,74],[66,30],[79,16],[91,24],[84,45],[70,54],[94,66],[79,78],[66,75]]
const colors=['#ff9977','#91ed68','#84bfff','#62e8ff','#fe5b80','#61adff','#ffe075','#44efc7','#8ada65','#669fff','#3bd6fa','#ff8666','#6bdc82','#8cceff','#fff','#ffb34b']
function Skills({open}){
 const [chosen,set]=useState(-1)
 const ref=useScene((p,el)=>{el.style.setProperty('--line',short()?1:clamp(.04+p*1.08))})
 return <section id="skills" ref={ref}><div className="scene constellation">
 <div className="heading"><small>Technical skills</small><h2>From the API to the UI.</h2></div>
 <div className="floor"/><Figure arms/>
 <svg className="trail" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M9 25Q12 10 22 16 T34 30 Q40 43 16 44 T30 53 Q11 49 6 65 T22 77 T34 74 C50 64 46 40 66 30 Q72 11 79 16 T91 24 Q100 35 84 45 T70 54 Q88 48 94 66 T79 78 T66 75" pathLength="1" fill="none" stroke="#f0acff" strokeWidth=".24" strokeDasharray="1"/></svg>
 <Sparks/><div className="tools">{tech.map(([name,detail],i)=>{const Icon=icons[i];return <button key={i} className="tool" aria-label={name+'. '+detail} aria-pressed={chosen===i} onClick={()=>set(chosen===i?-1:i)} onBlur={()=>set(-1)} style={{left:coords[i][0]+'%',top:coords[i][1]+'%','--c':colors[i],'--t':(i%3-1)*10+'deg','--at':i/16}}>
 <Icon/>{name}<span>{detail}</span></button>})}</div>
 <button className="pill primary more" onClick={()=>open({skills:true})}><Layers size={17}/>All skills</button>
 </div></section>
}
function Education({open}){
 return <section id="education" className="inner"><small>Education</small><h2>Degrees and certificates<span>.</span></h2>
 <div className="schools">{education.map(([degree,school,date,grade])=><motion.article initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.55,delay:education.findIndex(d=>d[1]===school)*.12}} key={school} className="glass"><GraduationCap/><time>{date}</time><h3>{degree}</h3><p>{school}</p><strong>{grade}</strong></motion.article>)}</div>
 <Carousel open={open}/>
 <h3 className="subhead">Hackathons, courses and workshops</h3><div className="milestones">{milestones.map(([title,detail])=><div key={title}><h4>{title}</h4><p>{detail}</p></div>)}</div>
 </section>
}
function Controls({index,count,action,label,loop=false}){
 return <div className="controls"><button disabled={!loop&&!index} aria-label={'Previous '+label} onClick={()=>action(-1)}><ChevronLeft/></button><span aria-live="polite">{label==="project"?index:index+1} / {label==="project"?count-1:count}</span><button aria-label={'Next '+label} disabled={!loop&&index===count-1} onClick={()=>action(1)}><ChevronRight/></button></div>
}
function useSlides(count,id){
 const [page,set]=useState(0)
 const ref=useScene(p=>{if(!short())set(Math.round(p*(count-1)))})
 const move=n=>{n=clamp(n,count-1);if(short())set(n);else go(id,n/(count-1))}
 useEffect(()=>{
  const keys=e=>{
   if(document.querySelector('dialog[open]')||e.metaKey||e.altKey||e.ctrlKey)return
   const r=ref.current.getBoundingClientRect()
   if(r.top>innerHeight*.3||r.bottom<innerHeight*.7)return
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault()
    move(page+(e.key==='ArrowRight'?1:-1))
   }
  }
  window.addEventListener('keydown',keys)
  return ()=>window.removeEventListener('keydown',keys)
 })
 return {ref,page,move}
}
function swipe(cb){return {drag:'x',dragConstraints:{left:0,right:0},dragElastic:0.15,onDragEnd:(_,info)=>{if(Math.abs(info.offset.x)>45)cb(info.offset.x<0?1:-1)}}}
function Journey({open}){
 const {ref,page,move}=useSlides(3,'journey')
 const step=n=>move(page+n)
 return <section id="journey" ref={ref}><div className="scene album">
 <motion.div className={'book '+(page?'opened':'')} {...swipe(step)}>
 {album.map(([img,caption],i)=><button className={'sheet sheet'+i} key={i} onClick={()=>open({img,caption})} aria-hidden={!page||(page!==i+1&&short())} tabIndex={page&&(!short()||page===i+1)?0:-1} style={{'--active':page===i+1?1:0}}><img draggable="false" src={asset(img)} alt={caption}/><p>{caption}</p><Expand size={18}/></button>)}
 <button className="cover" onClick={()=>move(1)} disabled={!!page}><img src={asset(20)} alt="" draggable="false"/><h2>My journey</h2><p>Mathesh S · Campus life</p></button>
 </motion.div>
 <Controls index={page} count={3} action={step} label="page"/></div></section>
}
function Work({open}){
 const {ref,page,move}=useSlides(projects.length+1,'work')
 const step=n=>move(n+page)
 const [name,tag,problem,built,result,stack]=projects[page-1]||[],Icon=projectIcons[page-1]
 return <section id="work" ref={ref}><div className={'scene tunnel '+(page?'inside':'')}>
 <div className="rings">{Array.from({length:10},(_,i)=><i key={i} style={{'--i':i}}/>)}</div>
 <AnimatePresence mode="wait" initial={false}>
 {!page?<motion.div key="intro" className="gate" exit={{scale:1.8,opacity:0}} transition={{duration:.35}}><h2>Systems I’ve built<span>.</span></h2>
 <div className="portal"><Figure/></div><div className="stat left"><b>9</b>Projects</div><div className="stat right"><b>6</b>Languages</div></motion.div>
 :<motion.article key={page} {...swipe(step)} initial={{opacity:0,scale:.55}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:1.18}} transition={{duration:.24}} aria-live="polite" className="project glass">
 <div className="projecttitle"><Icon/><small>{tag}</small></div><h2>{name}</h2><p>{problem}</p><p>{built}</p>{result&&<p>{result}</p>}{stack&&<div className="stack">{stack}</div>}
 </motion.article>}
 </AnimatePresence>
 <div className="workbuttons"><button className="pill" onClick={()=>open({projects:true,move})}><Grid2X2 size={16}/>All projects</button>{page?<Controls index={page} count={projects.length+1} action={step} label="project"/>:<button className="pill primary" onClick={()=>move(1)}>Explore projects</button>}</div>
 </div></section>
}
function Contact({open}){
 const [selection,select]=useState([]),[copied,copy]=useState(false),[manual,setManual]=useState(false)
 async function copyEmail(){try{await navigator.clipboard.writeText(me.email);copy(true);setTimeout(()=>copy(false),2000)}catch{setManual(true)}}
 const subject=selection.length?selection.join(', '):'Project enquiry'
 const mail='mailto:'+me.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent('Hi Mathesh,\n\n'+(selection.length?'I’d like to discuss the following topics: '+subject+'.':'I’d like to discuss a project with you.')+'\n\n')
 const symbols=[CodeXml,Globe,Blocks,Workflow,PanelTop,Database,BriefcaseBusiness,MessageSquare]
 return <section id="contact" className="inner"><h2>Let’s talk<span>.</span></h2>
 <div className="call glass"><div className="video"><Portrait/><div className="email"><a href={'mailto:'+me.email}><Mail size={17}/>{me.email}</a><button className="pill" onClick={copyEmail}>{copied?<Check size={15}/>:<Copy size={15}/>}{copied?'Copied':'Copy email'}</button>{manual&&<input readOnly value={me.email} onFocus={e=>e.target.select()} autoFocus/>}</div></div>
 <div className="chat"><motion.div initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="chatline"><img src={asset(20)} alt=""/><strong>What do you need?</strong></motion.div>{selection.length>0&&<div className="reply">{selection.join(' · ')}</div>}
 <div className="choices">{topics.map((topic,i)=>{const Icon=symbols[i],on=selection.includes(topic);return <motion.button initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.08*i}} key={topic} className="pill" aria-pressed={on} onClick={()=>select(on?selection.filter(t=>t!==topic):[...selection,topic])}>{on?<Check size={15}/>:<Icon size={15}/>}{topic}</motion.button>})}</div>
 <a className="pill primary" href={mail}><Send size={17}/>Email me{selection.length===1?' about this topic':selection.length?' about these topics':''}</a></div></div>
 <div className="socials">{[[SiLinkedin,'LinkedIn','View my profile',me.linkedin],[SiGithub,'GitHub','Explore my code',me.github],[FileText,'Résumé','Read or print my résumé']].map(([Icon,label,sub,href])=>{
 const Tag=href?'a':'button';return <Tag key={label} className="glass" {...(href?{href,target:'_blank',rel:'noreferrer'}:{onClick:()=>open({resume:true})})}><Icon size={38}/><div><h3>{label}</h3><p>{sub}</p></div></Tag>})}</div>
 <footer><span>© 2026 {me.name}</span><a href="#home">Back to top</a></footer></section>
}
function SkillsList(){return skillset.map(([name,text])=><p key={name}><b>{name}</b> · {text}</p>)}
function Resume(){
 return <div className="resume"><h2>{me.name}</h2><h3>{me.role}</h3><p>{me.location} · {me.email}</p><p><a href={me.github}>{me.github}</a> · <a href={me.linkedin}>{me.linkedin}</a></p>
 <h4>Education</h4>{education.map(([d,s,y,g])=><p key={d}><b>{d}</b> · {s} · {y} · {g}</p>)}
 <h4>Experience & training</h4>{experience.slice().reverse().map(([p,d,j,t])=><p key={p}><b>{j} · {p}</b> · {d}<br/>{t}</p>)}
 <h4>Technical skills</h4><SkillsList/>
 <h4 className="break">Projects</h4>{projects.map(([p,t,,b])=><p key={p}><b>{p}</b> · {t}<br/>{b}</p>)}
 <h4>Certifications & activities</h4>{certs.slice(1).filter(c=>c[3]!==19).map(([n,s])=><p key={n}>{n} · {s}</p>)}{milestones.map(([n,s])=><p key={n}>{n} · {s}</p>)}<button className="pill primary" onClick={()=>window.print()}><Printer size={17}/>Print or save as PDF</button></div>
}
function Modal({item,close}){
 const el=useRef()
 useEffect(()=>{const d=el.current;d.showModal();document.body.style.overflow='hidden';return ()=>{document.body.style.overflow='';d.close()}},[])
 const cert=certs[item.cert],role=roles[item.role]
 return <dialog ref={el} onCancel={close} aria-label={cert?.[0]||role?.[0]||item.caption||(item.resume?'Résumé':item.skills?'Technical skills':'Projects')} onClick={e=>{if(e.target===el.current)close()}}>
 <div className="modalbody"><button className="close" aria-label="Close" onClick={close}><X/></button>
 {cert&&<><img src={asset(cert[3])} alt={cert[0]}/><h3>{cert[0]}</h3><p>{cert[1]} · {cert[2]}</p></>}
 {item.img&&<><img src={asset(item.img)} alt=""/><p>{item.caption}</p></>}
 {role&&<><div className="rolephoto" style={{backgroundPosition:(item.role%2)*100+'% '+Math.floor(item.role/2)*50+'%'}}/><h2>{role[0]}</h2><p>{role[1]}</p><a href="#work" className="pill primary" onClick={close}>Explore my projects</a></>}
 {item.skills&&<><h2>Technical skills</h2><SkillsList/></>}
 {item.resume&&<Resume/>}
 {item.projects&&<><h2>Projects</h2>{projects.map(([title],i)=><button key={title} className="projectrow" onClick={()=>{const move=item.move;close();requestAnimationFrame(()=>move(i+1))}}>{title}</button>)}</>}
 </div></dialog>
}
function App(){
 const [item,open]=useState(null)
 useEffect(()=>{if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})},[])
 return <MotionConfig reducedMotion="user"><Shape/><Header showResume={()=>open({resume:true})}/><main><Hero/><Profile/><Clock open={open}/><Roles open={open}/><Skills open={open}/><Education open={open}/><Journey open={open}/><Work open={open}/><Contact open={open}/></main>{item?.resume&&<div className="printcopy"><Resume/></div>}{item&&<Modal item={item} close={()=>open(null)}/>}</MotionConfig>
}
createRoot(document.getElementById('root')).render(<App/>)
