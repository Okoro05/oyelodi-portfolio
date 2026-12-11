import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Code2, ExternalLink, Palette, Menu, X } from "lucide-react";
import type { IconType } from "react-icons";
import { SiTypescript, SiJavascript, SiPython, SiPhp, SiDart, SiMysql, SiReact, SiVite, SiTailwindcss, SiHtml5, SiCss, SiNodedotjs, SiFastapi, SiPostgresql, SiSqlite, SiOpencv, SiGit, SiGithub, SiVercel, SiRender, SiPostman, SiFigma, SiOnnx } from "react-icons/si";
import cvFile from "../cv.pdf?url";
import * as pdfjsLib from "pdfjs-dist";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

const liveAnemoScan = "https://anemoscan-binary-frontend.vercel.app";
const liveEduPlatform = "https://edu-platform-okoro2.vercel.app";

function trackPortfolioEvent(eventName:string,eventData:Record<string,string|number>={}){
  try{
    let sessionKey=sessionStorage.getItem("oyelodi.analytics.session");
    if(!sessionKey){sessionKey=crypto.randomUUID();sessionStorage.setItem("oyelodi.analytics.session",sessionKey);}
    fetch("https://oyelodi-creative-technology.vercel.app/api/analytics/track",{
      method:"POST",mode:"cors",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({websiteKey:"oyelodi-portfolio",sessionKey,eventName,path:window.location.pathname,eventData}),
      keepalive:true
    }).catch(()=>{});
  }catch{}
}

type SocialLink = { platform: string; url: string };
type PublicProfile = { name: string; role: string; location: string; portrait?: string | null };
const defaultSocialLinks: SocialLink[] = [{platform:"TikTok",url:"https://www.tiktok.com/@ini1_05"},{platform:"X",url:"https://x.com/i_oyelodi"},{platform:"LinkedIn",url:"https://www.linkedin.com/in/inioluwanimi"}];

const projects = [
  {
    number: "01",
    name: "AnemoScan Platform",
    type: "Healthcare Technology · Full-Stack Application",
    description: "A healthcare screening platform bringing together a patient-facing experience, AI inference services and an administration workspace.",
    stack: ["React", "FastAPI", "Python", "ONNX", "PostgreSQL"],
    liveUrl: liveAnemoScan,
    status: "Production deployment available",
    linkLabel: "Open live project",
    mark: "AS",
  },
  {
    number: "02",
    name: "Edu Platform",
    type: "Education Technology · Multi-Platform System",
    description: "A modular education platform connecting student, staff and institutional workflows across academic management, finance, campus services and administration. The public frontend preview is available while the wider platform remains in development.",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "RBAC"],
    status: "Development paused · Public preview available",
    liveUrl: liveEduPlatform,
    linkLabel: "Open live preview",
    mark: "EDU",
  },
];

const skillGroups = [
  { title: "Programming Languages", items: ["TypeScript", "JavaScript", "Python", "PHP", "Dart", "SQL"] },
  { title: "Frontend Development", items: ["React", "Vite", "Tailwind CSS", "Responsive UI", "HTML", "CSS"] },
  { title: "Backend & Data", items: ["Node.js", "FastAPI", "REST APIs", "PostgreSQL", "MySQL", "SQLite"] },
  { title: "AI & Engineering", items: ["Machine Learning", "ONNX Runtime", "Computer Vision", "Model Integration", "MVC", "RBAC"] },
  { title: "Creative Design", items: ["Graphic Design", "UI/UX", "Brand Identity", "Typography", "Figma", "Visual Storytelling"] },
  { title: "Tools & Workflow", items: ["Git", "GitHub", "VS Code", "Vercel", "Render", "Postman"] },
];

function OIMark({className=""}:{className?:string}){return <span className={"oi-mark "+className} aria-label="OI monogram"><span>O</span><i>I</i></span>;}
function Header() {
 const [open,setOpen]=useState(false);
 const links=[["/","Home"],["/about","About"],["/skills","Skills"],["/projects","Projects"],["/design","Design"],["/services","Services"],["/contact","Contact"]];
 const close=()=>setOpen(false);
 return <header className="site-header"><div className="container nav-shell"><Link to="/" className="brand" onClick={close}><OIMark/><span className="brand-name">Oyelodi Inioluwanimi<small>CREATIVE · TECHNOLOGY</small></span></Link><button className="menu-toggle" type="button" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?<X/>:<Menu/>}</button><nav className={"nav-links"+(open?" is-open":"")} aria-label="Main navigation">{links.map(([path,label])=><NavLink key={path} to={path} end={path==="/"} onClick={close} className={({isActive})=>isActive?"active":""}>{label}</NavLink>)}<Link className="nav-cta" to="/contact" onClick={close}>Hire me <ArrowUpRight size={15}/></Link></nav></div></header>;
}
function Footer({socialLinks,profile}:{socialLinks:SocialLink[];profile:PublicProfile}) {
 return <footer className="site-footer"><div className="container footer-inner"><div className="footer-identity"><OIMark/><div><strong>Oyelodi Inioluwanimi</strong><p>Creative thinking. Thoughtful technology.</p></div></div><div className="footer-social-links">{socialLinks.map(s=><a key={s.platform} href={s.url} target="_blank" rel="noreferrer">{s.platform}<ArrowUpRight size={13}/></a>)}</div><div className="footer-meta"><span>© {new Date().getFullYear()} Oyelodi Inioluwanimi</span><a href="mailto:inijesukyau@gmail.com">Get in touch <ArrowUpRight size={14}/></a></div></div></footer>;
}
function PageIntro({eyebrow, title, description}: {eyebrow:string; title:string; description:string}) {
  return <div className="page-intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lead">{description}</p></div>;
}

function Home({projects,profile}:{projects:Project[];profile:PublicProfile}) {
 return <main><section className="hero-section"><div className="hero-grid-pattern"/><div className="container hero-grid"><div className="hero-copy"><p className="eyebrow"><span className="status-dot"/> {profile.role}</p><p className="hero-kicker">PERSONAL PORTFOLIO <span>/</span> NIGERIA</p><h1>Oyelodi<br/><em>Inioluwanimi.</em></h1><p className="hero-summary">I bring creative design and software engineering together to shape clear visual identities and useful digital products.</p><p className="hero-detail">From graphic design and visual communication to web development, full-stack systems and applied AI, I enjoy turning ideas into experiences people can use.</p><div className="button-row"><Link className="button button-primary" to="/projects">Explore selected work <ArrowUpRight size={17}/></Link><Link className="button button-secondary" to="/contact">Contact me <ArrowRight size={17}/></Link></div><div className="availability"><span className="status-dot"/> Open to remote, freelance and contract opportunities</div></div><div className="hero-visual"><div className="hero-image-frame"><img src={profile.portrait||"/founder-portrait.png"} alt="Portrait of Oyelodi Inioluwanimi" fetchPriority="high"/><div className="image-index">OI / 001</div></div><div className="hero-monogram-panel"><OIMark className="hero-large-mark"/><span>DESIGN × ENGINEERING</span><b>Ideas made tangible.</b></div><div className="hero-coordinate">NIGERIA<br/>CREATIVE / TECH</div></div></div><div className="container hero-bottom"><span>01 — INTRODUCTION</span><span>SCROLL TO EXPLORE <ArrowDownRight size={14}/></span></div></section>
 <section className="section-block intro-band"><div className="container split-callout"><div><p className="eyebrow">A CREATIVE + TECHNICAL PRACTICE</p><h2>Different disciplines.<br/><em>One thoughtful approach.</em></h2></div><div><p className="body-copy">I work across the visual and technical sides of digital products. That means caring about the system behind an experience and the details people see, feel and interact with.</p><Link className="text-link" to="/about">More about me <ArrowUpRight size={16}/></Link></div></div></section>
 <section className="section-block section-tint" id="selected-work"><div className="container"><div className="section-heading"><div><p className="eyebrow">SELECTED WORK</p><h2>Projects with a purpose.</h2></div><Link className="text-link" to="/projects">All projects <ArrowUpRight size={16}/></Link></div><div className="project-grid">{projects.slice(0,4).map(p=><ProjectCard key={p.number} project={p}/>)}</div></div></section>
 <section className="section-block"><div className="container service-preview"><div><p className="eyebrow">HOW I CAN HELP</p><h2>Creative clarity.<br/><em>Technical delivery.</em></h2><p className="body-copy">A connected set of creative and engineering services, shaped around what the work actually needs.</p><Link className="text-link" to="/services">Explore services <ArrowUpRight size={16}/></Link></div><div className="service-preview-list"><div><span>01</span><b>Web development</b><ArrowUpRight size={16}/></div><div><span>02</span><b>Software engineering</b><ArrowUpRight size={16}/></div><div><span>03</span><b>Graphic & UI design</b><ArrowUpRight size={16}/></div></div></div></section>
 <section className="section-block final-cta"><div className="container"><p className="eyebrow">HAVE AN IDEA?</p><h2>Let's make it work.</h2><p className="body-copy">Have a project, a design brief or an opportunity to discuss?</p><Link className="button button-primary" to="/contact">Start a conversation <ArrowUpRight size={17}/></Link></div></section></main>;
}
type Project = typeof projects[number];
function ProjectCard({project}: {project:Project}) {
  return <article className="project-card"><div className="project-art"><div className="project-art-top"><span>OI / SYSTEM {project.number}</span><span>FEATURED WORK</span></div><div className="project-art-center"><span>{project.mark}</span><div className="art-lines"><i/><i/><i/></div></div><div className="project-art-bottom"><span>SELECTED SYSTEM</span><span>{project.number} / 02</span></div></div>
    <div className="project-card-body"><p className="eyebrow">{project.type}</p><h3>{project.name}</h3><p className="body-copy">{project.description}</p><p className="muted-note">{project.status}</p><div className="tag-list">{project.stack.map(s=><span key={s}>{s}</span>)}</div>
      <div className="project-card-footer">{project.liveUrl ? <a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer" onClick={()=>trackPortfolioEvent("project_opened",{projectSlug:project.mark.toLowerCase()})}>{project.linkLabel} <ExternalLink size={15}/></a> : <span className="muted-note">Project details available on request</span>}<span className="project-number">{project.number}</span></div>
    </div></article>;
}

function About({profile}:{profile:PublicProfile}) {
  return <main className="page-main"><div className="container"><PageIntro eyebrow="01 / ABOUT" title="The person behind the work." description={profile.role+" with a creative mindset, interested in building useful systems and making digital experiences feel considered."}/>
    <div className="about-layout"><div className="portrait-placeholder">{profile.portrait?<img className="portfolio-founder-portrait" src={profile.portrait} alt={"Portrait of "+profile.name}/>:<div className="portrait-inner"><span className="portrait-plus">＋</span><strong>Your portrait goes here</strong><small>PERSONAL PHOTO PLACEHOLDER</small></div>}<span className="portrait-label">{profile.name.toUpperCase()}</span></div>
      <div className="about-text"><p className="eyebrow">A LITTLE ABOUT ME</p><h2>Building across technology and creativity.</h2><p className="body-copy">I'm a computer science graduate and full-stack developer with a strong creative side. I build software and design its identity, with interests across healthcare technology, educational systems, AI-assisted applications and digital media.</p><p className="body-copy">I enjoy working across the full product lifecycle: understanding a problem, shaping the interface, building the system behind it and refining the details that make it useful. I also bring around five years of graphic design experience to the way I approach visual communication.</p>
        <div className="about-facts"><div><b>01</b><span>Full-stack development</span></div><div><b>02</b><span>AI & applied technology</span></div><div><b>03</b><span>Creative design</span></div></div><div className="button-row"><Link className="button button-gold" to="/cv">View my CV <ExternalLink size={16}/></Link></div>
      </div></div></div></main>;
}

const skillIcons: Record<string, IconType> = {
  TypeScript: SiTypescript, JavaScript: SiJavascript, Python: SiPython, PHP: SiPhp, Dart: SiDart, SQL: SiPostgresql,
  React: SiReact, Vite: SiVite, "Tailwind CSS": SiTailwindcss, HTML: SiHtml5, CSS: SiCss,
  "Node.js": SiNodedotjs, FastAPI: SiFastapi, PostgreSQL: SiPostgresql, MySQL: SiMysql, SQLite: SiSqlite,
  "Computer Vision": SiOpencv, "ONNX Runtime": SiOnnx, Git: SiGit, GitHub: SiGithub, Vercel: SiVercel,
  Render: SiRender, Postman: SiPostman, Figma: SiFigma, "Graphic Design": SiFigma,
  "Brand Identity": SiFigma
};

function Skills() {
  return <main className="page-main"><div className="container"><PageIntro eyebrow="02 / CAPABILITIES" title="Tools for turning ideas into products." description="A growing toolkit across software engineering, AI-enabled systems and visual design. These are the areas I work with and continue to develop."/>
    <div className="skills-grid">{skillGroups.map((g,i)=><article className="skill-card" key={g.title}><div className="skill-card-heading"><span className="skill-index">0{i+1}</span><span className="skill-count">{String(g.items.length).padStart(2,"0")} SKILLS</span></div><h2>{g.title}</h2><div className="skill-logo-grid">{g.items.map(item=>{const SkillIcon=skillIcons[item];return <div className="skill-logo-item" key={item}>{SkillIcon?<SkillIcon aria-hidden="true"/>:<Code2 aria-hidden="true"/>}<span>{item}</span></div>;})}</div></article>)}</div>
    <div className="note-panel"><Code2 size={22}/><p>My approach is practical: choose tools that solve the problem, keep the architecture understandable and build for the people who will use the product.</p></div></div></main>;
}

function Projects({projects}:{projects:Project[]}) {
  return <main className="page-main"><div className="container"><PageIntro eyebrow="03 / SELECTED WORK" title="Systems built with purpose." description="A selection of software projects across healthcare and education. Where a public deployment is available, you can open the working application directly."/>
    <div className="project-grid project-grid-page">{projects.map(p=><ProjectCard key={p.number} project={p}/>)}</div>
    <div className="project-note"><p className="eyebrow">LOOKING FOR SOMETHING ELSE?</p><h2>There is more to explore.</h2><p className="body-copy">I have worked on other projects beyond the selected pieces shown here. Get in touch if you would like to see more of my work, discuss a particular solution or request additional project details.</p><Link className="text-link" to="/contact">Ask me about other projects <ArrowUpRight size={16}/></Link></div></div></main>;
}

const designServices = [
  {number:"01",title:"Brand identity",description:"Visual direction, logo systems, color palettes and the details that make a brand recognizable.",icon:"✳"},
  {number:"02",title:"Campaign & flyer design",description:"Purposeful promotional graphics for announcements, launches, events and campaigns.",icon:"▧"},
  {number:"03",title:"Social media design",description:"Consistent, platform-ready visual content built to communicate clearly and hold attention.",icon:"◫"},
  {number:"04",title:"Print & editorial",description:"Layouts and print materials with considered typography, hierarchy and production-ready detail.",icon:"▤"}
];
function Design() {
  return <main className="page-main"><div className="container"><PageIntro eyebrow="04 / CREATIVE DESIGN" title="Design that gives ideas a visual voice." description="Graphic design is a core part of my work, not an afterthought. With around five years of design experience, I approach each brief with attention to identity, clarity and craft."/>
    <section className="design-feature"><div className="design-feature-copy"><p className="eyebrow">PERSONAL DESIGN PRACTICE</p><h2>Make it clear. Make it memorable.</h2><p className="body-copy">From brand identity to campaign graphics, I enjoy turning a message into a visual system that feels intentional and consistent. This page introduces the areas I work across while I prepare selected original pieces for the portfolio gallery.</p><Link className="button button-gold" to="/contact">Discuss a design project <ArrowUpRight size={17}/></Link></div><div className="design-feature-art"><div className="design-art-frame"><span>O.</span><i>FORM / FUNCTION / FEELING</i><b>OI<br/>DESIGN</b><small>CREATIVE DESIGN PRACTICE · EST. 2021</small></div></div></section>
    <div className="design-services-heading"><p className="eyebrow">AREAS OF PRACTICE</p><h2>What I can help you create.</h2></div>
    <div className="design-services-grid">{designServices.map(item=><article className="design-service-card" key={item.number}><span className="design-service-number">{item.number}</span><span className="design-service-symbol">{item.icon}</span><h3>{item.title}</h3><p className="body-copy">{item.description}</p></article>)}</div>
    <div className="design-contact-strip"><div><p className="eyebrow">HAVE A DESIGN BRIEF?</p><h2>Let's give it a strong visual direction.</h2></div><Link className="button button-outline" to="/contact">Start a conversation <ArrowUpRight size={16}/></Link></div>
    </div></main>;
}

function Services() {
 const items=[["01","Web development","Responsive websites and interfaces built around clear content, useful interactions and maintainable code."],["02","Software engineering","Full-stack application development, API integration and practical system architecture."],["03","Graphic design","Brand identity, campaign graphics, social media visuals and print-ready communication."],["04","UI/UX design","Interface structure, visual hierarchy and user flows that make digital products easier to use."]];
 return <main className="page-main"><div className="container"><PageIntro eyebrow="05 / SERVICES" title="Creative and technical services." description="I can contribute to a project at the visual, interface or engineering level, or help bring those parts together."/><div className="services-grid">{items.map(([n,title,text])=><article className="service-card" key={n}><div><span>{n}</span><Code2 size={23}/></div><h2>{title}</h2><p className="body-copy">{text}</p><Link to="/contact" className="text-link">Discuss a project <ArrowUpRight size={15}/></Link></article>)}</div><div className="services-note"><h2>Tell me what you are trying to make.</h2><Link className="button button-primary" to="/contact">Contact me <ArrowUpRight size={16}/></Link></div></div></main>;
}

function Contact({socialLinks,profile}:{socialLinks:SocialLink[];profile:PublicProfile}) {
  const [sent,setSent]=useState(false);
  function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data=new FormData(e.currentTarget);
    const subject=encodeURIComponent("Portfolio enquiry from "+String(data.get("name")));
    const body=encodeURIComponent("Name: "+data.get("name")+"\\nEmail: "+data.get("email")+"\\nProject details: "+data.get("message"));
    window.location.href="mailto:inijesukyau@gmail.com?subject="+subject+"&body="+body;
    setSent(true);
  }
  return <main className="page-main"><div className="container"><PageIntro eyebrow="05 / CONTACT" title="Have a system to build?" description="Tell me a little about what you're working on. I'm open to thoughtful collaborations, freelance work and new opportunities."/>
    <div className="contact-layout"><div className="contact-details"><p className="eyebrow">GET IN TOUCH</p><a href="mailto:inijesukyau@gmail.com">inijesukyau@gmail.com <ArrowUpRight size={16}/></a><a href="https://wa.me/2347018624286" target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={16}/></a>{socialLinks.map(s=><a key={s.platform} href={s.url} target="_blank" rel="noreferrer">{s.platform} <ArrowUpRight size={16}/></a>)}<p className="muted-note">{profile.location} · Available remotely</p></div>
      <form className="contact-form" onSubmit={submit}><label>Your name<input name="name" required placeholder="Your name"/></label><label>Email address<input name="email" type="email" required placeholder="you@example.com"/></label><label>Tell me about your project<textarea name="message" required rows={5} placeholder="What would you like to build?"/></label><button className="button button-gold" type="submit">Prepare message <ArrowUpRight size={17}/></button>{sent&&<p className="form-hint">Your email app should open with the message prepared. If it doesn't, email me directly.</p>}</form>
    </div></div></main>;
}

function CVViewer() {
  const [document, setDocument] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pageNumbers, setPageNumbers] = useState<number[]>([]);
  const viewerRef = useRef<HTMLDivElement>(null);
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);

  useEffect(() => {
    let active = true;
    const task = pdfjsLib.getDocument({ url: cvFile });
    task.promise.then((pdf) => {
      if (!active) { void pdf.destroy(); return; }
      setDocument(pdf);
      setPageNumbers(Array.from({ length: pdf.numPages }, (_, index) => index + 1));
      setLoading(false);
    }).catch((reason: unknown) => {
      if (!active) return;
      setError(reason instanceof Error ? reason.message : "The CV could not be displayed.");
      setLoading(false);
    });
    return () => {
      active = false;
      void task.destroy();
    };
  }, []);

  useEffect(() => {
    if (!document || !viewerRef.current) return;
    let cancelled = false;
    let renderTasks: Array<ReturnType<Awaited<ReturnType<typeof document.getPage>>["render"]>> = [];
    const renderPages = async () => {
      renderTasks.forEach((task) => task.cancel());
      renderTasks = [];
      const containerWidth = viewerRef.current?.clientWidth ?? 800;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      for (const pageNumber of pageNumbers) {
        if (cancelled) return;
        const canvas = canvasRefs.current[pageNumber - 1];
        if (!canvas) continue;
        const page = await document.getPage(pageNumber);
        const baseViewport = page.getViewport({ scale: 1 });
        const scale = Math.max(0.5, (containerWidth - 32) / baseViewport.width);
        const viewport = page.getViewport({ scale });
        const context = canvas.getContext("2d");
        if (!context) continue;
        canvas.width = Math.floor(viewport.width * pixelRatio);
        canvas.height = Math.floor(viewport.height * pixelRatio);
        canvas.style.width = `${viewport.width}px`;
        canvas.style.height = `${viewport.height}px`;
        const task = page.render({
          canvasContext: context,
          viewport,
          transform: pixelRatio === 1 ? undefined : [pixelRatio, 0, 0, pixelRatio, 0, 0]
        });
        renderTasks.push(task);
        try { await task.promise; } catch (reason) {
          if (!cancelled && !(reason instanceof Error && reason.name === "RenderingCancelledException")) {
            setError("A page of the CV could not be rendered.");
          }
        }
      }
    };
    void renderPages();
    const observer = new ResizeObserver(() => { void renderPages(); });
    observer.observe(viewerRef.current);
    return () => {
      cancelled = true;
      observer.disconnect();
      renderTasks.forEach((task) => task.cancel());
    };
  }, [document, pageNumbers]);

  return <main className="page-main"><div className="container">
    <PageIntro eyebrow="CV / CURRICULUM VITAE" title="Oyelodi Inioluwanimi" description="Professional experience, technical skills and education."/>
    {loading && <p role="status" className="muted-note">Loading CV…</p>}
    {error && <p role="alert" className="muted-note">{error}</p>}
    <div ref={viewerRef} style={{width:"100%",display:"grid",justifyItems:"center",gap:20,padding:"16px 0",background:"#e8e8e8",borderRadius:10,overflow:"hidden"}}>
      {pageNumbers.map((pageNumber) => <canvas key={pageNumber} ref={(node) => { canvasRefs.current[pageNumber - 1] = node; }} aria-label={`CV page ${pageNumber}`} style={{display:"block",maxWidth:"100%",height:"auto",background:"#fff",boxShadow:"0 2px 12px rgba(0,0,0,.16)"}} />)}
    </div>
  </div></main>;
}
function NotFound() {
  return <main className="page-main"><div className="container not-found"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>This page isn't here.</h1><Link className="button button-gold" to="/">Return home <ArrowLeft size={16}/></Link></div></main>;
}

export default function App() {
  const [liveProjects,setLiveProjects]=useState<Project[]>(projects);
  const [socialLinks,setSocialLinks]=useState<SocialLink[]>(defaultSocialLinks);
  const [profile,setProfile]=useState<PublicProfile>({name:"Oyelodi Inioluwanimi",role:"Full-Stack Developer & Creative Designer",location:"Nigeria",portrait:"/founder-portrait.png"});
  const location=useLocation();
  const lastTrackedPath=useRef("");
  useEffect(()=>{
    let mounted=true;
    fetch("https://oyelodi-creative-technology.vercel.app/api/public/portfolio",{headers:{Accept:"application/json"}})
      .then(response=>{if(!response.ok)throw new Error("Portfolio content API unavailable");return response.json();})
      .then(data=>{
        if(!mounted||!Array.isArray(data.projects)||data.projects.length===0)return;
        const mapped:Project[]=data.projects.map((item:any,index:number)=>{
          const original=item.slug==="anemoscan-platform"?projects[0]:item.slug==="edu-platform"?projects[1]:undefined;
          return {
            number:String(index+1).padStart(2,"0"),
            name:item.title||original?.name||"Portfolio project",
            type:item.category?item.category+" · Project":original?.type||"Selected project",
            description:item.description||item.summary||original?.description||"",
            stack:original?.stack||[],
            liveUrl:item.project_url||undefined,
            status:item.slug==="edu-platform"?"Development paused · Public preview available":original?.status||"Published project",
            linkLabel:"Open live project",
            mark:original?.mark||"OY"
          };
        });
        setLiveProjects(mapped);
        if(Array.isArray(data.socialLinks))setSocialLinks(data.socialLinks);
        if(data.profile)setProfile((old)=>({...old,...data.profile,name:"Oyelodi Inioluwanimi",portrait:data.profile.portrait||old.portrait}));
      }).catch(()=>{});
    return ()=>{mounted=false;};
  },[]);
  useEffect(()=>{
    if(lastTrackedPath.current===location.pathname)return;
    lastTrackedPath.current=location.pathname;
    try{
      let sessionKey=sessionStorage.getItem("oyelodi.analytics.session");
      if(!sessionKey){sessionKey=crypto.randomUUID();sessionStorage.setItem("oyelodi.analytics.session",sessionKey);}
      fetch("https://oyelodi-creative-technology.vercel.app/api/analytics/track",{
        method:"POST",mode:"cors",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({websiteKey:"oyelodi-portfolio",sessionKey,path:location.pathname,referrer:document.referrer}),
        keepalive:true
      }).catch(()=>{});
    }catch{}
  },[location.pathname]);
  return <div className="app-shell"><Header/><Routes><Route path="/" element={<Home projects={liveProjects} profile={profile}/>}/><Route path="/about" element={<About profile={profile}/>}/><Route path="/skills" element={<Skills/>}/><Route path="/projects" element={<Projects projects={liveProjects}/>}/><Route path="/design" element={<Design/>}/><Route path="/services" element={<Services/>}/><Route path="/contact" element={<Contact socialLinks={socialLinks} profile={profile}/>}/><Route path="/cv" element={<CVViewer/>}/><Route path="*" element={<NotFound/>}/></Routes><Footer socialLinks={socialLinks} profile={profile}/></div>;
}
