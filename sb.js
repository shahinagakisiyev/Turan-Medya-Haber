const U=process.env.SUPABASE_URL,K=process.env.SUPABASE_SERVICE_KEY;
const H={apikey:K,Authorization:'Bearer '+K,'Content-Type':'application/json'};
exports.U=U;exports.H=H;
exports.rest=(p,o={})=>fetch(U+'/rest/v1/'+p,{...o,headers:{...H,...o.headers}}).then(async r=>{const t=await r.text();if(!r.ok)throw new Error(t);return t?JSON.parse(t):null});
exports.isAdmin=req=>!!process.env.ADMIN_PASSWORD&&req.headers['x-admin']===process.env.ADMIN_PASSWORD;
