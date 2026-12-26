import {useState,type FormEvent} from "react";
import {AnimatePresence,motion} from "framer-motion";
import {Button} from "./components/ui/button";
import {groups,fields,validate,type Field} from "./lib/fields";
import {predict,ApiError} from "./lib/api";

type Values=Record<string,string>;
type Status={k:"idle"}|{k:"loading"}|{k:"done";score:number}|{k:"error";msg:string};
const input="min-h-11 w-full rounded-lg border bg-white px-3 aria-[invalid=true]:border-low";
const day=[["sleep_hours_per_night","Sleep","bg-ink"],["study_hours","Study","bg-cobalt"],["avg_daily_usage_hours","Screen","bg-low"],["physical_activity_hours","Activity","bg-good"]];

function Control({f,value,error,set}:{f:Field;value:string;error?:string;set:(v:string)=>void}){
 const a={id:f.name,name:f.name,"aria-invalid":!!error,"aria-describedby":error?`${f.name}-e`:undefined};
 const err=error&&<p id={`${f.name}-e`} className="mt-1 text-sm text-low">{error}</p>;
 if(f.name==="stress_level")return <fieldset className="col-span-full" aria-describedby={a["aria-describedby"]}>
  <legend className="mb-1.5 text-sm font-medium">{f.label}</legend>
  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{f.options!.map((o,i)=><label key={o} className="cursor-pointer">
   <input type="radio" id={i?undefined:f.name} name={f.name} checked={value===o} onChange={()=>set(o)} className="peer sr-only"/>
   <span className="flex min-h-11 items-center justify-center rounded-lg border border-line bg-white transition peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-cobalt">{o}</span></label>)}</div>{err}</fieldset>;
 return <div><label htmlFor={f.name} className="mb-1.5 block text-sm font-medium">{f.label}</label>
  {f.options?<select {...a} className={`${input} border-line`} value={value} onChange={e=>set(e.target.value)}><option value="">Choose one</option>{f.options.map(o=><option key={o}>{o}</option>)}</select>
  :<input {...a} className={`${input} border-line`} value={value} type={f.text?"text":"number"} min={f.min} max={f.max} step={f.int?1:"any"} autoComplete={f.text?"country-name":"off"} onChange={e=>set(e.target.value)}/>}
  {err}</div>;
}

export default function App(){
 const [v,setV]=useState<Values>({});
 const [errors,setErrors]=useState<Values>({});
 const [status,setStatus]=useState<Status>({k:"idle"});
 const [menu,setMenu]=useState(false);
 const answered=fields.filter(f=>!validate(f,v[f.name])).length;
 const busy=status.k==="loading";
 const set=(n:string,x:string)=>{setV(s=>({...s,[n]:x}));setErrors(s=>({...s,[n]:""}));if(status.k!=="loading")setStatus({k:"idle"})};
 async function submit(e:FormEvent){
  e.preventDefault();
  const found=Object.fromEntries(fields.map(f=>[f.name,validate(f,v[f.name])]).filter(x=>x[1]));
  setErrors(found);
  const first=Object.keys(found)[0];
  if(first){document.getElementById(first)?.focus();return}
  setStatus({k:"loading"});
  try{setStatus({k:"done",score:await predict(Object.fromEntries(fields.map(f=>[f.name,f.min===undefined?v[f.name].trim():Number(v[f.name])])))})}
  catch(x){const err=x as ApiError;setErrors(err.fields??{});setStatus({k:"error",msg:err.message})}
 }
 const links=[["#check","Check in"],["#about","About the score"]];
 const score=status.k==="done"?Math.max(0,Math.min(10,status.score)):0;
 const [band,tone,text]=score<4?["Strained","bg-low","Your answers point to strain right now. Consider talking with someone you trust or a counsellor."]:score<7?["Balanced","bg-mid","Fairly steady, with room to rest and reset."]:["Strong","bg-good","Your habits point to a well-supported baseline."];
 return <>
 <header className="border-b border-line bg-white">
  <nav aria-label="Main" className="flex w-full flex-wrap items-center justify-between px-5 py-3 lg:px-[3vw]">
   <a href="#top" className="font-display text-xl">Mental Health Signal</a>
   <button className="min-h-11 px-2 sm:hidden" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?"Close":"Menu"}</button>
   <div className={`${menu?"flex":"hidden"} w-full flex-col sm:flex sm:w-auto sm:flex-row sm:gap-8`}>{links.map(([h,l])=><a key={h} href={h} onClick={()=>setMenu(false)} className="py-2 hover:text-cobalt">{l}</a>)}</div>
  </nav>
 </header>
 <main id="top" className="w-full">
  <section className="grid items-center gap-10 border-b border-line bg-white px-5 py-12 lg:grid-cols-2 lg:gap-[6vw] lg:px-[3vw] lg:py-16">
   <div><h1 className="font-display text-5xl leading-none tracking-tight sm:text-7xl">What is your day telling you?</h1>
    <p className="mt-6 max-w-xl text-lg text-muted">Answer {fields.length} questions about your habits and stress. A model estimates a wellbeing score from 0 to 10. It isn’t a diagnosis.</p></div>
   <figure className="rounded-xl border border-line bg-paper p-6 lg:p-8"><figcaption className="mb-4 font-semibold">Your day, on a 24-hour ruler</figcaption>
    {day.map(([k,l,c])=>{const h=Math.max(0,Math.min(24,Number(v[k])||0));return <div key={k} className="mb-3 grid grid-cols-[5rem_1fr_3rem] items-center gap-3 text-sm">
     <span>{l}</span><span className="h-3 overflow-hidden bg-line"><motion.span className={`block h-full origin-left ${c}`} initial={false} animate={{scaleX:h/24}}/></span><span className="text-right tabular-nums">{h} h</span></div>})}
    <p className="text-sm text-muted">Fills in as you answer. Activities can overlap.</p></figure>
  </section>
  <div id="check" className="grid scroll-mt-4 items-start gap-6 px-5 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,26%)] lg:px-[3vw]">
   <form noValidate onSubmit={submit}><fieldset disabled={busy}>
    {groups.map(g=><section key={g.title} className="mb-6 rounded-xl border border-line bg-white p-6 lg:p-8"><h2 className="mb-5 font-display text-2xl">{g.title}</h2>
     <div className="grid gap-5 grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))]">{g.fields.map(f=><Control key={f.name} f={f} value={v[f.name]??""} error={errors[f.name]} set={x=>set(f.name,x)}/>)}</div></section>)}
    <Button type="submit" className="w-full sm:w-auto">{busy?"Getting your score…":"Get my score"}</Button>
   </fieldset></form>
   <aside aria-live="polite" className="rounded-xl bg-ink p-7 text-white lg:sticky lg:top-6 lg:min-h-[28rem] lg:p-10">
    <AnimatePresence mode="wait"><motion.div key={status.k} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
     {status.k==="idle"&&<><h2 className="font-display text-2xl">{answered} of {fields.length} answered</h2><p className="mt-2 text-white/75">Your score will appear here.</p><progress className="mt-5 h-2 w-full" value={answered} max={fields.length} aria-label="Questions answered"/></>}
     {busy&&<><h2 className="font-display text-2xl">Getting your score</h2><p className="mt-2 text-white/75">The first request can take a while if the server is waking up.</p></>}
     {status.k==="error"&&<><h2 className="font-display text-2xl">No score yet</h2><p className="mt-2">{status.msg}</p></>}
     {status.k==="done"&&<><p className="font-display text-8xl tabular-nums">{score.toFixed(1)}</p><p>out of 10</p>
      <div className="my-5 flex gap-1" aria-hidden>{Array.from({length:10},(_,i)=><motion.span key={i} className={`h-8 flex-1 ${i<Math.round(score)?tone:"bg-white/15"}`} initial={{scaleY:0}} animate={{scaleY:1}} transition={{delay:i*.05}}/>)}</div>
      <h2 className="font-display text-2xl">{band}</h2><p className="mt-2 text-white/80">{text}</p>
      <Button variant="outline" className="mt-6 w-full text-ink" onClick={()=>{setV({});setStatus({k:"idle"})}}>Start again</Button></>}
    </motion.div></AnimatePresence>
   </aside>
  </div>
  <section id="about" className="grid gap-6 border-t border-line bg-white px-5 py-14 md:grid-cols-[1fr_2fr] lg:px-[3vw]">
   <h2 className="font-display text-3xl">About the score</h2>
   <div className="divide-y divide-line">{[["What do the bands mean?","Below 4 is shown as strained, 4 to below 7 as balanced, and 7 or more as strong."],["Where do my answers go?","They are sent to the scoring service to calculate your result. This page doesn’t save them in your browser."],["Is this medical advice?","No. It is for information only. If you’re struggling, please talk to someone you trust or a mental health professional."]].map(([q,a])=><details key={q} className="py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 max-w-3xl text-muted">{a}</p></details>)}</div>
  </section>
 </main>
 <footer className="border-t border-line bg-white px-5 py-8 text-center text-sm text-muted">For information only. This is not a clinical assessment.</footer>
 </>;
}
