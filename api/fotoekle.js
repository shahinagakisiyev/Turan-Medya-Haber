const {rest,U,H}=require('../lib/sb');
const KW={'Türk Dünyası':'central asia landscape silk road','Türkiye':'istanbul city skyline','Azerbaycan':'baku city skyline','Dünya':'world map globe','Ekonomi':'stock market finance','Teknoloji':'technology computer circuit','Spor':'football stadium','Kültür':'traditional culture heritage'};
async function photo(kw,used){
 used=used||new Set();kw=String(kw||'').slice(0,80);
 const pk=process.env.PEXELS_API_KEY,xk=process.env.PIXABAY_API_KEY;
 if(!kw||(!pk&&!xk))return null;
 try{
  let l=[];
  if(pk){
   const r=await fetch('https://api.pexels.com/v1/search?per_page=15&orientation=landscape&query='+encodeURIComponent(kw),{headers:{Authorization:pk}});
   if(r.ok)l=((await r.json()).photos||[]).filter(p=>p.src&&p.src.large2x).map(p=>({src:p.src.large2x,by:p.photographer||'Pexels',site:'Pexels'}));
  }else{
   const r=await fetch('https://pixabay.com/api/?key='+xk+'&image_type=photo&orientation=horizontal&safesearch=true&per_page=15&q='+encodeURIComponent(kw));
   if(r.ok)l=((await r.json()).hits||[]).filter(h=>h.largeImageURL).map(h=>({src:h.largeImageURL,by:h.user||'Pixabay',site:'Pixabay',id:h.id,store:1}));
  }
  const f=l.filter(c=>!used.has(c.src));if(!f.length)return null;
  const p=f[Math.floor(Math.random()*Math.min(f.length,8))];
  used.add(p.src);let url=p.src;
  if(p.store){ // Pixabay: kalıcı hotlink yasak, kendi depomuza indir
   const b=await fetch(p.src);if(!b.ok)return null;
   const n='px-'+Date.now()+'-'+p.id+'.jpg';
   const up=await fetch(U+'/storage/v1/object/media/'+n,{method:'POST',headers:{apikey:H.apikey,Authorization:H.Authorization,'Content-Type':'image/jpeg'},body:Buffer.from(await b.arrayBuffer())});
   if(!up.ok)return null;url=U+'/storage/v1/object/public/media/'+n;
  }
  return{url,by:p.by,site:p.site}
 }catch(e){return null}
}
module.exports=async(req,res)=>{
 const sec=process.env.CRON_SECRET;
 if(!sec||(req.headers.authorization!=='Bearer '+sec&&!(req.query&&req.query.key===sec)))return res.status(401).json({error:'Yetkisiz'});
 if(!process.env.PEXELS_API_KEY&&!process.env.PIXABAY_API_KEY)return res.status(500).json({error:'PEXELS_API_KEY veya PIXABAY_API_KEY tanımlı değil'});
 try{
  const rows=(await rest('docs?coll=eq.articles&select=path,data')).filter(r=>r.data&&!r.data.img&&r.data.auto);
  const used=new Set(),out=[];let n=0;
  for(const r of rows.slice(0,40)){
   const d=r.data,def=KW[d.cat]||'news',kw=String(d.kw||'').trim()||def;
   try{
    let p=await photo(kw,used);if(!p&&kw!==def)p=await photo(def,used);
    if(!p){out.push('Bulunamadı: '+d.title);continue}
    const src=String(d.source||'')+(/Görsel/.test(d.source||'')?'':' · Görsel (temsili): '+p.by+' / '+p.site);
    await rest('docs',{method:'POST',headers:{Prefer:'resolution=merge-duplicates'},body:JSON.stringify({path:r.path,coll:'articles',data:{...d,img:p.url,source:src}})});
    n++;out.push('OK: '+d.title)
   }catch(e){out.push('HATA: '+d.title+' · '+String(e.message).slice(0,80))}
  }
  res.json({ok:1,fotoEklenen:n,bakilan:rows.length,sonuc:out});
 }catch(e){res.status(500).json({error:String(e.message).slice(0,200)})}
};
