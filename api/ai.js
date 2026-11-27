const {isAdmin}=require('../lib/sb');
module.exports=async(req,res)=>{
 if(!isAdmin(req))return res.status(401).json({error:'Yetkisiz'});
 try{
  const key=process.env.GEMINI_API_KEY;
  if(!key)throw new Error('GEMINI_API_KEY ayarlanmamış');
  const model=process.env.GEMINI_MODEL||'gemini-2.5-flash-lite';
  const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent',{
   method:'POST',
   headers:{'x-goog-api-key':key,'content-type':'application/json'},
   body:JSON.stringify({
    contents:[{parts:[{text:req.body.prompt}]}],
    generationConfig:{responseMimeType:'application/json',maxOutputTokens:4000}
   })});
  const j=await r.json();
  if(!r.ok)throw new Error((j.error&&j.error.message)||r.status);
  const parts=(j.candidates&&j.candidates[0]&&j.candidates[0].content&&j.candidates[0].content.parts)||[];
  const t=parts.map(c=>c.text||'').join('').replace(/```json|```/g,'').trim();
  if(!t)throw new Error('Boş yanıt (limit dolmuş olabilir)');
  res.json(JSON.parse(t));
 }catch(e){res.status(500).json({error:String(e.message).slice(0,200)});}
};
