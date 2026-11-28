export async function POST(req:Request){
  const url=process.env.LEAD_WEBHOOK_URL;
  if(!url) return Response.json({demo:true},{status:501});
  const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(await req.json())});
  return Response.json({ok:r.ok},{status:r.ok?200:502});
}
