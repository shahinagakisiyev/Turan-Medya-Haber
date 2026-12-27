/* Turan Medya – Üyelik tasarımı (cam / neon mavi) – sadece görünümü değiştirir */
(function(){
if(window.__tm)return;window.__tm=1;
var css=`
:root:root:root{--bg:#071436;--card:rgba(255,255,255,.07);--tx:#fff;--mut:#9fb2d8;--ac:#2f7bff;--lt:#4aa3ff;--nv:#071436;--bd:rgba(255,255,255,.13);--red:#ff5a6a;color-scheme:dark}
body{background:radial-gradient(1100px 700px at 85% -10%,#18378a,transparent 60%),radial-gradient(900px 600px at -10% 110%,#0d2a66,transparent 55%),#071436;background-attachment:fixed;color:#fff;min-height:100vh;overflow-x:hidden}
body::before{content:"";position:fixed;inset:0;height:auto;pointer-events:none;z-index:0;background:none;background-image:linear-gradient(rgba(74,163,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(74,163,255,.05) 1px,transparent 1px);background-size:46px 46px}
.tm-orb{position:fixed;border-radius:50%;filter:blur(80px);opacity:.33;pointer-events:none;z-index:0;animation:tmfl 14s ease-in-out infinite}
.tm-o1{width:380px;height:380px;background:#2f7bff;top:-110px;right:-90px}
.tm-o2{width:300px;height:300px;background:#4aa3ff;bottom:-90px;left:-70px;animation-delay:-6s}
@keyframes tmfl{50%{transform:translate(30px,40px) scale(1.12)}}
@keyframes tmup{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
.wx,.top,.tick,main,footer{position:relative;z-index:1}
.wx{background:rgba(7,20,54,.72);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid rgba(74,163,255,.2);color:#cfe0ff}
.top{background:linear-gradient(100deg,rgba(7,20,54,.94) 40%,rgba(11,31,75,.62)),var(--ban) center/cover,#071436;border-bottom:1px solid rgba(74,163,255,.25);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.brand img{box-shadow:0 0 0 2px rgba(74,163,255,.45),0 6px 20px rgba(47,123,255,.4)!important}
.brand b{text-shadow:0 0 22px rgba(74,163,255,.35)}
nav{background:rgba(7,20,54,.72);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-top:1px solid rgba(74,163,255,.2);border-bottom:1px solid rgba(74,163,255,.2);z-index:30}
nav .w{padding-right:128px}
nav a{border-bottom:0;border-radius:12px;margin:6px 2px;padding:8px 14px;color:#cfe0ff;transition:.25s}
nav a:hover,nav a.on{background:linear-gradient(135deg,rgba(47,123,255,.38),rgba(74,163,255,.14));box-shadow:inset 0 0 0 1px rgba(74,163,255,.45);color:#fff}
.tm-join{position:absolute;right:max(10px,env(safe-area-inset-right,0px));top:50%;transform:translateY(-50%);display:inline-flex;align-items:center;gap:7px;padding:9px 16px;border-radius:14px;font-weight:800;font-size:14px;color:#fff!important;text-decoration:none;white-space:nowrap;overflow:hidden;
background:linear-gradient(135deg,rgba(47,123,255,.95),rgba(74,163,255,.78));border:1px solid rgba(255,255,255,.35);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);
box-shadow:0 8px 24px rgba(47,123,255,.55),inset 0 1px 0 rgba(255,255,255,.45);transition:transform .2s,box-shadow .2s;animation:tmglow 3s ease-in-out infinite}
.tm-join:hover{transform:translateY(-52%) scale(1.04);box-shadow:0 14px 32px rgba(47,123,255,.7),inset 0 1px 0 rgba(255,255,255,.5)}
.tm-join:active{transform:translateY(-50%) scale(.96)}
.tm-join::after{content:'';position:absolute;top:0;left:-120%;width:55%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.5),transparent);animation:tmshine 3.2s ease-in-out infinite}
@keyframes tmshine{0%{left:-120%}55%,100%{left:140%}}
@keyframes tmglow{50%{box-shadow:0 8px 30px rgba(74,163,255,.85),inset 0 1px 0 rgba(255,255,255,.45)}}
.tick{background:rgba(255,255,255,.05);border-bottom:1px solid rgba(255,255,255,.1);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:none}
.tick b{background:linear-gradient(135deg,#e5384e,#ff6b7a);border-radius:8px;box-shadow:0 4px 14px rgba(229,56,78,.45)}
h2.sec{border-bottom:1px solid rgba(255,255,255,.12);color:#fff}
h2.sec::after{height:3px;box-shadow:0 0 12px rgba(74,163,255,.7)}
h2.sec a{color:#4aa3ff}
.card,.row,.pop,.panel,.art,.ec{background:linear-gradient(160deg,rgba(255,255,255,.11),rgba(255,255,255,.04));border:1px solid rgba(255,255,255,.13);box-shadow:0 22px 60px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.14);color:#fff}
.card{border-radius:20px;transition:transform .3s,box-shadow .3s,border-color .3s;animation:tmup .6s cubic-bezier(.2,.8,.2,1) both}
.row{border-radius:16px;transition:transform .3s,box-shadow .3s,border-color .3s}
.card:hover,.row:hover{transform:translateY(-4px);border-color:rgba(74,163,255,.6);box-shadow:0 18px 44px rgba(47,123,255,.35),inset 0 1px 0 rgba(255,255,255,.2)}
.card h3,.row h3,.pop a{color:#fff}
.tag{color:#4aa3ff}
.dt{color:#9fb2d8}
.main{border-radius:22px;border:1px solid rgba(255,255,255,.14);box-shadow:0 22px 60px rgba(0,0,0,.4)}
.main img{opacity:.92;transition:transform .7s}
.main:hover img{transform:scale(1.04)}
.main div{background:linear-gradient(transparent,rgba(7,20,54,.96))}
.pop{border-radius:20px}
.pop a{border-bottom:1px solid rgba(255,255,255,.1)}
.pop a::before{color:#4aa3ff}
.art,.panel{border-radius:22px;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.art{padding:24px;animation:tmup .6s cubic-bezier(.2,.8,.2,1) both}
.art p{color:#dbe6ff}.art .sum{color:#9fb2d8}
.art img.big,.sls,.sl{border-radius:16px}
.sb{background:rgba(7,20,54,.7);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.25);box-shadow:0 6px 18px rgba(0,0,0,.4)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:linear-gradient(135deg,#2f7bff,#4aa3ff);color:#fff;border:0;border-radius:14px;padding:11px 18px;font-weight:700;position:relative;overflow:hidden;box-shadow:0 10px 26px rgba(47,123,255,.45),inset 0 1px 0 rgba(255,255,255,.3);transition:transform .2s,box-shadow .2s}
.btn:hover{transform:translateY(-3px);box-shadow:0 16px 34px rgba(47,123,255,.6),inset 0 1px 0 rgba(255,255,255,.3)}
.btn:active{transform:scale(.97)}
.btn:disabled{opacity:.6;pointer-events:none}
.btn::after{content:'';position:absolute;top:0;left:-120%;width:55%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.38),transparent);transition:left .6s}
.btn:hover::after{left:140%}
.btn.o{background:rgba(255,255,255,.08);color:#fff;border:0;box-shadow:inset 0 0 0 1px rgba(255,255,255,.2)}
.btn.o:hover{box-shadow:inset 0 0 0 1px rgba(74,163,255,.7),0 10px 26px rgba(47,123,255,.3)}
.btn.d{background:linear-gradient(135deg,#e5384e,#ff6b7a);box-shadow:0 8px 22px rgba(229,56,78,.4)}
input,select,textarea{background:rgba(4,12,34,.55);border:1px solid rgba(255,255,255,.15);border-radius:12px;color:#fff;padding:13px 14px;transition:.25s}
input:focus,select:focus,textarea:focus{outline:0;border-color:#4aa3ff;box-shadow:0 0 0 4px rgba(74,163,255,.2)}
select option{color:#000}
input::placeholder,textarea::placeholder{color:#7f93bd}
label{color:#9fb2d8;letter-spacing:.3px}
.li{border-bottom:1px solid rgba(255,255,255,.1)}
.st div{background:rgba(255,255,255,.07);border-radius:16px}.st b{color:#4aa3ff}
.bar{background:linear-gradient(90deg,#2f7bff,#4aa3ff);box-shadow:0 0 12px rgba(74,163,255,.6)}
.fnd img.p{border:3px solid rgba(74,163,255,.6);box-shadow:0 14px 36px rgba(47,123,255,.45)}
.ec{border-radius:18px}.ec span{color:#9fb2d8}.ec b{color:#4aa3ff}.ec small,.ecf{color:#9fb2d8}
.ban{border-radius:22px;border:1px solid rgba(255,255,255,.14);box-shadow:0 22px 60px rgba(0,0,0,.4)}
.empty{color:#9fb2d8}
footer{background:rgba(7,20,54,.72);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-top:1px solid rgba(74,163,255,.25);color:#cfe0ff}
footer a{transition:.2s}footer a:hover{color:#4aa3ff}
/* yönetim girişi */
.tm-login{max-width:520px;margin:36px auto;padding:28px 26px;text-align:center;border-radius:22px;background:linear-gradient(160deg,rgba(255,255,255,.11),rgba(255,255,255,.04));border:1px solid rgba(255,255,255,.13);box-shadow:0 22px 60px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.14);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);animation:tmup .6s cubic-bezier(.2,.8,.2,1) both}
.tm-bigic{width:76px;height:76px;margin:0 auto 12px;border-radius:24px;display:flex;align-items:center;justify-content:center;color:#fff;background:linear-gradient(135deg,rgba(47,123,255,.5),rgba(74,163,255,.15));box-shadow:0 14px 34px rgba(47,123,255,.35),inset 0 1px 0 rgba(255,255,255,.25)}
.tm-grad{font-size:26px;margin:0 0 4px;font-weight:800;background:linear-gradient(90deg,#fff,#4aa3ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.tm-mut{color:#9fb2d8;margin:0 0 6px}
.tm-login form{text-align:left}
.tm-login .btn{width:100%;margin-top:18px}
.tm-login a{color:#4aa3ff}
#tm-toasts{position:fixed;top:calc(env(safe-area-inset-top,0px) + 14px);left:14px;right:14px;margin-left:auto;max-width:380px;z-index:99;display:grid;gap:8px}
.tm-ts{padding:13px 16px;border-radius:14px;backdrop-filter:blur(14px);background:rgba(11,31,75,.94);border:1px solid rgba(255,90,106,.6);box-shadow:0 12px 34px rgba(0,0,0,.4);animation:tmup .35s both;display:flex;gap:10px;align-items:center;font-size:14px;color:#fff}
.tm-ts::before{content:'';width:9px;height:9px;border-radius:50%;background:#ff5a6a;flex:none}
@media(max-width:520px){nav .w{padding-right:118px}.tm-join{padding:8px 13px;font-size:13px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;
var st=document.createElement('style');st.id='tm-theme';st.textContent=css;document.head.appendChild(st);

function el(c){var d=document.createElement('div');d.className='tm-orb '+c;document.body.insertBefore(d,document.body.firstChild)}
el('tm-o1');el('tm-o2');

var navEl=document.querySelector('nav');
if(navEl&&!navEl.querySelector('.tm-join')){
 var a=document.createElement('a');a.className='tm-join';a.href='https://turan-medya-uyelik.vercel.app';
 a.innerHTML="<svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='8' r='4'/><path d='M4 21c0-4 4-7 8-7s8 3 8 7'/></svg>Üye ol";
 navEl.appendChild(a);
}

function toast(m){var b=document.getElementById('tm-toasts');if(!b){b=document.createElement('div');b.id='tm-toasts';document.body.appendChild(b)}var d=document.createElement('div');d.className='tm-ts';d.textContent=String(m);b.appendChild(d);setTimeout(function(){d.remove()},5200)}
window.alert=toast;

var app=document.getElementById('app');
var LOCK="<svg width='34' height='34' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'><rect x='4' y='11' width='16' height='10' rx='2'/><path d='M8 11V7a4 4 0 018 0v4'/></svg>";
function paint(){
 if(!app||app.querySelector('.tm-login'))return;
 if(location.hash!=='#admin')return;
 if((app.textContent||'').indexOf('Yönetici girişi gerekli')<0)return;
 app.innerHTML="<div class='tm-login'><div class='tm-bigic'>"+LOCK+"</div><h2 class='tm-grad'>Yönetim girişi</h2><p class='tm-mut'>Devam etmek için yönetici şifresini gir</p><form id='tm-f' autocomplete='off'><label>Şifre</label><input id='tm-pw' type='password' autocomplete='current-password' required><button class='btn' type='submit'>Yönetim paneline gir</button></form><p class='tm-mut' style='margin-top:14px'><a href='#'>← Ana sayfa</a></p></div>";
 var f=document.getElementById('tm-f');
 f.onsubmit=function(e){e.preventDefault();var p=document.getElementById('tm-pw').value;if(!p||typeof window.login!=='function')return;var old=window.prompt;window.prompt=function(){return p};try{window.login()}finally{window.prompt=old}};
 setTimeout(function(){var i=document.getElementById('tm-pw');if(i)i.focus()},50);
}
if(app){new MutationObserver(paint).observe(app,{childList:true});paint()}
window.addEventListener('hashchange',function(){setTimeout(paint,0)});

/* AI yoğunluk hatasında otomatik yeniden deneme */
var _f=window.fetch;
window.fetch=function(u,o){
 var url=typeof u==='string'?u:(u&&u.url)||'';
 if(url.indexOf('/api/ai')<0)return _f.apply(this,arguments);
 var a=arguments,self=this,n=0;
 function go(){return _f.apply(self,a).then(function(r){
  if(r.ok||n>=2)return r;
  return r.clone().text().then(function(t){
   var busy=r.status===503||r.status===429||r.status===500||/high demand|overload|unavailable|try again|quota|rate/i.test(t);
   if(!busy)return r;
   n++;return new Promise(function(res){setTimeout(res,2500*n)}).then(go)})})}
 return go()};
})();
