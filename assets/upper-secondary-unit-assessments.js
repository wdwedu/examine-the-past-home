(()=>{
"use strict";
const root=document.querySelector("main[data-unit-assessment-grade]");
if(!root)return;
const grade=Number(root.dataset.unitAssessmentGrade),base=root.dataset.root||"../../../../";
const course=grade===11?"grade-11-modern-world-history":"grade-12-social-studies-electives";
const file=grade===11?"grade11-grade5-matched-data.json?v=20261130-modern-world":"grade12-grade5-matched-data.json?v=20261124-source-evidence-v2";
const E=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const title=grade===11?"Modern World History":"Social Studies Electives";
document.body.classList.add("etp-curriculum","etp-upper-assessment");
const rubric=[
 ["Accuracy, concepts and context","Uses relevant details and explains the historical context or social-science concepts accurately.","Mostly accurate, with a minor error or a gap in context.","Gives limited relevant context or makes a major factual or conceptual error."],
 ["Source use and corroboration","Cites specific details from the required sources, traces them to independent origins and explains a meaningful agreement or conflict.","Uses specific evidence, with incomplete attribution, corroboration or source coverage.","Mentions sources with little traceable evidence or treats agreement as proof of independence."],
 ["Argument and competing interpretation","Makes a defensible claim, connects it to evidence and answers a plausible competing explanation.","Supports a claim, but leaves part of the reasoning or the competing explanation underdeveloped.","States a claim with little supporting reasoning or offers only a summary."],
 ["Method, perspective and limitations",grade===12?"Explains the research method, weighs a limitation and proposes a specific revision that could change or strengthen the claim.":"Explains how author purpose, audience or perspective affects the evidence and identifies a limit on the conclusion.",grade===12?"Describes a method and limitation, but offers a general revision or leaves its effect unexplained.":"Identifies perspective and a limitation, with a partial explanation of their effect.","Names a method or limitation without explaining why it matters."]
];
const order=x=>Object.keys(x).sort((a,b)=>{const [ag,au]=a.split('.').map(Number),[bg,bu]=b.split('.').map(Number);return ag-bg||au-bu;});
Promise.all([fetch(base+"assets/"+file).then(r=>{if(!r.ok)throw Error("Lesson data unavailable");return r.json()}),fetch(base+"assets/upper-secondary-assessment-question-bank.json?v=20261124-senior-assessment-v2").then(r=>{if(!r.ok)throw Error("Assessment question bank unavailable");return r.json()})]).then(([data,bank])=>{
 const units=order(data.units),initial=new URLSearchParams(location.search).get("unit");
 let selected=units.includes(initial)?initial:units[0];
 root.innerHTML='<p><a class="etp-path" href="../" data-etp-transition="warp-tunnel">← '+E(title)+' course</a></p><header class="etp-hero"><p>GRADE '+grade+' · UNIT ASSESSMENT CENTER</p><h1>'+E(title)+'</h1><p>Unit-based evidence assessment. Automatic feedback applies only to multiple-choice checks. Source interpretation, research and writing require teacher review.</p></header><div class="ua-picker"><label for="ua-unit">Choose unit</label><select id="ua-unit">'+units.map(u=>'<option value="'+E(u)+'">'+E(u)+' · '+E(data.lessons[Object.keys(data.lessons).find(k=>data.lessons[k].unit===u)]?.unitTitle||"Unit")+'</option>').join("")+'</select></div><section id="ua-content"></section>';
 const select=root.querySelector("#ua-unit"),out=root.querySelector("#ua-content");select.value=selected;
 const storageKey=u=>"etp-local-upper-assessment-"+grade+"-"+u;
 function render(){
   const unit=select.value;selected=unit;
   const lessons=Object.values(data.lessons).filter(x=>x.unit===unit);
   const title=lessons[0]?.unitTitle||"Unit";
   const questionItems=(bank.units[unit]||[]).filter(q=>Array.isArray(q.options)&&q.options.length===3&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<3&&q.explanation).map(q=>({lesson:title,q})); if(questionItems.length<3)throw Error("Assessment question bank incomplete for "+unit);
   const key=storageKey(unit);
   let saved={};try{saved=JSON.parse(localStorage.getItem(key)||"{}")}catch{}
   const listing=lessons.map((d,i)=>'<li>'+E(d.title)+'</li>').join("");
   const argument=data.unitArguments?.[unit];
   const topicLinks=argument
     ? '<p>Lesson sources: '+argument.lessons.map(slug=>'<a href="../'+encodeURIComponent(slug)+'/#evidence">'+E(data.lessons[slug].title)+'</a>').join(' · ')+'</p>'
     : '';
   const packet=argument?.packet?.length
     ? '<details open id="ua-packet"><summary>Unit evidence packet</summary><p>'+E(argument.sourceGuide)+'</p><ol>'+argument.packet.map(source=>
       '<li><p><a href="'+E(source.url)+'" target="_blank" rel="noopener noreferrer">'+E(source.title)+'</a></p><p>'+E(source.provenance)+'</p>'+
       '<p><strong>Start here:</strong> '+E(source.locator)+'</p><p>'+E(source.claim)+'</p></li>'
     ).join("")+'</ol></details>'
     : '';
   const teacherEvidence=argument ? '<p><strong>For this unit:</strong> '+E(argument.review)+'</p>' : '';
   const writingPrompt=argument?.prompt ?? (grade===12
     ? 'Select a focused research question from the unit (possible areas: '+lessons.map(l=>l.title).join('; ')+'). Submit a 700–1,000 word argument or equivalent fully documented product, including the research method, evidence dossier, competing explanation, methodological limitations, source citations and revision plan.'
     : 'Explain an important historical change studied in '+title+'. Identify two causes, compare two perspectives, support an interpretation with documented evidence and address a counterargument.');
   out.innerHTML='<div class="ua-card"><h2>Unit '+E(unit)+' · '+E(title)+'</h2><p><strong>Questions:</strong> '+questionItems.length+' automatically checked knowledge and evidence questions, followed by source interpretation and an independent argument. Lesson credits do not count toward this assessment.</p><details><summary>Lessons covered in this unit</summary><ol>'+listing+'</ol></details><form id="ua-form"><h3>Part A · Knowledge and evidence checks</h3>'+questionItems.map(({lesson,q},i)=>'<fieldset class="ua-question"><legend>'+(i+1)+'. '+E(q.prompt)+'</legend><small>Topic: '+E(lesson)+'</small>'+q.options.map((choice,j)=>'<label><input type="radio" name="q'+i+'" value="'+j+'" '+(String(saved["q"+i])===String(j)?"checked":"")+'>'+E(choice)+'</label>').join("")+'</fieldset>').join("")+
   packet+'<h3>Part B · Source investigation</h3><p>'+E(grade===12?"Build a senior source dossier of at least THREE attributed records from at least TWO independent origins, including an original document, statistical dataset or material artifact where the question permits. Note creator, date, intended audience, data definitions, source limitations and a specific supporting detail. Evaluate conflict and corroboration rather than assuming independent agreement.":"Choose two independently produced, dated sources from the lesson resources; at least one should be a primary record where available. Identify creator, date, purpose, audience and reliability. Cite a specific detail from each and explain whether the sources corroborate one another.")+'</p><label for="ua-sources">Source and corroboration matrix (written response)</label><textarea id="ua-sources" rows="7" placeholder="Source 1: creator, date, passage and limitation…\nSource 2: creator, date, passage and limitation…\nCorroboration or conflict…">'+E(saved.sources||"")+'</textarea>'+
   '<h3>Part C · Historical or social-science argument</h3><p id="ua-writing-prompt">'+E(writingPrompt)+'</p>'+topicLinks+'<label for="ua-writing">Final written response</label><textarea id="ua-writing" aria-describedby="ua-writing-prompt" rows="10" placeholder="Claim… Evidence A… Evidence B… Counterargument… Evaluation of limitations…">'+E(saved.writing||"")+'</textarea>'+
   '<details><summary>Teacher review rubric · 12 points</summary><p>Score Parts B and C together. Assign 0–3 points per criterion. A score of 0 means the response gives no relevant evidence for that criterion.</p>'+teacherEvidence+rubric.map(([criterion,strong,developing,limited])=>'<h4>'+E(criterion)+'</h4><ul><li><strong>3 points.</strong> '+E(strong)+'</li><li><strong>2 points.</strong> '+E(developing)+'</li><li><strong>1 point.</strong> '+E(limited)+'</li></ul>').join("")+'<p>Record the rubric total separately from Part A and name one evidence-based revision for the student.</p></details>'+
   '<div class="ua-actions"><button type="submit">Check Part A</button><button type="button" id="ua-save">Save my answers in this browser</button><button type="button" id="ua-copy">Copy my responses</button><button type="button" id="ua-reset">Clear this unit</button></div><div id="ua-results" role="status" tabindex="-1"></div><div id="ua-feedback"></div></form></div>';
   const form=out.querySelector("#ua-form"),results=out.querySelector("#ua-results");
   const take=()=>{const v={sources:out.querySelector("#ua-sources").value,writing:out.querySelector("#ua-writing").value};questionItems.forEach((_,i)=>{v["q"+i]=form.querySelector('input[name="q'+i+'"]:checked')?.value??""});return v};
   const save=()=>{try{localStorage.setItem(key,JSON.stringify(take()));results.textContent="Responses saved on this device only."}catch{results.textContent="Browser storage unavailable. Use Copy my responses."}};
   form.addEventListener("submit",e=>{e.preventDefault();const answers=take(),correct=questionItems.filter(({q},i)=>String(answers["q"+i])===String(q.answer)).length;const answered=questionItems.filter((_,i)=>answers["q"+i]!=="").length;results.textContent='Part A: '+correct+' / '+questionItems.length+' correct ('+answered+' attempted). Parts B and C require teacher review; no final assessment grade is assigned.';results.focus();out.querySelector('#ua-feedback').innerHTML='<h4>Review each response</h4><ol>'+questionItems.map(({q},i)=>'<li><strong>Question '+(i+1)+'</strong> · '+(String(answers['q'+i])===String(q.answer)?'Correct':answers['q'+i]===''?'Not answered':'Needs review')+'. '+E(q.explanation)+'</li>').join('')+'</ol>';try{localStorage.setItem(key,JSON.stringify(answers))}catch{}});
   out.querySelector("#ua-save").addEventListener("click",save);
   out.querySelector("#ua-copy").addEventListener("click",()=>{const a=take(),txt='Grade '+grade+' Unit '+unit+' · '+title+'\n\nPart A · Knowledge checks:\n'+questionItems.map(({q},i)=>((i+1)+'. '+q.prompt+'\nAnswer: '+(a["q"+i]!==""?q.options[Number(a["q"+i])]:"Not answered"))).join("\n\n")+'\n\nPart B · Sources:\n'+a.sources+'\n\nPart C · Written response:\n'+a.writing;if(!navigator.clipboard?.writeText){results.textContent="Clipboard unavailable. Use Save my answers or select the text manually.";return;}navigator.clipboard.writeText(txt).then(()=>results.textContent="All three assessment parts copied.").catch(()=>results.textContent="Clipboard permission denied. Use Save my answers.")});
   out.querySelector("#ua-reset").addEventListener("click",()=>{if(!confirm("Clear answers for this unit on this device?"))return;try{localStorage.removeItem(key)}catch{results.textContent="Browser storage could not be cleared.";return}render();const cleared=out.querySelector("#ua-results");cleared.textContent="Responses cleared.";out.querySelector("#ua-reset").focus()});
   history.replaceState(null,"",location.pathname+"?unit="+encodeURIComponent(unit));
 }
 select.addEventListener("change",render);render();
}).catch(err=>{console.error(err);root.innerHTML='<p role="alert">Unit assessment data could not be loaded. Please return to the course and try again.</p>'});
})();