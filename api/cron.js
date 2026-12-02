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
async function ask(it,cat){
 const prompt=`Sen Turan Medya'nın haber editörüsün. Aşağıda bir haber kaynağından yalnızca başlık ve kısa özet var. Bunlara dayanarak Türkçe, tarafsız, 2-3 paragraflık kısa bir haber yaz. KURALLAR: Başlık ve özette olmayan hiçbir bilgi, rakam, isim, alıntı veya sebep ekleme; tahmin yürütme. Bilgi haber yazmaya yetmiyorsa {"ok":false} döndür. Kaynak metni kopyalama, kendi cümlelerinle yaz. Yalnızca JSON döndür: {"ok":true,"title":"","summary":"1-2 cümle","body":"paragraflar \\n\\n ile ayrılmış"}\nKategori: ${cat}\nBaşlık: ${it.title}\nÖzet: ${it.desc}\nKaynak: ${it.src}`;
 const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'x-api-key':process.env.ANTHROPIC_API_KEY,'anthropic-version':'2023-06-01','content-type':'application/json'},body:JSON.stringify({model:'claude-haiku-5-5',max_tokens:1200,messages:[{role:'user',content:prompt}]})});
 const j=await r.json();if(!r.ok)throw new Error((j.error&&j.error.message)||r.status);
 const a=JSON.parse(j.content.map(c=>c.text||'').join('').replace(/```json|```/g,'').trim());
 return a&&a.ok&&a.title&&a.body?a:null}
const handler=async(req,res)=>{
 const sec=process.env.CRON_SECRET;
 if(!sec||req.headers.authorization!=='Bearer '+sec)return res.status(401).json({error:'Yetkisiz'});
 if(!process.env.ANTHROPIC_API_KEY)return res.status(500).json({error:'ANTHROPIC_API_KEY tanımlı değil'});
 try{
  const seen=new Set((await rest('docs?coll=eq.auto&select=path')).map(r=>r.path.split('/')[1]));
  const out=[];
  await Promise.all(Object.entries(SRC).map(async([cat,url],ci)=>{
   try{
    const r=await fetch(url,{headers:{'User-Agent':'Mozilla/5.0 TuranMedyaBot'}});
    const items=parse(await r.text()),now=Date.now();let tries=0;
    for(const it of items.slice(0,20)){
     if(!it.title||tries>=4)break;
     const h=crypto.createHash('md5').update(it.link||it.title).digest('hex').slice(0,16);
     if(seen.has(h)||(it.date&&now-it.date>48*36e5))continue;
     seen.add(h);tries++;
     await rest('docs',{method:'POST',headers:{Prefer:'resolution=merge-duplicates'},body:JSON.stringify({path:'auto/'+h,coll:'auto',data:{t:now}})});
     const a=await ask(it,cat);if(!a)continue;
     const id='a'+now.toString(36)+ci;
     await rest('docs',{method:'POST',headers:{Prefer:'resolution=merge-duplicates'},body:JSON.stringify({path:'articles/'+id,coll:'articles',data:{title:a.title,summary:a.summary||'',body:a.body,cat,source:(it.src||'Haber kaynakları')+' · Yapay zekâ destekli derleme',img:'',video:'',kw:'',headline:false,featured:false,status:'published',ai:true,auto:true,date:now,slug:slug(a.title)+'-'+id.slice(-4),imgs:[],vids:[]}})});
     out.push(cat+': '+a.title);break}
   }catch(e){out.push(cat+' HATA: '+String(e.message).slice(0,80))}
  }));
  res.json({ok:1,sonuc:out});
 }catch(e){res.status(500).json({error:String(e.message).slice(0,200)})}
};
handler.parse=parse;
module.exports=handler;
