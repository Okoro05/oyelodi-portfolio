import { useState, type FormEvent } from "react";
import { Link, NavLink, Route, Routes } from "react-router-dom";
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Code2, ExternalLink, Menu, Palette, X } from "lucide-react";
import logoIcon from "../assets/logo-icon.png";
import logoFull from "../assets/logo-full.png";
import cvFile from "../cv.pdf?url";

const liveAnemoScan = "https://anemoscan-binary-frontend.vercel.app";

const projects = [
  {
    number: "01",
    name: "AnemoScan Platform",
    type: "Healthcare Technology · Full-Stack Application",
    description: "A healthcare screening platform bringing together a patient-facing experience, AI inference services and an administration workspace.",
    stack: ["React", "FastAPI", "Python", "ONNX", "PostgreSQL"],
    liveUrl: liveAnemoScan,
    status: "Production deployment available",
    mark: "AS",
  },
  {
    number: "02",
    name: "Education Enterprise Platform",
    type: "Education Technology · Enterprise Software",
    description: "A modular education management system designed around role-based access and connected academic, finance and campus workflows.",
    stack: ["TypeScript", "Node.js", "PostgreSQL", "RBAC", "REST API"],
    status: "Project in development",
    liveUrl: undefined,
    mark: "EP",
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

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const links = [
    ["/", "Home"], ["/about", "About"], ["/skills", "Skills"],
    ["/projects", "Projects"], ["/design", "Design"], ["/contact", "Contact"],
  ];
  return (
    <header className="site-header">
      <div className="container nav-shell">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img src={logoIcon} alt="" /><span>ÒYÈLÓDÌ</span>
        </Link>
        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={`nav-links ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {links.map(([path, label]) => (
            <NavLink key={path} to={path} end={path === "/"} onClick={() => setOpen(false)} className={({isActive}) => isActive ? "active" : ""}>{label}</NavLink>
          ))}
          <a className="nav-cta" href={cvFile} download="Oyelodi-CV.pdf" onClick={() => setOpen(false)}>Download CV <ArrowUpRight size={14}/></a>
        </nav>
      </div>
      {open && <button className="menu-backdrop" aria-label="Close navigation" onClick={() => setOpen(false)} />}
    </header>
  );
}

function Footer() {
  return <footer className="site-footer"><div className="container footer-inner">
    <div><span className="footer-brand">ÒYÈLÓDÌ</span><p>Build with purpose. Design with intention.</p></div>
    <p>© {new Date().getFullYear()} ÒYÈLÓDÌ. Ogun State, Nigeria.</p>
    <a href="mailto:inijesukyau@gmail.com">Let's talk <ArrowUpRight size={15}/></a>
  </div></footer>;
}

function PageIntro({eyebrow, title, description}: {eyebrow:string; title:string; description:string}) {
  return <div className="page-intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lead">{description}</p></div>;
}

function Home() {
  return <main>
    <section className="hero-section"><div className="hero-glow" />
      <div className="container hero-grid">
        <div className="hero-copy"><p className="eyebrow"><span className="status-dot"/> FULL-STACK DEVELOPER & CREATIVE DESIGNER</p>
          <img className="hero-logo" src={logoFull} alt="ÒYÈLÓDÌ · Create, Edit, Inspire" />
          <h1>Ideas into <em>working systems.</em></h1>
          <p className="lead">I build thoughtful digital products and visual identities, bringing engineering, AI and creative design together from the first idea to the final experience.</p>
          <div className="button-row"><Link className="button button-gold" to="/projects">Explore my projects <ArrowUpRight size={17}/></Link><Link className="button button-outline" to="/about">Meet the developer <ArrowRight size={17}/></Link></div>
          <p className="availability"><span className="status-dot"/> Available for freelance · Remote · Contract</p>
        </div>
        <div className="hero-card"><div className="terminal-top"><span/><span/><span/><small>OYÉLÓDÌ / PROFILE</small></div><div className="terminal-content">
          <p className="terminal-muted">const developer = &#123;</p><p><b>name:</b> "Inioluwanimi Oyelodi",</p><p><b>focus:</b> ["Software", "AI", "Design"],</p><p><b>approach:</b> "End-to-end thinking",</p><p><b>based:</b> "Nigeria"</p><p className="terminal-muted">&#125;;</p>
          <div className="terminal-divider"/><div className="terminal-foot"><span><Code2 size={15}/> SYSTEMS & SOFTWARE</span><span><Palette size={15}/> CREATIVE DESIGN</span></div>
        </div></div>
      </div>
      <div className="hero-bottom container"><span>01 / 06 — INTRODUCTION</span><span>SCROLL TO EXPLORE <ArrowDownRight size={14}/></span></div>
    </section>
    <section className="section-block"><div className="container split-callout"><div><p className="eyebrow">WHAT I DO</p><h2>Engineering with a creative point of view.</h2></div><div><p className="body-copy">From full-stack applications to healthcare technology and brand design, I care about how a product works, how it feels and how clearly it communicates.</p><Link className="text-link" to="/about">More about me <ArrowUpRight size={16}/></Link></div></div></section>
    <section className="section-block section-tint"><div className="container"><div className="section-heading"><div><p className="eyebrow">SELECTED WORK</p><h2>Built to solve real problems.</h2></div><Link className="text-link" to="/projects">View all projects <ArrowUpRight size={16}/></Link></div><div className="project-grid">{projects.map(p => <ProjectCard key={p.number} project={p}/>)}</div></div></section>
    <section className="section-block"><div className="container final-cta"><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let's make something useful.</h2><Link className="button button-gold" to="/contact">Start a conversation <ArrowUpRight size={17}/></Link></div></section>
  </main>;
}

type Project = typeof projects[number];
function ProjectCard({project}: {project:Project}) {
  return <article className="project-card"><div className="project-art"><div className="project-art-top"><span>ÒYÈLÓDÌ / SYSTEM {project.number}</span><span>{project.status === "Production deployment available" ? "LIVE" : "BUILDING"}</span></div><div className="project-art-center"><span>{project.mark}</span><div className="art-lines"><i/><i/><i/></div></div><div className="project-art-bottom"><span>SELECTED SYSTEM</span><span>{project.number} / 02</span></div></div>
    <div className="project-card-body"><p className="eyebrow">{project.type}</p><h3>{project.name}</h3><p className="body-copy">{project.description}</p><div className="tag-list">{project.stack.map(s=><span key={s}>{s}</span>)}</div>
      <div className="project-card-footer">{project.liveUrl ? <a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer">Open live project <ExternalLink size={15}/></a> : <span className="muted-note">Live preview will be added when deployed</span>}<span className="project-number">{project.number}</span></div>
    </div></article>;
}

function About() {
  return <main className="page-main"><div className="container"><PageIntro eyebrow="01 / ABOUT" title="The person behind the work." description="A developer with a creative mindset, interested in building useful systems and making digital experiences feel considered."/>
    <div className="about-layout"><div className="portrait-placeholder"><div className="portrait-inner"><span className="portrait-plus">＋</span><strong>Your portrait goes here</strong><small>PERSONAL PHOTO PLACEHOLDER</small></div><span className="portrait-label">INIOLUWANIMI OYELÓDÌ</span></div>
      <div className="about-text"><p className="eyebrow">A LITTLE ABOUT ME</p><h2>Building across technology and creativity.</h2><p className="body-copy">I'm a computer science graduate and full-stack developer with a strong creative side. I build software and design its identity, with interests across healthcare technology, educational systems, AI-assisted applications and digital media.</p><p className="body-copy">I enjoy working across the full product lifecycle: understanding a problem, shaping the interface, building the system behind it and refining the details that make it useful. I also bring around five years of graphic design experience to the way I approach visual communication.</p>
        <div className="about-facts"><div><b>01</b><span>Full-stack development</span></div><div><b>02</b><span>AI & applied technology</span></div><div><b>03</b><span>Creative design</span></div></div><a className="text-link" href={cvFile} download="Oyelodi-CV.pdf">Download my CV <ArrowUpRight size={16}/></a>
      </div></div></div></main>;
}

function Skills() {
  return <main className="page-main"><div className="container"><PageIntro eyebrow="02 / CAPABILITIES" title="Tools for turning ideas into products." description="A growing toolkit across software engineering, AI-enabled systems and visual design. These are the areas I work with and continue to develop."/>
    <div className="skills-grid">{skillGroups.map((g,i)=><article className="skill-card" key={g.title}><span className="skill-index">0{i+1}</span><h2>{g.title}</h2><div className="tag-list">{g.items.map(item=><span key={item}>{item}</span>)}</div></article>)}</div>
    <div className="note-panel"><Code2 size={22}/><p>My approach is practical: choose tools that solve the problem, keep the architecture understandable and build for the people who will use the product.</p></div></div></main>;
}

function Projects() {
  return <main className="page-main"><div className="container"><PageIntro eyebrow="03 / SELECTED WORK" title="Systems built with purpose." description="A selection of software projects across healthcare and education. Where a public deployment is available, you can open the working application directly."/>
    <div className="project-grid project-grid-page">{projects.map(p=><ProjectCard key={p.number} project={p}/>)}</div>
    <div className="project-note"><p className="eyebrow">MORE WORK IN PROGRESS</p><p className="body-copy">Additional systems and creative projects will be added as their public previews are ready.</p></div></div></main>;
}

const designCategories = ["All", "Flyers", "Branding", "Social Media", "Event Graphics"];
function Design() {
  const [filter,setFilter]=useState("All");
  return <main className="page-main"><div className="container"><PageIntro eyebrow="04 / CREATIVE DESIGN" title="Visuals with a clear identity." description="A dedicated space for selected graphic design work. The gallery is prepared for original artwork and case studies to be added."/>
    <div className="filter-tabs">{designCategories.map(f=><button key={f} className={filter===f?"selected":""} onClick={()=>setFilter(f)}>{f}</button>)}</div>
    <div className="design-empty-grid">{(filter==="All"?["Flyer design","Brand identity","Social media graphics","Event artwork","Business cards","Campaign visuals"]: [filter+" showcase"]).map((x,i)=><div className="design-placeholder" key={x}><Palette size={24}/><b>{x}</b><span>ARTWORK SLOT {String(i+1).padStart(2,"0")}</span></div>)}</div>
    </div></main>;
}

function Contact() {
  const [sent,setSent]=useState(false);
  function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data=new FormData(e.currentTarget);
    const subject=encodeURIComponent("Portfolio enquiry from "+String(data.get("name")));
    const body=encodeURIComponent("Name: "+data.get("name")+"\nEmail: "+data.get("email")+"\nProject details: "+data.get("message"));
    window.location.href="mailto:inijesukyau@gmail.com?subject="+subject+"&body="+body;
    setSent(true);
  }
  return <main className="page-main"><div className="container"><PageIntro eyebrow="05 / CONTACT" title="Have a system to build?" description="Tell me a little about what you're working on. I'm open to thoughtful collaborations, freelance work and new opportunities."/>
    <div className="contact-layout"><div className="contact-details"><p className="eyebrow">GET IN TOUCH</p><a href="mailto:inijesukyau@gmail.com">inijesukyau@gmail.com <ArrowUpRight size={16}/></a><a href="https://wa.me/2347018624286" target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={16}/></a><a href="https://www.linkedin.com/in/inioluwanimi-oyelodi-0a0a58401/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16}/></a><p className="muted-note">Ogun State, Nigeria · Available remotely</p></div>
      <form className="contact-form" onSubmit={submit}><label>Your name<input name="name" required placeholder="Your name"/></label><label>Email address<input name="email" type="email" required placeholder="you@example.com"/></label><label>Tell me about your project<textarea name="message" required rows={5} placeholder="What would you like to build?"/></label><button className="button button-gold" type="submit">Prepare message <ArrowUpRight size={17}/></button>{sent&&<p className="form-hint">Your email app should open with the message prepared. If it doesn't, email me directly.</p>}</form>
    </div></div></main>;
}

function NotFound() {
  return <main className="page-main"><div className="container not-found"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>This page isn't here.</h1><Link className="button button-gold" to="/">Return home <ArrowLeft size={16}/></Link></div></main>;
}

export default function App() {
  return <div className="app-shell"><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/skills" element={<Skills/>}/><Route path="/projects" element={<Projects/>}/><Route path="/design" element={<Design/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes><Footer/></div>;
}
