(()=>{"use strict";
const $=id=>document.getElementById(id);
const mk=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
const container=$("hv-journey"),overlay=$("hv-demo-overlay");
const siteRoot=document.body.dataset.siteRoot||"../../../",hallData=document.body.dataset.hallData||"../data/";
const reduceMotion=()=>window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function jumpTo(id){const el=$(id);if(el)el.scrollIntoView({behavior:reduceMotion()?"instant":"smooth",block:id==="hv-summit"?"start":"end"});}
for(const [button,target] of [["hv-jump-top","hv-summit"],["hv-jump-bottom","hv-entrance-destination"]]){const b=$(button);if(b)b.addEventListener("click",()=>jumpTo(target));}
let lastFocus=null,lastHallScroll=0,closeTimer=null,profileMap=new Map(),sourceMap=new Map();
let allianceMap=new Map(), earnedAlliances=new Set(), allianceStorageAvailable=true;
let completedChallenges = new Set(), challengeCatalog = new Map();
const CHALLENGE_STORE = "etp.hall.challenges.v1";
const ALLIANCE_STORE="etp.hall.alliances.v1";
function restoreAlliances(allowed){
 try{
  const raw=localStorage.getItem(ALLIANCE_STORE),stored=raw?JSON.parse(raw):[];
  if(!Array.isArray(stored))throw Error("Invalid achievement format");
  earnedAlliances=new Set(stored.filter(id=>typeof id==="string"&&allowed.has(id)));
 }catch(err){allianceStorageAvailable=false;earnedAlliances=new Set();}
 updateAllianceDisplays();
}
function updateAllianceDisplays(){
 const score=earnedAlliances.size;
 const entrance=document.querySelector(".hv-entrance-ledger .hv-ledger-values span:first-child strong");
 if(entrance)entrance.textContent=score+" / 141";
 updateRewards();
 document.querySelectorAll(".hv-person[data-figure-id]").forEach(card=>{
  const done=earnedAlliances.has(card.dataset.figureId);
  card.classList.toggle("hv-person--allied",done);
  const btn=card.querySelector(".hv-bio-link");
  if(btn)btn.setAttribute("aria-label",(done?"Alliance earned. Review Bio Activity for ":"Open biography activity for ")+card.querySelector(".hv-person-name")?.textContent);
 });
}
function awardAlliance(id){
 if(earnedAlliances.has(id))return false;
 earnedAlliances.add(id);
 if(allianceStorageAvailable)try{localStorage.setItem(ALLIANCE_STORE,JSON.stringify([...earnedAlliances]));}
 catch(err){allianceStorageAvailable=false;}
 updateAllianceDisplays();return true;
}
function restoreChallenges(){
 try {
  const saved=JSON.parse(localStorage.getItem(CHALLENGE_STORE)||"[]");
  completedChallenges=new Set(Array.isArray(saved)?saved.filter(id=>challengeCatalog.has(id)):[]);
 }catch{completedChallenges=new Set();}
}
function updateRewards(){
 let credits=0,seals=0;
 for(const id of completedChallenges){
  const item=challengeCatalog.get(id);
  if(item.type==="era")seals++;
  else credits+=item.credits;
 }
 const items=[...document.querySelectorAll("#hv-scorebar .hv-score-item")];
 [earnedAlliances.size,credits,seals].forEach((value,index)=>{
  const item=items[index];
  item.querySelector("b").firstChild.nodeValue=String(value);
  item.querySelector("progress").value=value;
 });
 document.dispatchEvent(new CustomEvent("etp-hall-progress",{detail:{alliances:earnedAlliances.size,credits,seals}}));
}
function awardChallenge(item){
 if(completedChallenges.has(item.id))return false;
 completedChallenges.add(item.id);
 try{localStorage.setItem(CHALLENGE_STORE,JSON.stringify([...completedChallenges]));}catch{}
 updateRewards();
 return true;
}
let answerAudio;
function answerCue(correct, button){
 const AudioContext = window.AudioContext || window.webkitAudioContext;
 if(AudioContext){
  try{
   answerAudio ??= new AudioContext();
   answerAudio.resume().then(()=>{
    const frequencies=correct?[523.25,659.25,783.99]:[252,196];
    frequencies.forEach((frequency,i)=>{
     const tone=answerAudio.createOscillator(),gain=answerAudio.createGain();
     const time=answerAudio.currentTime+i*.08;
     tone.type="triangle";
     tone.frequency.value=frequency;
     gain.gain.setValueAtTime(.045,time);
     gain.gain.exponentialRampToValueAtTime(.0001,time+.18);
     tone.connect(gain).connect(answerAudio.destination);
     tone.start(time);tone.stop(time+.19);
    });
   }).catch(()=>{});
  }catch{}
 }
 if(!correct||reduceMotion())return;
 const rect=button.getBoundingClientRect();
 const burst=mk("div","hv-answer-burst");
 burst.setAttribute("aria-hidden","true");
 burst.style.left=(rect.left+rect.width/2)+"px";
 burst.style.top=(rect.top+rect.height/2)+"px";
 document.body.append(burst);
 const colors=["#fff200","#c2f09a","#fffaf0","#e1a64e"];
 for(let i=0;i<19;i++){
  const piece=mk("i","");
  piece.style.background=colors[i%colors.length];
  burst.append(piece);
  const angle=i*2*Math.PI/19, distance=32+Math.random()*90;
  const x=Math.cos(angle)*distance,y=Math.sin(angle)*distance;
  piece.animate([
   {transform:"translate(0,0)",opacity:1},
   {transform:"translate("+x+"px,"+y+"px) rotate(150deg)",opacity:1,offset:.6},
   {transform:"translate("+(x*1.1)+"px,"+(y+52)+"px) rotate(330deg)",opacity:0}
  ],{duration:650,easing:"cubic-bezier(.18,.64,.52,1)"});
 }
 setTimeout(()=>burst.remove(),700);
}
function focusActivity(title){
 title.tabIndex=-1;
 title.focus({preventScroll:true});
 const dialog=overlay.querySelector(".hv-demo-dialog");
 dialog.scrollTop+=title.getBoundingClientRect().top-dialog.getBoundingClientRect().top-16;
}
function revealFeedback(feedback){
 const dialog=overlay.querySelector(".hv-demo-dialog");
 const bottom=feedback.getBoundingClientRect().bottom;
 const boundary=dialog.getBoundingClientRect().bottom-16;
 if(bottom>boundary)dialog.scrollTop+=bottom-boundary;
}
function markAnswer(buttons,button,correct){
 for(const choice of buttons)choice.classList.remove("hv-alliance-wrong");
 button.classList.add(correct?"hv-alliance-right":"hv-alliance-wrong");
 answerCue(correct,button);
}
function renderChallenge(target, activity, questions){
 const wrap=mk("section","hv-alliance-activity hv-scored-challenge");
 target.append(wrap);
 const earnedLabel=activity.type==="era"?"1 Era Seal":"5 Legacy Credits";
 let index=0;
 function show(){
  const q=questions[index];
  const progress=mk("p","hv-branch-progress","Question "+(index+1)+" of "+questions.length+" · "+earnedLabel);
  const prompt=mk("h3","",q.prompt);
  prompt.tabIndex=-1;
  const choices=mk("div","hv-alliance-choices");
  const feedback=mk("p","hv-alliance-feedback");
  feedback.setAttribute("role","status");
  wrap.replaceChildren(progress,prompt,choices,feedback);
  q.options.forEach((option,i)=>{
   const button=mk("button","hv-alliance-choice",option);
   button.type="button";
   button.addEventListener("click",()=>{
    const correct=i===q.correct;
    const buttons=choices.querySelectorAll("button");
    markAnswer(buttons,button,correct);
    feedback.className="hv-alliance-feedback "+(correct?"hv-alliance-success":"hv-alliance-try");
    if(!correct){
     feedback.replaceChildren(mk("strong","","Not quite. Try again."),mk("p","","Look for the answer the evidence best supports."));
     revealFeedback(feedback);
     return;
    }
    buttons.forEach(choice=>{choice.disabled=true;});
    feedback.replaceChildren(mk("strong","","Correct!"),mk("p","",q.explanation));
    if(index+1===questions.length){
     const fresh=awardChallenge(activity);
     feedback.append(mk("p","hv-reward-confirmation",fresh?earnedLabel+" earned and added to your Ledger.":"Already counted in your Ledger."));
     feedback.tabIndex=-1;
     feedback.focus({preventScroll:true});
     revealFeedback(feedback);
     return;
    }
    const next=mk("button","hv-btn","Next question");
    next.type="button";
    next.addEventListener("click",()=>{index++;focusActivity(show());});
    wrap.append(next);
    next.focus({preventScroll:true});
    revealFeedback(feedback);
   });
   choices.append(button);
  });
  return prompt;
 }
 if(completedChallenges.has(activity.id)){
  const replay=mk("button","hv-btn","Review challenge");
  replay.type="button";replay.addEventListener("click",()=>focusActivity(show()));
  wrap.append(mk("p","hv-alliance-feedback hv-alliance-success",earnedLabel+" already earned and counted in your Ledger."),replay);
 }else{show();}
}
let featuredProfiles=new Map();
function phaseVisual(target,phase,tone){
 target.dataset.phase=phase;target.dataset.tone=tone;
 const stage=target.querySelector(".hv-branch-stage");
 if(stage){stage.classList.remove("hv-branch-revealed");void stage.offsetWidth;stage.classList.add("hv-branch-revealed");}
}
function featuredBioParagraphs(target,feature){
 for(const entry of feature.biography)appendBioSection(target,entry.heading,entry.text);
 const note=mk("p","hv-feature-factcheck","Historical note: This biography is based on NPS, Maryland and National Archives research. The interactive choices are educational simulations, not documented conversations.");
 target.append(note);
}
function bioCheckpoint(id){
 const key="etp.hall.bio-checkpoint.v1."+id;
 return {
  read(){
   try{return JSON.parse(localStorage.getItem(key)||"{}")||{};}
   catch{return {};}
  },
  save(state){
   try{localStorage.setItem(key,JSON.stringify(state));}catch{}
  },
  clear(){
   try{localStorage.removeItem(key);}catch{}
  }
 };
}
function renderTubmanActivity(target,profile,feature){
 const wrap=mk("section","hv-alliance-activity hv-branching-activity hv-tubman-activity");
 wrap.setAttribute("aria-label","Harriet Tubman historical decision investigation");
 const heading=mk("h3","hv-alliance-heading",feature.title);
 const intro=mk("p","hv-alliance-instructions","Explore any of the three investigations, then answer the final question correctly to earn 1 Alliance.");
 const progress=mk("p","hv-branch-progress","");
 const stage=mk("div","hv-branch-stage");
 const feedback=mk("div","hv-alliance-feedback");feedback.setAttribute("role","status");feedback.setAttribute("aria-live","polite");
 const trail=mk("div","hv-branch-trail");trail.setAttribute("aria-label","Investigation progress");
 wrap.append(progress,heading,intro,trail,stage,feedback);target.append(wrap);
 const checkpoint=bioCheckpoint(profile.id);
 const saved=checkpoint.read();
 const visited=new Set(feature.scenarios.map(sc=>sc.id).filter(id=>Array.isArray(saved.visited)&&saved.visited.includes(id)));
 const save=(stage,scenario,choice)=>{
  if(!earnedAlliances.has(profile.id))checkpoint.save({stage,scenario,choice,visited:[...visited]});
 };
 const setStage=(phase,tone,title,body)=>{
  wrap.dataset.phase=phase;wrap.dataset.tone=tone;
  stage.replaceChildren(mk("h4","hv-branch-title",title),mk("p","hv-branch-context",body));
  stage.classList.remove("hv-branch-revealed");void stage.offsetWidth;stage.classList.add("hv-branch-revealed");
  feedback.replaceChildren();feedback.className="hv-alliance-feedback";
 };
 const button=(label,action,tone="blue")=>{
  const el=mk("button","hv-alliance-choice hv-branch-choice",label);
  el.type="button";el.dataset.tone=tone;
  el.addEventListener("click",()=>{
   if(el.disabled)return;
   el.classList.add("hv-choice-selected");
   el.setAttribute("aria-pressed","true");
   stage.querySelectorAll("button").forEach(x=>x.disabled=true);
   setTimeout(()=>{if(stage.isConnected&&!overlay.hidden){action();focusActivity(stage.querySelector("h4"));}},reduceMotion()?0:190);
  });
  return el;
 };
 function updateTrail(){
  trail.replaceChildren();
  feature.scenarios.forEach(sc=>{
   const pill=mk("span","hv-branch-trail-pill"+(visited.has(sc.id)?" hv-visited":""),(visited.has(sc.id)?"✓ ":"○ ")+sc.title);
   trail.append(pill);
  });
 }
 function enterHub(){
  save("hub");
  progress.textContent="Choose your historical investigation";
  setStage("explore","blue","A history that changes with what you investigate","Choose an exhibit question. Each route opens a different historical situation and changes what you learn. You can explore more than one.");
  updateTrail();
  for(const sc of feature.scenarios)stage.append(button(sc.title+" →",()=>enterScenario(sc)));
  stage.append(button("I am ready for the final challenge",enterFinal,"gold"));
 }
 function enterScenario(sc){
  save("scenario",sc.id);
  progress.textContent="Investigate · "+sc.title;
  setStage("decision","red",sc.title,sc.context);
  stage.append(mk("p","hv-branch-question",sc.prompt));
  for(const ch of sc.choices)stage.append(button(ch.label,()=>enterConsequence(sc,ch),ch.tone));
  stage.append(button("← Choose a different investigation",enterHub,"blue"));
 }
 function enterConsequence(sc,ch){
  visited.add(sc.id);updateTrail();
  save("consequence",sc.id,sc.choices.indexOf(ch));
  progress.textContent="Your decision changed the exhibit";
  setStage("consequence",ch.tone,ch.tone==="red"?"A missing piece of the story":"New evidence unlocked",ch.consequence);
  const insight=ch.tone==="red"?"Try a different source or decision to recover the missing historical context.":"Your choice brings the exhibit closer to a careful historical interpretation.";
  stage.append(mk("p","hv-branch-insight",insight));
  stage.append(button("Investigate another decision",()=>enterScenario(sc),"blue"));
  stage.append(button("Explore another history path",enterHub,"green"));
  stage.append(button("Move to the final challenge →",enterFinal,"gold"));
 }
 function enterFinal(){
  save("final");
  progress.textContent="Final challenge · 1 Alliance";
  setStage("reward","gold","Prove what you discovered",feature.final.prompt);
  const options=mk("div","hv-alliance-options");stage.append(options);
  const choices=[];
  const result=fresh=>{
   choices.forEach((b,i)=>{b.disabled=true;b.classList.toggle("hv-alliance-right",i===feature.final.correct)});
   feedback.className="hv-alliance-feedback hv-alliance-success";
   feedback.replaceChildren(mk("strong","",fresh?"Correct! +1 Alliance added to your Ledger.":"Alliance already earned and counted in your Ledger."),mk("p","",feature.final.explanation));
  };
  feature.final.options.forEach((option,i)=>{
   const btn=mk("button","hv-alliance-choice",String.fromCharCode(65+i)+". "+option);btn.type="button";
   btn.addEventListener("click",()=>{
    if(earnedAlliances.has(profile.id)){result();return;}
    if(i===feature.final.correct){
     const fresh=awardAlliance(profile.id);
     if(allianceStorageAvailable)checkpoint.clear();
     markAnswer(choices,btn,true);
     result(fresh);
     revealFeedback(feedback);
    }else{
     markAnswer(choices,btn,false);
     feedback.className="hv-alliance-feedback hv-alliance-try";
     feedback.replaceChildren(mk("strong","","Not quite. Revisit the evidence."),mk("p","","Tubman's work included rescue journeys, collective support networks, and Civil War service. Try again."));
     revealFeedback(feedback);
    }
   });choices.push(btn);options.append(btn);
  });
  if(earnedAlliances.has(profile.id))result();
  stage.append(button("← Explore the different investigation paths",enterHub,"green"));
 }
 const scenario=feature.scenarios.find(sc=>sc.id===saved.scenario);
 if(earnedAlliances.has(profile.id)||saved.stage==="final")enterFinal();
 else if(scenario&&saved.stage==="consequence"&&scenario.choices[saved.choice])enterConsequence(scenario,scenario.choices[saved.choice]);
 else if(scenario&&saved.stage==="scenario")enterScenario(scenario);
 else enterHub();
 if(!allianceStorageAvailable)wrap.append(mk("small","hv-alliance-storage-note","This browser cannot save progress. Your score will not persist when the page closes."));
}

function renderAllianceActivity(target,profile){
 const feature=featuredProfiles.get(profile.id);
 if(feature){renderTubmanActivity(target,profile,feature);return;}
 const challenge=allianceMap.get(profile.id);
 if(!challenge)return;
 const checkpoint=bioCheckpoint(profile.id);
 const wrap=mk("section","hv-alliance-activity hv-branching-activity");
 wrap.setAttribute("aria-label","Branching Alliance Activity for this historical figure");
 const heading=mk("h3","hv-alliance-heading","Bio Activity · Historical Investigation");
 const intro=mk("p","hv-alliance-instructions","Choose a research path, practice evaluating evidence, then answer the final question correctly to earn 1 Alliance.");
 const progress=mk("p","hv-branch-progress","Step 1 of 3 · Choose your investigation");
 const stage=mk("div","hv-branch-stage");
 const feedback=mk("div","hv-alliance-feedback");feedback.setAttribute("role","status");feedback.setAttribute("aria-live","polite");
 wrap.append(progress,heading,intro,stage,feedback);
 const makeChoice=(label,action)=>{
  const button=mk("button","hv-alliance-choice hv-branch-choice",label);
  button.type="button";button.addEventListener("click",action);return button;
 };
 const setStage=(title,description)=>{
  stage.replaceChildren(mk("h4","hv-branch-title",title),mk("p","hv-branch-context",description));
  feedback.replaceChildren();feedback.className="hv-alliance-feedback";
  phaseVisual(wrap,wrap.dataset.phase||"explore",wrap.dataset.tone||"blue");
 };
 const paths=[
  {title:"Follow the actions",button:"Investigate what this figure did",next:"Look for evidence of specific actions and how contemporaries described them.",result:profile.overview},
  {title:"Understand the historical setting",button:"Explore why the story matters",next:"Put this person's actions alongside the wider social and political circumstances.",result:profile.significance},
  {title:"Test the historical record",button:"Question how the story was recorded",next:"Ask where the account comes from and which details can be independently established.",result:profile.question}
 ];
 function stageOne(){
  if(!earnedAlliances.has(profile.id))checkpoint.clear();
  wrap.dataset.phase="explore";wrap.dataset.tone="blue";
  progress.textContent="Step 1 of 3 · Choose your investigation";
  setStage("The exhibit needs a historical focus","Choose any opening question for your exhibit. Each option is a valid research path, and this step is unscored.");
  for(const path of paths)stage.append(makeChoice(path.button,()=>{stageTwo(path);focusActivity(stage.querySelector("h4"));}));
 }
 function stageTwo(path){
  if(!earnedAlliances.has(profile.id))checkpoint.save({stage:2,path:paths.indexOf(path)});
  wrap.dataset.phase="decision";wrap.dataset.tone="green";
  progress.textContent="Step 2 of 3 · Evaluate your evidence";
  setStage(path.title,path.next);
  const evidence=mk("blockquote","hv-branch-excerpt",path.result);stage.append(evidence);
  stage.append(mk("p","hv-branch-context","What is the most responsible next step before making a claim about this history?"));
  const right=makeChoice("Compare evidence and acknowledge its limits",()=>{
   markAnswer([right,wrong],right,true);
   right.disabled=true;wrong.disabled=true;
   feedback.className="hv-alliance-feedback hv-alliance-success";
   feedback.replaceChildren(mk("strong","","Correct!"),mk("p","","Compare sources and name what remains uncertain. The next step is the one that earns the Alliance."));
   const next=makeChoice("Continue to the final question",()=>{stageThree();focusActivity(stage.querySelector("h4"));});
   feedback.append(next);
   next.focus({preventScroll:true});
    revealFeedback(feedback);
  });
  const wrong=makeChoice("Use this one account as the complete explanation",()=>{
   markAnswer([right,wrong],wrong,false);
   feedback.className="hv-alliance-feedback hv-alliance-try";
   feedback.replaceChildren(mk("strong","","Not quite. Try again."),mk("p","","A single account can leave out other perspectives."));
   revealFeedback(feedback);
  });
  stage.append(right,wrong,makeChoice("Choose a different investigation",()=>{stageOne();focusActivity(stage.querySelector("h4"));}));
 }

 function stageThree(){
  if(!earnedAlliances.has(profile.id))checkpoint.save({stage:3});
  wrap.dataset.phase="reward";wrap.dataset.tone="gold";
  progress.textContent="Step 3 of 3 · Earn your Alliance";
  setStage("Historical evidence challenge",challenge.prompt);
  const answers=mk("div","hv-alliance-options");stage.append(answers);
  let finished=earnedAlliances.has(profile.id);
  const choiceButtons=[];
  function showComplete(newAward){
   choiceButtons.forEach((b,i)=>{b.disabled=true;b.classList.toggle("hv-alliance-right",i===challenge.correct);b.classList.remove("hv-alliance-wrong")});
   feedback.className="hv-alliance-feedback hv-alliance-success";
   feedback.replaceChildren(mk("strong","",newAward?"Correct! +1 Alliance added to your Ledger.":"Alliance already earned and counted in your Ledger."),mk("p","",challenge.explanation));
   stage.append(makeChoice("Review another research path",stageOne));
  }
  challenge.options.forEach((option,i)=>{
   const button=makeChoice(String.fromCharCode(65+i)+". "+option,()=>{
    if(earnedAlliances.has(profile.id)){showComplete(false);return;}
    if(i===challenge.correct){
     const fresh=awardAlliance(profile.id);
     if(allianceStorageAvailable)checkpoint.clear();
     markAnswer(choiceButtons,button,true);
     showComplete(fresh);
     feedback.tabIndex=-1;feedback.focus({preventScroll:true});
     revealFeedback(feedback);
    }else{
     markAnswer(choiceButtons,button,false);
     feedback.className="hv-alliance-feedback hv-alliance-try";
     feedback.replaceChildren(mk("strong","","Not yet — review the biography and try again."),mk("p","","Compare the claims against the life, setting, and contributions described above. Incorrect responses do not reduce your score."));
     revealFeedback(feedback);
    }
   });
   choiceButtons.push(button);answers.append(button);
  });
  if(finished)showComplete(false);
 }
 const saved=checkpoint.read();
 if(earnedAlliances.has(profile.id)||saved.stage===3)stageThree();
 else if(saved.stage===2&&paths[saved.path])stageTwo(paths[saved.path]);
 else stageOne();
 if(!allianceStorageAvailable)wrap.append(mk("small","hv-alliance-storage-note","Progress is available for this session, but browser storage is not available for saving it."));
 target.append(wrap);
}

function appendBioSection(target,heading,paragraph){
 const section=mk("section","hv-bio-section");
 section.append(mk("h3","",heading),mk("p","",paragraph));
 target.append(section);
}
function addResearchLink(target,label,url){
 if(!/^https:\/\//.test(url)&&!/^\.\.?\//.test(url))return;
 const link=mk("a","hv-bio-source",label);
 link.href=url;
 link.target="_blank";link.rel="noopener noreferrer";
 target.append(link);
}
/* One canonical Hall → Hero Lesson route per historical figure. */
const HERO_LESSON_ROUTES={"bh-121":"queen-makeda","bh-122":"piye","bh-123":"shabaka","bh-124":"taharqa","bh-126":"nastasen","bh-127":"amanirenas","bh-128":"amanitore","bh-129":"zoskales","bh-130":"ezana-of-aksum","bh-131":"kaleb-of-aksum","bh-125":"tenkamenin","bh-132":"moremi-ajasoro","bh-001":"sundiata","bh-002":"mansa-musa","bh-133":"oba-ewuare","bh-134":"sunni-ali-ber","bh-135":"askia-muhammad-i","bh-003":"afonso-i-of-kongo","bh-004":"queen-amina-of-zazzau","bh-005":"queen-nzinga","bh-006":"crispus-attucks","bh-007":"ayuba-suleiman-diallo","bh-008":"phillis-wheatley","bh-009":"olaudah-equiano","bh-010":"toussaint-louverture","bh-011":"benjamin-banneker","bh-012":"paul-cuffe","bh-013":"joshua-johnson","bh-136":"queen-nandi","bh-014":"shaka-zulu","bh-015":"elizabeth-freeman-mum-bett","bh-016":"richard-allen","bh-017":"nat-turner","bh-018":"james-forten","bh-019":"dred-scott","bh-137":"ranavalona-i","bh-024":"henry-box-brown","bh-020":"henry-highland-garnet","bh-021":"sojourner-truth","bh-022":"cathay-williams","bh-023":"frederick-douglass","bh-025":"edmonia-lewis","bh-026":"granville-t-woods","bh-027":"harriet-tubman","bh-028":"robert-smalls","bh-029":"booker-t-washington","bh-030":"alice-augusta-ball","bh-031":"madam-c-j-walker","bh-032":"p-b-s-pinchback","bh-138":"yaa-asantewaa","bh-140":"labotsibeni-mdluli","bh-033":"bessie-coleman","bh-141":"empress-zewditu","bh-034":"ida-b-wells","bh-035":"henry-ossawa-tanner","bh-036":"marcus-garvey","bh-037":"ernest-everett-just","bh-038":"george-washington-carver","bh-039":"doris-dorie-miller","bh-139":"queen-muhumuza","bh-040":"jack-johnson","bh-041":"carter-g-woodson","bh-043":"mary-church-terrell","bh-042":"alain-locke","bh-045":"mary-mcleod-bethune","bh-044":"matthew-p-henson","bh-046":"billie-holiday","bh-047":"zora-neale-hurston","bh-048":"richard-wright","bh-049":"patrice-lumumba","bh-052":"w-e-b-du-bois","bh-051":"garrett-morgan","bh-050":"medgar-evers","bh-053":"roger-arliner-young","bh-054":"sam-cooke","bh-055":"nat-king-cole","bh-056":"malcolm-x-el-hajj-malik-el-shabazz","bh-057":"dorothy-dandridge","bh-058":"langston-hughes","bh-059":"martin-luther-king-jr","bh-060":"fred-hampton","bh-061":"louis-armstrong","bh-063":"jackie-robinson","bh-062":"kwame-nkrumah","bh-064":"duke-ellington","bh-065":"haile-selassie-i","bh-066":"paul-robeson","bh-067":"fannie-lou-hamer","bh-068":"jomo-kenyatta","bh-069":"marjorie-lee-browne","bh-070":"jesse-owens","bh-071":"joe-louis","bh-072":"bob-marley","bh-073":"satchel-paige","bh-074":"marvin-gaye","bh-076":"vivien-thomas","bh-078":"james-baldwin","bh-077":"bayard-rustin","bh-079":"sugar-ray-robinson","bh-080":"huey-p-newton","bh-083":"marian-anderson","bh-081":"thurgood-marshall","bh-082":"arthur-ashe","bh-084":"wilma-rudolph","bh-085":"ella-fitzgerald","bh-086":"tupac-shakur","bh-087":"christopher-wallace-the-notorious-b-i-g","bh-088":"wilt-chamberlain","bh-089":"jacob-lawrence","bh-091":"benjamin-o-davis-jr","bh-090":"charity-adams-earley","bh-093":"althea-gibson","bh-092":"nina-simone","bh-094":"ray-charles","bh-096":"rosa-parks","bh-095":"shirley-chisholm","bh-097":"richard-pryor","bh-098":"james-brown","bh-099":"michael-jackson","bh-100":"david-blackwell","bh-075":"annie-easley","bh-101":"hazel-johnson-brown","bh-102":"nelson-mandela","bh-103":"maya-angelou","bh-105":"muhammad-ali","bh-104":"prince","bh-106":"aretha-franklin","bh-108":"toni-morrison","bh-107":"patricia-bath","bh-109":"katherine-johnson","bh-110":"john-lewis","bh-111":"george-carruthers","bh-113":"gloria-richardson","bh-112":"cicely-tyson","bh-115":"desmond-tutu","bh-114":"colin-powell","bh-117":"bill-russell","bh-118":"pele-edson-arantes-do-nascimento","bh-116":"sidney-poitier","bh-119":"jim-brown","bh-120":"james-earl-jones"};
const EXTRA_CREDIT_PREFIX="etp.hall.hero-extra.v1.";
const heroLessonSlugs=Object.values(HERO_LESSON_ROUTES);
function updateExtraCredit(){
 const score=$("hv-extra-credit");
 const lessonStatus=$("hv-lesson-credit-status");
 try{
  let total=0;
  for(const slug of heroLessonSlugs){
   if(localStorage.getItem(EXTRA_CREDIT_PREFIX+slug)==="1")total++;
  }
  if(score){
   score.querySelector("b").firstChild.nodeValue=String(total);
   score.querySelector("progress").value=total;
  }
  if(lessonStatus){
   const earned=localStorage.getItem(EXTRA_CREDIT_PREFIX+lessonStatus.dataset.slug)==="1";
   lessonStatus.textContent=earned?"✓ Extra credit earned for this lesson.":"Submit one complete answer in the full lesson to earn 1 extra credit.";
  }
 }catch{
  if(lessonStatus)lessonStatus.textContent="This browser is blocking storage for extra credit.";
 }
}
updateExtraCredit();
window.addEventListener("storage",event=>{
 if(event.key===null||event.key.startsWith(EXTRA_CREDIT_PREFIX))updateExtraCredit();
});
window.addEventListener("pageshow",updateExtraCredit);
window.addEventListener("focus",updateExtraCredit);
function renderEvidenceNotes(target,id){
 const section=mk("section","hv-evidence-notes");
 const label=mk("label","","Your evidence notes");
 const field=mk("textarea","hv-evidence-field");
 field.id="hv-evidence-"+id;
 field.rows=4;
 label.htmlFor=field.id;
 const status=mk("p","hv-evidence-status","Notes save in this browser.");
 status.id=field.id+"-status";
 field.setAttribute("aria-describedby",status.id);
 field.placeholder="What evidence supports your interpretation? What would you verify next?";
 const key="etp.hall.hero-note.v1."+id;
 try{field.value=localStorage.getItem(key)||"";}
 catch{status.textContent="This browser is blocking storage for your notes.";}
 field.addEventListener("input",()=>{
  try{
   if(field.value)localStorage.setItem(key,field.value);
   else localStorage.removeItem(key);
   status.textContent="Notes save in this browser.";
  }catch{
   status.textContent="This browser could not save your notes.";
  }
 });
 section.append(label,field,status);
 target.append(section);
}
function heroLessonUrl(id){
 const slug=HERO_LESSON_ROUTES[id];
 return slug?siteRoot+"lessons/black-history-heroes/"+encodeURIComponent(slug)+"/":null;
}
function renderBiography(target,profile){
 const start=mk("button","hv-btn hv-start-activity",earnedAlliances.has(profile.id)?"Review Bio Activity":"Start Bio Activity");
 start.type="button";
 start.addEventListener("click",()=>focusActivity(target.querySelector(".hv-alliance-heading")));
 target.append(start);
 const note=mk("p","hv-activity-save-note","A correct final answer adds 1 Alliance to your Ledger. Your activity step and earned awards save in this browser when storage is available.");
 target.append(note);
 const featured=featuredProfiles.get(profile.id);
 if(featured){featuredBioParagraphs(target,featured);}else{appendBioSection(target,"Life and historical context",profile.overview);
 appendBioSection(target,"Why this history matters",profile.significance);}
 const expanded=mk("section","hv-bio-section hv-bio-interpretation");
 expanded.append(mk("h3","","Reading history with care"));
 expanded.append(mk("p","","Historical biographies are built by comparing records, context, and interpretations. A person's influence is not limited to a single event, and later accounts can disagree about what happened or why."));
 expanded.append(mk("p","",profile.id.match(/^bh-1(?:2[1-9]|3[0-5])$/)?"For early historical and traditional accounts, the evidence may be incomplete. Reigns, legends, and approximate historical periods are not confirmed birth and death dates.":"As you read this account, distinguish documented actions from the interpretations that historians and later generations give them."));
 target.append(expanded);
 const inquiry=mk("section","hv-bio-inquiry");
 inquiry.append(mk("h3","","Optional reflection · Think like a historian"),mk("p","",profile.question));target.append(inquiry);
 renderAllianceActivity(target,profile);
 renderEvidenceNotes(target,profile.id);
 const sources=mk("section","hv-bio-sources");
 sources.append(mk("h3","","Sources and further research"));
 const details=mk("details","hv-bio-research-details"),summary=mk("summary","","Other historical references");details.append(summary);
 const listed=sourceMap.get(profile.id)||[];
 const featuredSources={
  "bh-027":[["National Park Service — Harriet Tubman","https://www.nps.gov/articles/harriet-tubman-and-the-underground-railroad.htm"],["National Archives — Harriet Tubman","https://www.archives.gov/research/african-americans/individuals/harriet-tubman"]],
  "bh-107":[["National Library of Medicine — Patricia Bath","https://www.nlm.nih.gov/exhibition/changing-the-face-of-medicine/physicians/biography_patricia-bath.html?id=item-25"]],
  "bh-109":[["NASA — Katherine Johnson Biography","https://www.nasa.gov/centers-and-facilities/langley/katherine-johnson-biography/"]]
 };
 for(const [label,url] of featuredSources[profile.id]||[])addResearchLink(details,label,url);
 for(const [i,url] of listed.entries())addResearchLink(details,"Figure research reference "+(i+1),url);
 addResearchLink(details,"Smithsonian — African American History","https://americanhistory.si.edu/explore/topics/african-american-history");
 addResearchLink(details,"Dictionary of African Biography — Harvard","https://hutchinscenter.fas.harvard.edu/DAB");
 details.append(mk("small","hv-bio-editor-note","These links are research resources, not a claim of completed individual scholarly verification."));
 sources.append(details);
 target.append(sources);
}
function openBioWithTimeWarp(args){
 if(reduceMotion()){openPreview(args);return}
 window.ETPTransitions?.clickSound?.("time");
 const old=document.getElementById("hv-bio-time-warp");if(old)old.remove();
 const warp=mk("div","hv-bio-time-warp");warp.id="hv-bio-time-warp";warp.setAttribute("aria-hidden","true");
 warp.append(mk("div","etp-fx etp-time"));document.body.append(warp);
 setTimeout(()=>{warp.remove();openPreview(args)},430);
}
function finishClose(){
 clearTimeout(closeTimer);closeTimer=null;overlay.hidden=true;
 overlay.classList.remove("hv-overlay-leaving");
 document.body.classList.remove("hv-demo-modal-open");
 window.scrollTo({top:lastHallScroll,behavior:"instant"});
 if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});
}
function closePreview(){
 if(overlay.hidden||overlay.classList.contains("hv-overlay-leaving"))return;
 if(reduceMotion()){finishClose();return}
 overlay.classList.add("hv-overlay-leaving");
 closeTimer=setTimeout(finishClose,260);
}
function openPreview({title,dates,description,file,kind="bio",profile=null,activity=null,questions=[],trigger=null}){
 clearTimeout(closeTimer);closeTimer=null;
 lastFocus=trigger||document.activeElement;
 lastHallScroll=scrollY;
 overlay.classList.remove("hv-overlay-leaving");
 overlay.dataset.kind=kind;
 $("hv-demo-name").textContent=title;
 $("hv-demo-dates").textContent=dates;
 $("hv-demo-desc").textContent=kind==="bio"&&profile?"Explore the life, historical context, evidence, and interpretations behind this figure’s legacy. Then follow a branching investigation to test your understanding.":description;
 const tag=overlay.querySelector(".hv-demo-dialog .hv-tag");
 if(tag)tag.textContent=kind==="bio"?"Historical Biography · Hall of Legends":kind==="era"?"Era Challenge · Seal":"Legacy Credit Challenge";
 const img=$("hv-demo-image");
 if(img){img.hidden=!file;if(file){img.src=siteRoot+"assets/hall-of-legends/portraits/"+file;img.alt="Illustrated portrait of "+title;img.onerror=()=>{img.hidden=true}}}
 const info=$("hv-demo-activity");
 if(info){
  info.replaceChildren();
  if(kind==="bio"&&profile){renderBiography(info,profile);}
  else if(activity){renderChallenge(info,activity,questions);}
  else{info.append(mk("p","","This biography is under review."));}
 }
 const extra=$("hv-optional-lesson");
 extra.replaceChildren();
 const lesson=profile&&heroLessonUrl(profile.id);
 extra.hidden=!lesson;
 if(lesson){
  extra.append(mk("p","","Optional · Explore more about this hero for extra credit"));
  const link=mk("a","hv-btn hv-full-lesson-button",title+" full lesson");
  link.href=lesson;
  link.target="_blank";
  link.rel="noopener noreferrer";
  link.setAttribute("aria-label",title+" full lesson (opens in a new tab)");
  const status=mk("p","hv-lesson-credit-status");
  status.id="hv-lesson-credit-status";
  status.dataset.slug=HERO_LESSON_ROUTES[profile.id];
  status.setAttribute("role","status");
  extra.append(link,status);
  updateExtraCredit();
 }
 overlay.hidden=false;
 overlay.querySelector(".hv-demo-dialog").scrollTop=0;
 document.body.classList.add("hv-demo-modal-open");
 $("hv-demo-close").focus();
}
for(const id of ["hv-demo-close","hv-demo-back"])$(id).addEventListener("click",closePreview);
overlay.addEventListener("click",e=>{if(e.target===overlay)closePreview()});
document.addEventListener("keydown",e=>{
 if(overlay.hidden)return;
 if(e.key==="Escape"){e.preventDefault();closePreview();return}
 if(e.key!=="Tab")return;
 const list=[...overlay.querySelectorAll("button:not([disabled]),a[href],summary")].filter(el=>el.getClientRects().length);
 if(!list.length)return;
 if(e.shiftKey&&document.activeElement===list[0]){e.preventDefault();list.at(-1).focus()}
 else if(!e.shiftKey&&document.activeElement===list.at(-1)){e.preventDefault();list[0].focus()}
});
function figureDates(f){
 const life=String(f.lifespan_or_period||"").trim();
 const death=String(f.display_date||"").trim();
 // Modern biographical ranges represent birth and death years, unlike ancient reigns.
 const match=life.match(/^(c\\.\\s*)?(\\d{3,4})\\s*[–-]\\s*(c\\.\\s*)?(\\d{3,4})(?=\\s|$|·)/);
 if(match && !/reign|regency|service|term/i.test(life)){
  return "Born "+(match[1]||"")+match[2]+" · Died "+(match[3]||"")+match[4];
 }
 if(/^Born\\s/i.test(life)){
  return life+(death&&!life.includes(death)?" · "+death:"");
 }
 if(life && death && life!==death)return life+" · "+death;
 return life||death||"Dates not established";
}
function person(f,slot){
 const c=mk("article","hv-person hv-person--"+f.side),
       unit=mk("div","hv-frame-unit"),
       face=mk("button","hv-portrait-button"),
       name=mk("b","hv-person-name",f.name),
       date=mk("small","hv-person-date",figureDates(f)),
       bio=mk("button","hv-bio-link","Bio Activity");
 c.dataset.figureId=f.id;if(f.id==="bh-121")c.id="hv-queen-start";
 c.style.setProperty("--bottom",slot.bottom_px+"px");
 face.type="button";face.setAttribute("aria-label","Highlight portrait of "+f.name);face.setAttribute("aria-pressed","false");
 const img=mk("img","hv-image");
 img.src=siteRoot+"assets/hall-of-legends/portraits/"+f.source_artwork;
 img.loading="lazy";img.decoding="async";img.alt="Illustrated portrait of "+f.name;
 img.onerror=()=>{img.replaceWith(mk("span","hv-avatar","◈"))};
 face.append(img);
 face.addEventListener("click",()=>{
  const active=!c.classList.contains("hv-person--active");
  document.querySelectorAll(".hv-person--active").forEach(el=>{el.classList.remove("hv-person--active");el.querySelector(".hv-portrait-button")?.setAttribute("aria-pressed","false")});
  if(active){c.classList.add("hv-person--active");face.setAttribute("aria-pressed","true")}
 });
 bio.type="button";bio.setAttribute("aria-label","Open biography activity for "+f.name);
 bio.addEventListener("click",()=>{
  const profile=profileMap.get(f.id);
  openBioWithTimeWarp({
   title:f.name,dates:figureDates(f),
   description:profile?.overview||"This biography is undergoing individual historical source review.",
   file:f.source_artwork,kind:"bio",profile,trigger:bio
  });
 });
 unit.append(face,name,date,bio);c.append(unit);return c;
}
function makeMarker(sc,slot,meta){
 const isEra=slot.type==="era",kind=isEra?"era":"legacy";
 const b=mk("button","hv-floor-marker hv-floor-marker--"+kind+" hv-floor-marker--"+slot.lane);
 b.type="button";b.style.bottom=slot.bottom_px+"px";b.dataset.challengeId=slot.id;
 b.append(mk("span","hv-marker-title",isEra?"Era Challenge":slot.title));
 b.append(mk("span","hv-marker-reward",isEra?"Era Seal "+slot.seal_number:"+5 Legacy Credits"));
 b.setAttribute("aria-label",isEra?"Era Challenge, Seal "+slot.seal_number:slot.title+", five Legacy Credits");
 b.addEventListener("click",()=>openPreview({
  title:isEra?"Era Challenge — "+sc.title:slot.title,
  dates:isEra?"Chapter "+sc.id+" · Era Seal "+slot.seal_number:"Chapter "+sc.id+" · 5 Legacy Credits",
  description:isEra?"Review the people and turning points you encountered on the way to this marker. Answer all three questions correctly to earn 1 Era Seal.":meta.description+" Answer correctly to earn 5 Legacy Credits.",
  kind,activity:meta,questions:meta.questions,trigger:b
 }));
 return b;
}
function scene(sc,geo,activityMap){
 const s=mk("section","hv-scene hv-chronology");
 s.setAttribute("aria-label",sc.title);s.dataset.chapter=sc.id;
 for(const [prop,val] of [["--h-sky",sc.palette.sky],["--h-wall",sc.palette.walls],["--h-ground",sc.palette.ground]])s.style.setProperty(prop,val);
 const light=mk("div","hv-vignette");light.setAttribute("aria-hidden","true");s.append(light);
 const head=mk("header","hv-head");
 const line=mk("div","hv-title-row");
 const heading=mk("h2","",sc.title);
 if(sc.id===1){head.id="hv-ancient-courts";heading.tabIndex=-1;}
 line.append(heading);
 const direction=mk("span","hv-chapter-up","↑");direction.setAttribute("aria-hidden","true");line.append(direction);head.append(line);
 const stops=mk("div","hv-stops");
 if(sc.id===12)stops.append(mk("h2","hv-hall-end","You’ve reached the end"));
 const baseSpace=sc.id===1?84:0;
 stops.style.height=(geo.scene_height_px+baseSpace)+"px";
 const figures=new Map(sc.portraits.map(f=>[f.id,f]));
 for(const placement of geo.slots){
  const slot=baseSpace?{...placement,bottom_px:placement.bottom_px+baseSpace}:placement;
  if(slot.type==="portrait"){
   const f=figures.get(slot.id);
   if(!f)throw Error("Unmapped portrait "+slot.id);
   stops.append(person(f,slot));
  }else{
   const meta=activityMap.get(slot.id);
   if(!meta)throw Error("Unmapped activity "+slot.id);
   stops.append(makeMarker(sc,slot,meta));
  }
 }
 if(sc.id===1){
  stops.append(head);
  s.append(stops);
 }else{
  s.append(stops,head);
 }
 return s;
}
function activateMarkerGlow(){
 const markers=[...container.querySelectorAll(".hv-floor-marker")];
 if(!("IntersectionObserver" in window)){markers.forEach(m=>m.classList.add("hv-marker--arrived"));return}
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries){if(e.isIntersecting){e.target.classList.add("hv-marker--arrived");observer.unobserve(e.target)}}
 },{threshold:.3,rootMargin:"-10% 0px -10% 0px"});
 markers.forEach(m=>observer.observe(m));
}
const enterHall=$("hv-enter-hall");
function enterAtAncientCourts(){
 const section=$("hv-ancient-courts");
 if(!section)return false;
 section.querySelector("h2").focus({preventScroll:true});
 const destination=$("hv-entrance-destination");
 destination.querySelector("details").open=false;
 destination.scrollIntoView({behavior:"instant",block:"end"});
 return true;
}
const spiral=$("hv-hall-spiral"), spiralSound=$("hv-spiral-sound");
let entranceRequested=false;
function enterThroughSpiral(){
 if(!spiral.hidden)return;
 if(!$("hv-ancient-courts")){
  entranceRequested=true;
  return;
 }
 if(reduceMotion()){
  enterAtAncientCourts();
  return;
 }
 spiral.hidden=false;
 spiralSound.currentTime=0;
 spiralSound.play().catch(()=>{});
 enterHall.setAttribute("aria-disabled","true");
 setTimeout(enterAtAncientCourts,850);
 setTimeout(()=>{
  spiral.hidden=true;
  enterHall.removeAttribute("aria-disabled");
 },1750);
}
enterHall.addEventListener("click",event=>{
 if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 if(enterHall.hash==="#hv-journey")return;
 event.preventDefault();
 enterThroughSpiral();
});
document.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>{
 const mode=b.getAttribute("data-mode");document.body.classList.toggle("hv-mobile",mode==="mobile");
 document.querySelectorAll("[data-mode]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
}));
const getJson=url=>fetch(url).then(r=>{if(!r.ok)throw Error("Hall resource unavailable: "+url);return r.json()});
Promise.all([
 getJson(hallData+"death-chronology.json?v=20261103-hall-v9"),
 getJson(hallData+"gallery-geometry.json?v=20261104-start-floor-v1"),
 getJson(hallData+"activity-placement.json?v=20261103-hall-v9"),
 getJson(hallData+"biographies-01.json?v=20261104-bios-v1"),
 getJson(hallData+"biographies-02.json?v=20261104-bios-v1"),
 getJson(hallData+"biographies-03.json?v=20261104-bios-v1"),
 getJson(hallData+"phase1-catalog.json?v=20261104-bios-v1"),
 getJson(hallData+"alliance-activities.json?v=20261104-alliance-v2"),
 getJson(hallData+"harriet-tubman-feature.json?v=20261104-color-branch-v1")
]).then(([data,geometry,activities,biographies1,biographies2,biographies3,catalog,alliances,harrietFeature])=>{
 const profiles=[...biographies1.entries,...biographies2.entries,...biographies3.entries];
 const expectedIds=new Set(data.scenes.flatMap(sc=>sc.portraits.map(f=>f.id)));
 if(profiles.length!==141||new Set(profiles.map(p=>p.id)).size!==141||
   profiles.some(p=>!expectedIds.has(p.id)||!p.overview||!p.significance||!p.question))
   throw Error("Hall biographies missing, duplicated or incomplete");
 if(alliances.entries.length!==141||new Set(alliances.entries.map(q=>q.id)).size!==141||
    alliances.entries.some(q=>!expectedIds.has(q.id)||!Array.isArray(q.options)||q.options.length!==4||
    new Set(q.options).size!==4||!Number.isInteger(q.correct)||q.correct<0||q.correct>3||!q.explanation))
    throw Error("Alliance activity question bank incomplete or malformed");
 allianceMap=new Map(alliances.entries.map(q=>[q.id,q]));
 if(harrietFeature.figure_id!=="bh-027"||harrietFeature.scenarios.length!==3||harrietFeature.biography.length<4||harrietFeature.scenarios.some(q=>q.choices.length!==3))throw Error("Harriet historical feature invalid");
 featuredProfiles.set(harrietFeature.figure_id,harrietFeature);
 restoreAlliances(expectedIds);
 profileMap=new Map(profiles.map(p=>[p.id,p]));
 sourceMap=new Map(catalog.figures.map(f=>[f.id,(f.date_sources||[]).filter(u=>
  /^https:\/\//.test(u)&&
  /^https:\/\/(?:[^/]+\.)?(?:si\.edu|metmuseum\.org|nm\.cz|libretexts\.org|ebsco\.com|dacb\.org|dw\.com|oup\.com|cambridge\.org|presidentiallibrary\.go\.ke)(?:\/|$)/i.test(u)
 )]));
 const scs=data.scenes,gs=geometry.scenes;
 if(scs.length!==12||gs.length!==12||scs.reduce((n,s)=>n+s.figure_count,0)!==141||
    activities.legacy_activities.length!==20||activities.era_challenges.length!==8||
    activities.legacy_activities.reduce((n,x)=>n+x.credits,0)!==100)
  throw Error("Hall activity and portrait totals do not match");
 const slots=gs.flatMap(g=>g.slots);
 if(slots.filter(x=>x.type==="portrait").length!==141||slots.filter(x=>x.type==="legacy").length!==20||
    slots.filter(x=>x.type==="era").length!==8)throw Error("Hall placement geometry incomplete");
 const legacyQuestions=window.ETPHallLegacyQuestions;
 if(legacyQuestions?.length!==activities.legacy_activities.length)throw Error("Legacy question bank incomplete");
 let previousEraChapter=0;
 const eraActivities=activities.era_challenges.map(activity=>{
  const covered=alliances.entries.filter(q=>q.chapter>previousEraChapter&&q.chapter<=activity.chapter);
  previousEraChapter=activity.chapter;
  return {...activity,questions:[covered[0],covered[Math.floor(covered.length/2)],covered.at(-1)]};
 });
 challengeCatalog=new Map([
  ...activities.legacy_activities.map((activity,i)=>[activity.id,{...activity,questions:[legacyQuestions[i]]}]),
  ...eraActivities.map(activity=>[activity.id,activity])
 ]);
 restoreChallenges();
 const map=challengeCatalog;
 const refs=$("hv-references-list");refs.replaceChildren();
 const citationLabels={
  "https://www.unesco.org/en/general-history-africa":["UNESCO","General history of Africa"],
  "https://nmaahc.si.edu/":["Smithsonian Institution","National Museum of African American History and Culture"],
  "https://whc.unesco.org/en/list/1336/":["UNESCO World Heritage Centre","Archaeological sites of the island of Meroe"],
  "https://whc.unesco.org/en/list/15/":["UNESCO World Heritage Centre","Aksum"]
 };
 const references=[...data.reference_sources].sort((a,b)=>(citationLabels[a.url]||[a.label]).join(" ").localeCompare((citationLabels[b.url]||[b.label]).join(" ")));
 for(const item of references){
  const li=mk("li",""),link=mk("a","hv-source");
  const citation=citationLabels[item.url];
  if(citation)link.append(citation[0]+". (n.d.). ",mk("cite","",citation[1]),".");
  else link.textContent=item.label;
  link.href=item.url;link.target="_blank";link.rel="noopener noreferrer";
  li.append(link);refs.append(li);
 }
 container.replaceChildren();
 for(let i=scs.length-1;i>=0;i--){
  if(scs[i].id!==gs[i].id)throw Error("Chapter layout mismatch");
  container.append(scene(scs[i],gs[i],map));
 }
 activateMarkerGlow();
 updateAllianceDisplays();
 document.dispatchEvent(new CustomEvent("etp-hall-ready"));
 if(entranceRequested)enterThroughSpiral();
}).catch(e=>{
 container.replaceChildren(mk("div","hv-explainer","The Hall is temporarily unavailable. Please try reloading this page."));
 enterHall.href="#hv-journey";
 console.error(e);
});
})();
