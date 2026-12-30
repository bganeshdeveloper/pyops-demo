export async function POST(req:Request){
 const fail=(error:string,status:number)=>Response.json({error},{status});
 const origin=req.headers.get("origin");
 try{if(origin&&new URL(origin).host!==req.headers.get("host"))return fail("Forbidden",403)}catch{return fail("Forbidden",403)}
 if(!req.headers.get("content-type")?.includes("application/json"))return fail("Unsupported request",415);
 if(Number(req.headers.get("content-length")||"0")>4000)return fail("Request too large",413);
 const body=await req.text();if(body.length>4000)return fail("Request too large",413);
 if(!process.env.API_URL||!process.env.INTERNAL_KEY)return fail("Newsletter subscriptions are not configured yet.",503);
 try{
  const r=await fetch(`${process.env.API_URL}/v1/newsletter`,{method:"POST",headers:{"Content-Type":"application/json","X-Internal-Key":process.env.INTERNAL_KEY,"X-Client-IP":req.headers.get("x-real-ip")||"unknown"},body});
  return new Response(await r.text(),{status:r.status,headers:{"Content-Type":"application/json"}});
 }catch{return fail("We couldn't save your subscription. Please try again later.",502)}
}
