const API="https://student-mental-health-score-prediction-ce9b.onrender.com";
export class ApiError extends Error{constructor(message:string,public fields:Record<string,string>={}){super(message)}}
export async function predict(body:object):Promise<number>{
 let res:Response;
 try{res=await fetch(`${API}/predict`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body),signal:AbortSignal.timeout(90000)})}
 catch{throw new ApiError("We couldn’t reach the scoring service. Check your connection and try again in a minute.")}
 const data=await res.json().catch(()=>null);
 if(res.status===422&&Array.isArray(data?.detail))throw new ApiError("Some answers weren’t accepted. Check the marked fields.",Object.fromEntries(data.detail.map((e:{loc:string[];msg:string})=>[e.loc.at(-1),e.msg])));
 if(!res.ok||typeof data?.predicted_mental_health_score!=="number")throw new ApiError("The scoring service couldn’t return a score. Try again shortly.");
 return data.predicted_mental_health_score;
}
