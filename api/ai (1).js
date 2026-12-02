const {isAdmin}=require('../lib/sb');
module.exports=async(req,res)=>{
 if(!isAdmin(req))return res.status(401).json({error:'Yetkisiz'});
 if(!process.env.GEMINI_API_KEY)return res.status(500).json({error:'GEMINI_API_KEY tanımlı değil'});
 try{
  const model=process.env.GEMINI_MODEL||'gemini-3.5-flash';
  const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent',{method:'POST',headers:{'x-goog-api-key':process.env.GEMINI_API_KEY,'content-type':'application/json'},
   body:JSON.stringify({contents:[{parts:[{text:req.body.prompt}]}],generationConfig:{responseMimeType:'application/json',temperature:0.4,maxOutputTokens:4000}})});
  const j=await r.json();if(!r.ok)throw new Error((j.error&&j.error.message)||r.status);
  const t=((j.candidates&&j.candidates[0]&&j.candidates[0].content&&j.candidates[0].content.parts)||[]).map(c=>c.text||'').join('').replace(/```json|```/g,'').trim();
  res.json(JSON.parse(t));
 }catch(e){res.status(500).json({error:String(e.message).slice(0,200)});}
};
