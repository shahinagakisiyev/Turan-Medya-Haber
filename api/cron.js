const crypto=require('crypto');
const {rest}=require('../lib/sb');
const SRC=require('../lib/sources');
const tr={ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u',â:'a','ə':'e'};
const slug=t=>t.toLowerCase().replace(/[çğıöşüâə]/g,c=>tr[c]).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60);
const dec=s=>String(s||'').replace(/<!\[CDATA\[|\]\]>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&nbsp;/g,' ').replace(/&amp;/g,'&');
const strip=s=>dec(dec(s)).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const tg=(x,n)=>{const m=x.match(new RegExp('<'+n+'[^>]*>([\\s\\S]*?)</'+n+'>'));return m?m[1]:''};
function parse(xml){return xml.split('<item>').slice(1).map(i=>{const src=strip(tg(i,'source'));let title=strip(tg(i,'title'));if(src&&title.endsWith(' - '+src))title=title.slice(0,-(src.length+3));
 return{title,link:strip(tg(i,'link')),desc:strip(tg(i,'description')),src,date:Date.parse(tg(i,'pubDate'))||0}})}
let last=0;
const gap=async()=>{const w=12500-(Date.now()-last);if(w>0)await new Promise(r=>setTimeout(r,w));last=Date.now()};
async function photo(kw){
 const key=process.env.PEXELS_API_KEY;if(!key||!kw)return null;
 try{
  const r=await fetch('https://api.pexels.com/v1/search?per_page=8&orientation=landscape&query='+encodeURIComponent(String(kw).slice(0,80)),{headers:{Authorization:key}});
  if(!r.ok)return null;const j=await r.json(),l=(j.photos||[]).filter(p=>p.src&&p.src.large2x);
  if(!l.length)return null;const p=l[Math.floor(Math.random()*l.length)];
  return{url:p.src.large2x,by:p.photographer||'Pexels'}
 }catch(e){return null}
}
async function ask(it,cat){
 const prompt=`Sen Turan Medya'nın haber editörüsün. Aşağıda bir haber kaynağından yalnızca başlık ve kısa özet var. Bunlara dayanarak Türkçe, tarafsız, 2-3 paragraflık kısa bir haber yaz. KURALLAR: Başlık ve özette olmayan hiçbir bilgi, rakam, isim, alıntı veya sebep ekleme; tahmin yürütme. Bilgi haber yazmaya yetmiyorsa {"ok":false} döndür. Kaynak metni kopyalama, kendi cümlelerinle yaz. Yalnızca JSON döndür: {"ok":true,"title":"","summary":"1-2 cümle","body":"paragraflar \\n\\n ile ayrılmış","kw":"fotoğraf arama için 2-4 genel İngilizce kelime; kişi adı, marka ve yer adı kullanma, sahneyi anlat (ör. stock market charts, oil refinery, football stadium)"}\nKategori: ${cat}\nBaşlık: ${it.title}\nÖzet: ${it.desc}\nKaynak: ${it.src}`;
 const model=process.env.GEMINI_MODEL||'gemini-3.5-flash';
 const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent',{method:'POST',headers:{'x-goog-api-key':process.env.GEMINI_API_KEY,'content-type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{responseMimeType:'application/json',temperature:0.3,maxOutputTokens:3000}})});
 const j=await r.json();if(!r.ok)throw new Error((j.error&&j.error.message)||r.status);
 const txt=((j.candidates&&j.candidates[0]&&j.candidates[0].content&&j.candidates[0].content.parts)||[]).map(c=>c.text||'').join('').replace(/```json|```/g,'').trim();
 const a=JSON.parse(txt);
 return a&&a.ok&&a.title&&a.body?a:null}
const handler=async(req,res)=>{
 const sec=process.env.CRON_SECRET;
 if(!sec||(req.headers.authorization!=='Bearer '+sec&&!(req.query&&req.query.key===sec)))return res.status(401).json({error:'Yetkisiz'});
 if(!process.env.GEMINI_API_KEY)return res.status(500).json({error:'GEMINI_API_KEY tanımlı değil'});
 try{
  const part=Number((req.query&&req.query.p)||0);
  const seen=new Set((await rest('docs?coll=eq.auto&select=path')).map(r=>r.path.split('/')[1]));
  const out=[];
  const cats=Object.entries(SRC).filter((e,i)=>i%4===part);
  for(const [cat,url] of cats){
   try{
    const r=await fetch(url,{headers:{'User-Agent':'Mozilla/5.0 TuranMedyaBot'}});
    const items=parse(await r.text()),now=Date.now();let tries=0;
    for(const it of items.slice(0,20)){
     if(!it.title||tries>=2)break;
     const h=crypto.createHash('md5').update(it.link||it.title).digest('hex').slice(0,16);
     if(seen.has(h)||(it.date&&now-it.date>48*36e5))continue;
     seen.add(h);tries++;
     await rest('docs',{method:'POST',headers:{Prefer:'resolution=merge-duplicates'},body:JSON.stringify({path:'auto/'+h,coll:'auto',data:{t:now}})});
     await gap();
     const a=await ask(it,cat);if(!a)continue;
     const ph=await photo(a.kw);
     const id='a'+now.toString(36)+Math.floor(Math.random()*1e3).toString(36);
     await rest('docs',{method:'POST',headers:{Prefer:'resolution=merge-duplicates'},body:JSON.stringify({path:'articles/'+id,coll:'articles',data:{title:a.title,summary:a.summary||'',body:a.body,cat,source:(it.src||'Haber kaynakları')+' · Yapay zekâ destekli derleme'+(ph?' · Görsel (temsili): '+ph.by+' / Pexels':''),img:ph?ph.url:'',video:'',kw:String(a.kw||'').slice(0,80),headline:false,featured:false,status:'published',ai:true,auto:true,date:Date.now(),slug:slug(a.title)+'-'+id.slice(-4),imgs:[],vids:[]}})});
     out.push(cat+': '+a.title);break}
   }catch(e){out.push(cat+' HATA: '+String(e.message).slice(0,100))}
  }
  res.json({ok:1,bolum:part,sonuc:out});
 }catch(e){res.status(500).json({error:String(e.message).slice(0,200)})}
};
handler.parse=parse;
module.exports=handler;
