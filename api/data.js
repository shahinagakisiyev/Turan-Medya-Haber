const {rest,isAdmin}=require('../lib/sb');
const q=encodeURIComponent;
module.exports=async(req,res)=>{try{
 const adm=isAdmin(req);
 if(req.method==='GET'){
  if(req.query.auth)return adm?res.json({ok:1}):res.status(401).json({error:'Şifre yanlış'});
  const rows=await rest('docs?coll=eq.'+q(req.query.coll)+'&select=path,data');
  return res.json(rows.filter(r=>adm||r.data.status!=='draft').map(r=>({id:r.path.split('/')[1],data:r.data})));
 }
 const {coll,id,data,merge}=req.body||{};const path=coll+'/'+id;
 if(coll==='views'&&req.method==='POST'&&!adm){ // herkes okunma sayacını artırabilir
  const [r]=await rest('docs?path=eq.'+q(path)+'&select=data');
  await rest('docs',{method:'POST',headers:{Prefer:'resolution=merge-duplicates'},body:JSON.stringify({path,coll,data:{n:((r&&r.data.n)||0)+1}})});
  return res.json({ok:1});
 }
 if(!adm)return res.status(401).json({error:'Yetkisiz'});
 if(req.method==='DELETE'){await rest('docs?path=eq.'+q(path),{method:'DELETE'});return res.json({ok:1});}
 let d=data;
 if(merge){const [r]=await rest('docs?path=eq.'+q(path)+'&select=data');d={...(r?r.data:{}),...data};}
 await rest('docs',{method:'POST',headers:{Prefer:'resolution=merge-duplicates'},body:JSON.stringify({path,coll,data:d})});
 res.json({ok:1});
}catch(e){res.status(500).json({error:String(e.message).slice(0,200)});}};
