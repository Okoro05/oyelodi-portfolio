import {useEffect,useRef,useState} from "react";
import {ArrowDownRight} from "lucide-react";
import cvFile from "../cv.pdf?url";
import * as pdfjsLib from "pdfjs-dist";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
pdfjsLib.GlobalWorkerOptions.workerSrc=pdfWorkerUrl;

export default function CVViewer(){
 const [document,setDocument]=useState<pdfjsLib.PDFDocumentProxy|null>(null);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState("");
 const [pageNumbers,setPageNumbers]=useState<number[]>([]);
 const viewerRef=useRef<HTMLDivElement>(null);
 const canvasRefs=useRef<(HTMLCanvasElement|null)[]>([]);
 useEffect(()=>{
  let active=true;
  const task=pdfjsLib.getDocument({url:cvFile});
  task.promise.then(pdf=>{if(!active){void pdf.destroy();return;}setDocument(pdf);setPageNumbers(Array.from({length:pdf.numPages},(_,i)=>i+1));setLoading(false);})
   .catch((reason:unknown)=>{if(!active)return;setError(reason instanceof Error?reason.message:"The CV could not be displayed.");setLoading(false);});
  return()=>{active=false;void task.destroy();};
 },[]);
 useEffect(()=>{
  if(!document||!viewerRef.current)return;
  let cancelled=false;
  let tasks:Array<ReturnType<Awaited<ReturnType<typeof document.getPage>>["render"]>>=[];
  const renderPages=async()=>{
   tasks.forEach(task=>task.cancel());tasks=[];
   const width=viewerRef.current?.clientWidth??800;
   const ratio=Math.min(window.devicePixelRatio||1,2);
   for(const n of pageNumbers){
    if(cancelled)return;
    const canvas=canvasRefs.current[n-1];if(!canvas)continue;
    const page=await document.getPage(n);
    const base=page.getViewport({scale:1});
    const viewport=page.getViewport({scale:Math.max(.5,(width-32)/base.width)});
    const context=canvas.getContext("2d");if(!context)continue;
    canvas.width=Math.floor(viewport.width*ratio);canvas.height=Math.floor(viewport.height*ratio);
    canvas.style.width=viewport.width+"px";canvas.style.height=viewport.height+"px";
    const task=page.render({canvasContext:context,viewport,transform:ratio===1?undefined:[ratio,0,0,ratio,0,0]});
    tasks.push(task);
    try{await task.promise;}catch(reason){if(!cancelled&&!(reason instanceof Error&&reason.name==="RenderingCancelledException"))setError("A page of the CV could not be rendered.");}
   }
  };
  void renderPages();
  const observer=new ResizeObserver(()=>void renderPages());observer.observe(viewerRef.current);
  return()=>{cancelled=true;observer.disconnect();tasks.forEach(task=>task.cancel());};
 },[document,pageNumbers]);
 return <main className="page-main"><div className="container">
  <div className="page-intro"><p className="eyebrow">CV / CURRICULUM VITAE</p><h1>Oyelodi Inioluwanimi</h1><p className="lead">View or download my current curriculum vitae.</p></div>
  <div className="cv-actions"><a className="button button-primary" href={cvFile} download="Oyelodi-Inioluwanimi-CV.pdf">Download CV <ArrowDownRight size={16}/></a></div>
  {loading&&<p role="status" className="muted-note">Loading CV…</p>}
  {error&&<p role="alert" className="muted-note">{error}</p>}
  <div ref={viewerRef} className="cv-viewer">{pageNumbers.map(n=><canvas key={n} ref={el=>{canvasRefs.current[n-1]=el;}} aria-label={"CV page "+n}/>)}</div>
 </div></main>;
}
