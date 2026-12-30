// МирСтади Бизнес. Static shell installed atomically. No prefetch of practice answers.
const ROOT=self.registration.scope
const CACHE="mirstudy-biz-biz-combined-r1-7329d4b27b72"
const PREVIOUS="mirstudy-biz-biz-calc-0f01ef0ec0de"
const COURSE="mirstudy-biz-pages-vp-sha256-v1"
const FILES={"assets/index-fe969a006985d53c.js":"fe969a006985d53c1fdca61541d4cb334c132a42880a5ebbcd2f3080caba0da1","assets/index-7d7d06a27416558f.js":"7d7d06a27416558f7c1138af93dd82c3fc1c455d8baae7f6833743e73a94dadf","assets/index-fc2a2b203c479c7f.js":"fc2a2b203c479c7f33fa2b3b4622742f363657dc1bd75ef31b7cb136cb14ba1c","assets/index-25ca057959295041.js":"25ca057959295041358f977dcc37f230c2be592eae001f869ec06a53792c7dfc","assets/index-3b1978a3e8fb9680.js":"3b1978a3e8fb968095aceafba0b5ed0a1c2b96e332998f011eebcf6dc3fa3406","assets/index-59c28bf413310405.js":"59c28bf4133104058a3788f132b82ab27d0df2b609243c1385a3b5a160e1218e","assets/index-e0374a20f08b1b73.js":"e0374a20f08b1b73a762f70b5c5fd1bb54d3394a0f68440fe5ae9c3cfb50e7ac","assets/index-e3b0f311.css":"e3b0f3111831ef51419b4dad27863377a2d9695e9c1aa3633e698a575ef5aa50","assets/index-ed08b2f9.js":"ed08b2f913e70ceff4f9f8660abb9d02e7e8770bf728f993edc59d3117ea86b5","assets/packets-d034a014b6949afd.js":"d034a014b6949afdbb7e2cf478116f85eec7f6d34d622b3934629bf12aa5b72f","assets/pilot-2fa48f14bc5dd157.css":"2fa48f14bc5dd157eed8f42afef885e4bada55590e28b862b6d80e6b4d7c097d","assets/pilot-f6200170d695b73e.css":"f6200170d695b73eac2695eac4900f4e014dc129f2aa935a4daacbc113dbfa80","favicon.svg":"31b40650b6f61e882607b661f74c1d721b183dab32d849950359506fd1381b79","icons/apple-touch-icon.png":"cda357aac2b14ec247a4555ee1bcea968aabefa9ec04977c1ea67803e5925725","icons/icon-192.png":"75cbf26f69759edfc41be1a9fa7ede146043bc9b6522673cfc21a3ac81b39cc1","icons/icon-512.png":"136d5f061dfae13d0ddea7f90e8d7a10af19fcbe6f3b10186daae8d337296c1c","icons/maskable-512.png":"0cb254afe2657ab22bfa680a43eb9e4b3d4c9f4835aa8f032e57c367516a64ec","index.html":"3f2d2b178da1e054152a1d0d22a21597f4eaf69a7f17dc65d12eade2139cef28","manifest.webmanifest":"01fbe87fe68ecd86bb6519e4df3bd43838fd69f1d015d42f4212102ac5b9fe6d","tg-web-app.js":"ee7fc2e0150fcf51be9fc90aa800d7f2a97549aa8dc73b107cc2a9d8089b6d1b","assets/index-9219cb5496725bff.js":"9219cb5496725bffe48bbe4e5f631a523851dc6e24fc9a6ae9ab9bd1962c1df5","404.html":"3f2d2b178da1e054152a1d0d22a21597f4eaf69a7f17dc65d12eade2139cef28","assets/index-184874d7e5172912.js":"184874d7e5172912acad3bdbe9453a6c12effd7baa69b6b39de4cfc89290a2b8","assets/index-5e466c06e67cfb11.js":"5e466c06e67cfb114e43d6bd44f8664942c004087227313350b6367c2aefbfc5","assets/index-94d84659fba151dd.js":"94d84659fba151dd611a57a370081ce8c3bcf578efad5d3117a8776f2a7c4f87","assets/index-1791e98ddbebe97b.js":"1791e98ddbebe97b81aee0bda333fd53cd14fe42ba10fce165bf9e80dad399fa","assets/index-2706f75f63731a1c.js":"2706f75f63731a1c7e54244dec72c421f52e5159b6696c02ed04d8239353901d","assets/index-0f01ef0ec0de5cbc.js":"0f01ef0ec0de5cbcd553dba736801c481953c0d439c4f710c99f3908b03d6038","assets/pilot-8187aeec08035fcb.css":"8187aeec08035fcbcff4a3678a3c729a969724547a932edce2ac26daaa2c15cd","assets/index-7329d4b27b7216f6.js":"7329d4b27b7216f6057902be7f73ba786273b1f75f5f84483bc212b6e7d915ac"}
const DEFERRED=["assets/index-0f01ef0ec0de5cbc.js","assets/index-1791e98ddbebe97b.js","assets/index-184874d7e5172912.js","assets/index-25ca057959295041.js","assets/index-2706f75f63731a1c.js","assets/index-3b1978a3e8fb9680.js","assets/index-59c28bf413310405.js","assets/index-5e466c06e67cfb11.js","assets/index-7d7d06a27416558f.js","assets/index-9219cb5496725bff.js","assets/index-94d84659fba151dd.js","assets/index-e0374a20f08b1b73.js","assets/index-ed08b2f9.js","assets/index-fc2a2b203c479c7f.js","assets/index-fe969a006985d53c.js","assets/pilot-f6200170d695b73e.css"]
const local=path=>new URL(path,ROOT).href
async function valid(response,pin){
 if(!response.ok||response.redirected)return false
 const digest=await crypto.subtle.digest('SHA-256',await response.clone().arrayBuffer())
 return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')===pin
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE)
 await Promise.all(Object.entries(FILES).filter(([path])=>!DEFERRED.includes(path)).map(async([path,pin])=>{
  const res=await fetch(local(path),{cache:'reload',credentials:'omit'})
  if(!await valid(res,pin))throw Error('Release integrity: '+path)
  await cache.put(local(path),res)
 }))
 const bare=await fetch(ROOT,{cache:'reload',credentials:'same-origin'})
 if(!await valid(bare,FILES['index.html']))throw Error('Release integrity: root')
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 if(PREVIOUS!==CACHE)await caches.delete(PREVIOUS)
})()))
async function navigation(req){
 try{
  const fresh=await fetch(req,{cache:'no-store'})
  if(fresh.ok)return fresh
 }catch{}
 return (await (await caches.open(CACHE)).match(local('index.html')))||Response.error()
}
async function packet(req,pin){
 let cache
 try{
  cache=await caches.open(COURSE)
  const hit=await cache.match(req.url)
  if(hit&&await valid(hit,pin))return hit
 }catch{}
 const res=await fetch(req,{cache:'no-store'})
 if(!await valid(res,pin))return new Response('Revision mismatch',{status:502})
 try{await cache?.put(req.url,res.clone())}catch{}
 return res
}
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url)
 if(req.method!=='GET'||!req.url.startsWith(ROOT)||req.headers.has('range'))return
 const path=u.pathname.slice(new URL(ROOT).pathname.length)
 if(req.mode==='navigate'&&['','index.html','404.html'].includes(path)){
  event.respondWith(navigation(req));return
 }
 if(!u.search&&Object.hasOwn(FILES,path)){
  event.respondWith(caches.open(CACHE).then(async c=>{
   const hit=await c.match(local(path))
   if(hit)return hit
   const response=await fetch(req)
   return await valid(response,FILES[path])?response:new Response('Revision mismatch',{status:502})
  }));return
 }
 if(/^course\/(?:p31|study)\/[0-9a-f]{64}\.json$/.test(path)&&u.search==='?v='+path.split('/')[2].slice(0,-5)){
  event.respondWith(packet(req,u.search.slice(3)));return
 }
 if(/^course\/v301\/[0-9a-f]{64}\.json$/.test(path)&&u.search==='?v='+path.slice(12,-5)){
  event.respondWith(packet(req,u.search.slice(3)));return
 }
 if(/^course\/[a-f0-9]{64}\/[a-zA-Z0-9.-]+\.json$/.test(path)&&/^\?v=[0-9a-f]{64}$/.test(u.search))
  event.respondWith(packet(req,u.search.slice(3)))
})
