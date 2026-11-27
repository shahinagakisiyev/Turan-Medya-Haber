const {H,U,isAdmin}=require('../lib/sb');
module.exports=async(req,res)=>{
 if(!isAdmin(req))return res.status(401).json({error:'Yetkisiz'});
 try{
  const {name,type,b64}=req.body;const n=Date.now()+'-'+String(name).replace(/[^\w.-]/g,'');
  const r=await fetch(U+'/storage/v1/object/media/'+n,{method:'POST',headers:{apikey:H.apikey,Authorization:H.Authorization,'Content-Type':type},body:Buffer.from(b64,'base64')});
  if(!r.ok)throw new Error(await r.text());
  res.json({url:U+'/storage/v1/object/public/media/'+n});
 }catch(e){res.status(500).json({error:String(e.message).slice(0,200)});}
};
