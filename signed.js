const {H,U,isAdmin}=require('../lib/sb');
module.exports=async(req,res)=>{
 if(!isAdmin(req))return res.status(401).json({error:'Yetkisiz'});
 try{
  const n='v'+Date.now()+'-'+String((req.body&&req.body.name)||'video').replace(/[^\w.-]/g,'');
  const r=await fetch(U+'/storage/v1/object/upload/sign/media/'+n,{method:'POST',headers:{apikey:H.apikey,Authorization:H.Authorization,'Content-Type':'application/json'},body:'{}'});
  const j=await r.json();if(!r.ok)throw new Error(j.message||j.error||r.status);
  const token=new URL(U+'/storage/v1'+j.url).searchParams.get('token');
  res.json({put:U+'/storage/v1/object/upload/sign/media/'+n+'?token='+encodeURIComponent(token),url:U+'/storage/v1/object/public/media/'+n});
 }catch(e){res.status(500).json({error:String(e.message).slice(0,200)});}
};
