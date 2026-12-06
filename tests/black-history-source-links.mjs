// Enumerate and check published Black History lesson source links.
// Third-party 403/429/timeout is recorded, never equated with a broken student link.
import {readFileSync, mkdirSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
const courses=['african-history','african-american-history'];
const indexPath='lessons/curriculum/';
const urls=new Map();
const mismatches=[];
let sourceCardsReviewed=0;
for (const course of courses) {
 const index=readFileSync(resolve(indexPath,course,'index.html'),'utf8');
 const slugs=[...index.matchAll(/href="\.\/([^/#"]+)\/" class="etp-lesson-link"/g)].map(m=>m[1]);
 if(slugs.length!==16)throw Error(`Expected 16 linked lessons in ${course}, got ${slugs.length}`);
 for(const slug of slugs){
  const src=readFileSync(resolve(indexPath,course,slug,'index.html'),'utf8');
  const guidedStart=src.indexOf('id="discover"');
  const guidedEnd=src.indexOf('id="apply"',guidedStart);
  const sourcesStart=src.indexOf('id="sources"');
  if(guidedStart<0||guidedEnd<0||sourcesStart<0)throw Error('Missing required instructional/source sections: '+course+'/'+slug);
  const guided=src.slice(guidedStart,guidedEnd);
  const bibliography=src.slice(sourcesStart,src.indexOf('</section>',sourcesStart));
  const references=[...bibliography.matchAll(/<a\\b[^>]*href="(https?:[^"]+)"[^>]*>/g)].map(m=>m[1]);
  const cards=[...guided.matchAll(/<article\\b[^>]*class="[^"]*g5-card[^"]*"[^>]*>([\\s\\S]*?)<\\/article>/g)];
  if(cards.length<2)mismatches.push({lesson:course+'/'+slug,reason:'Only '+cards.length+' evidence cards found'});
  for(const card of cards){
   const url=card[1].match(/<a\\b[^>]*href="(https?:[^"]+)"[^>]*>/)?.[1];
   if(!url)continue;
   sourceCardsReviewed++;
   if(!references.includes(url))mismatches.push({lesson:course+'/'+slug,reason:'Evidence card not listed in Sources',url});
  }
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
if(mismatches.length)console.error('Source-card / bibliography mismatch:',JSON.stringify(mismatches,null,2));
const summary=results.reduce((s,x)=>(s[x.result]=(s[x.result]||0)+1,s),{});
mkdirSync('test-results',{recursive:true});
writeFileSync('test-results/black-history-source-links.json',JSON.stringify({checkedAt:new Date().toISOString(),uniqueUrls:results.length,sourceCardsReviewed,mismatches,summary,results},null,2));
console.log(JSON.stringify({uniqueUrls:results.length,sourceCardsReviewed,mismatches,summary,unresolved:results.filter(x=>x.result!=='reachable').map(x=>({url:x.url,status:x.status,problem:x.problem}))},null,2));

if(mismatches.length)process.exitCode=1;
