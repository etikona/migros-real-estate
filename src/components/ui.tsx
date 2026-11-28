'use client';
import {useEffect,useRef,useState} from 'react';import {motion,useInView,animate} from 'framer-motion';
export function Img({id,alt,className=''}:{id:string;alt:string;className?:string}){
  const [e,setE]=useState(false);
  return e?<div role="img" aria-label={alt} className={`fb ${className}`}/>:
  // eslint-disable-next-line @next/next/no-img-element
  <img src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=75`} alt={alt} loading="lazy" onError={()=>setE(true)} className={className}/>;}
export function Reveal({children,d=0,className=''}:{children:React.ReactNode;d?:number;className?:string}){
  return <motion.div className={className} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:.7,delay:d,ease:[.22,1,.36,1]}}>{children}</motion.div>;}
export function Count({to}:{to:number}){
  const r=useRef<HTMLSpanElement>(null);const v=useInView(r,{once:true});const [n,setN]=useState(0);
  useEffect(()=>{if(!v)return;const c=animate(0,to,{duration:1.5,ease:'easeOut',onUpdate:x=>setN(Math.round(x))});return()=>c.stop()},[v,to]);
  return <span ref={r}>{n}</span>;}
export function useLead(){
  const [st,setSt]=useState<'idle'|'busy'|'ok'|'demo'|'err'>('idle');
  async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();
    const f=Object.fromEntries(new FormData(e.currentTarget));
    if(!String(f.name).trim()||String(f.phone).replace(/\D/g,'').length<7){setSt('err');return}
    setSt('busy');try{const r=await fetch('/api/lead',{method:'POST',body:JSON.stringify(f)});setSt(r.status===501?'demo':r.ok?'ok':'err')}catch{setSt('err')}}
  return {st,submit};}
