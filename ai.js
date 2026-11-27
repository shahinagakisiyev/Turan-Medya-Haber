const {isAdmin}=require('../lib/sb');
module.exports=async(req,res)=>{
 if(!isAdmin(req))return res.status(401).json({error:'Yetkisiz'});
 try{
  const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'x-api-key':process.env.ANTHROPIC_API_KEY,'anthropic-version':'2023-06-01','content-type':'application/json'},
   body:JSON.stringify({model:'claude-sonnet-5-5',max_tokens:2500,messages:[{role:'user',content:req.body.prompt}]})});
  const j=await r.json();if(!r.ok)throw new Error((j.error&&j.error.message)||r.status);
  const t=j.content.map(c=>c.text||'').join('').replace(/```json|```/g,'').trim();
  res.json(JSON.parse(t));
 }catch(e){res.status(500).json({error:String(e.message).slice(0,200)});}
};
