// Enumerate and check published Black History lesson source links.
// Third-party 403/429/timeout is recorded, never equated with a broken student link.
import {readFileSync, mkdirSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
const courses=['african-history','african-american-history'];
const indexPath='lessons/curriculum/';
const urls=new Map();
for (const course of courses) {
 const index=readFileSync(resolve(indexPath,course,'index.html'),'utf8');
 const slugs=[...index.matchAll(/href="\.\/([^/#"]+)\/" class="etp-lesson-link"/g)].map(m=>m[1]);
 if(slugs.length!==16)throw Error(`Expected 16 linked lessons in ${course}, got ${slugs.length}`);
 for(const slug of slugs){
  const src=readFileSync(resolve(indexPath,course,slug,'index.html'),'utf8');
  const start=src.indexOf('<section',src.indexOf('id="sources"')-200);
  const items=[...src.matchAll(/<a\b[^>]*href="(https?:[^"]+)"[^>]*>/g)];
  for(const m of items){
   const u=m[1].replaceAll('&amp;','&').split('#')[0];
   if(!urls.has(u))urls.set(u,[]);
   urls.get(u).push(course+'/'+slug);
  }
 }
}
const entries=[...urls].map(([url,lessons])=>({url,lessons:[...new Set(lessons)]}));
const results=[];
let index=0;
async function worker(){
 while(index<entries.length){
  const item=entries[index++];
  let status=null,redirected=null,problem=null;
  try {
   const controller=new AbortController();
   const timeout=setTimeout(()=>controller.abort(),12000);
   try {
    let res=await fetch(item.url,{method:'GET',signal:controller.signal,redirect:'follow',headers:{'user-agent':'ExamineThePast-Educational-Source-Link-QA/1.0'}});
    status=res.status; redirected=res.url; await res.body?.cancel();
   } finally {clearTimeout(timeout);}
  }catch(e){problem=String(e?.name||e?.message||e);}
  results.push({...item,status,redirected,problem,
   result:status>=200&&status<400?'reachable':status===403||status===429?'access-restricted':status>=400?'http-error':'connection-error'});
 }
}
await Promise.all(Array.from({length:4},()=>worker()));
results.sort((a,b)=>a.url.localeCompare(b.url));
const summary=results.reduce((s,x)=>(s[x.result]=(s[x.result]||0)+1,s),{});
mkdirSync('test-results',{recursive:true});
writeFileSync('test-results/black-history-source-links.json',JSON.stringify({checkedAt:new Date().toISOString(),uniqueUrls:results.length,summary,results},null,2));
console.log(JSON.stringify({uniqueUrls:results.length,summary,unresolved:results.filter(x=>x.result!=='reachable').map(x=>({url:x.url,status:x.status,problem:x.problem}))},null,2));
