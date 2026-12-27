const {isAdmin}=require('../lib/sb');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
module.exports=async(req,res)=>{
 if(!isAdmin(req))return res.status(401).json({error:'Yetkisiz'});
 if(!process.env.GEMINI_API_KEY)return res.status(500).json({error:'GEMINI_API_KEY tanımlı değil'});
 const prompt=req.body&&req.body.prompt;
 if(!prompt)return res.status(400).json({error:'Boş istek'});
 // Sırayla denenecek modeller: biri yoğunsa otomatik olarak sonrakine geçilir
 const models=[...new Set([process.env.GEMINI_MODEL,'gemini-3.5-flash','gemini-3.6-flash','gemini-3.5-flash-lite','gemini-3.1-flash-lite','gemini-3.7-flash','gemini-3.8-flash'].filter(Boolean))];
 const t0=Date.now();let last='';
 for(let round=0;round<2;round++){
  for(const model of models){
   if(Date.now()-t0>8500)break; // sunucu süre sınırına takılmamak için
   try{
    const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent',{method:'POST',headers:{'x-goog-api-key':process.env.GEMINI_API_KEY,'content-type':'application/json'},
     body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{responseMimeType:'application/json',temperature:0.4,maxOutputTokens:4000}})});
    const j=await r.json().catch(()=>({}));
    if(!r.ok){
     const m=(j.error&&j.error.message)||String(r.status);last=model+': '+m;
     if(r.status===401||r.status===403)return res.status(500).json({error:('API anahtarı sorunu: '+m).slice(0,200)});
     continue; // yoğunluk, model yok vb. -> sıradaki model
    }
    const t=((j.candidates&&j.candidates[0]&&j.candidates[0].content&&j.candidates[0].content.parts)||[]).map(c=>c.text||'').join('').replace(/```json|```/g,'').trim();
    try{return res.json(JSON.parse(t));}catch(e){last=model+': geçersiz yanıt';continue;}
   }catch(e){last=model+': '+e.message;}
  }
  if(Date.now()-t0>5000)break;
  await wait(1200);
 }
 res.status(503).json({error:('AI şu an çok yoğun, birkaç dakika sonra tekrar dene. ('+last+')').slice(0,200)});
};
