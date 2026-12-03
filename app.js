"use strict";
const {exercises,sessions,profiles}=window.FITNESS;
const core=window.FitnessCore;
const $=id=>document.getElementById(id);
const storageKey="daily-fitness-v1";
let state={profile:profiles[0].id,logs:{}};
let storageOK=true;
try{
  const raw=localStorage.getItem(storageKey);
  if(raw){
    const saved=JSON.parse(raw);
    if(saved&&saved.logs&&typeof saved.logs==="object")state=saved;
  }
}catch{storageOK=false;}
if(!profiles.some(p=>p.id===state.profile))state.profile=profiles[0].id;
let selected=core.dateKey();
let lastToday=selected;
const profile=()=>profiles.find(p=>p.id===state.profile);
const logs=()=>state.logs[state.profile]||(state.logs[state.profile]={});
function save(){
  try{localStorage.setItem(storageKey,JSON.stringify(state));}
  catch{storageOK=false;}
  $("storageWarning").textContent=storageOK?"":"Browser storage is unavailable. Logs may be lost when this page closes. Export a backup.";
}
function shift(key,n){
  const d=new Date(key+"T12:00:00");
  d.setDate(d.getDate()+n);
  return core.dateKey(d);
}
function fmt(key,opts){return new Date(key+"T12:00:00").toLocaleDateString("en-GB",opts);}
function escapeHTML(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function planned(key=selected){return core.sessionFor(profile(),key);}
function record(create=false){
  if(!logs()[selected]&&create)logs()[selected]={planned:planned(),session:planned(),entries:{},nextDayPain:""};
  return logs()[selected];
}
function activeSession(){return record()?.session||planned();}
function targetFor(id){
  const entry=record()?.entries?.[id];
  if(entry?.target)return entry.target;
  return core.nextTarget(exercises[id],core.latest(logs(),selected,id));
}
function ensureEntry(id){
  const target=targetFor(id);
  const day=record(true);
  return day.entries[id]||(day.entries[id]={done:false,target,reps:"",weight:"",difficulty:"",pain:""});
}
function targetText(t,ex){
  const amount=t.sets===1?t.reps:t.sets+" × "+t.reps;
  return amount+" "+ex[4]+(t.weight>0?" · +"+t.weight+" kg":"");
}
function updateSummary(){
  const s=sessions[activeSession()];
  const day=record();
  const done=s.ids.filter(id=>day?.entries?.[id]?.done).length;
  const pct=100*done/s.ids.length;
  const caution=core.previousPain(logs(),selected)||day?.nextDayPain==="worse"||s.ids.some(id=>["stop","worse"].includes(day?.entries?.[id]?.pain));
  $("session").innerHTML='<span class="tag">'+(activeSession()===planned()?"Scheduled session":"Recovery alternative")+'</span><h2>'+escapeHTML(s.name)+'</h2><p class="instructions">'+escapeHTML(s.note)+'</p><div class="line"><strong>'+done+' / '+s.ids.length+' completed</strong><small>Up to '+s.minutes+' min</small></div><div class="bar" role="progressbar" aria-label="Exercises completed" aria-valuenow="'+done+'" aria-valuemax="'+s.ids.length+'" aria-valuemin="0"><div style="width:'+pct+'%"></div></div>'+(caution?'<div class="warning">Pain or worsening symptoms logged. Do not push through pain. Consider rest or gentle recovery; seek advice if symptoms persist.</div>':'')+(activeSession()===planned()?'<div class="actions"><button id="recover">Use gentle recovery instead</button></div>':'<div class="actions"><button id="recover">Return to scheduled session</button></div>');
  $("recover").onclick=()=>{
    const d=record(true);
    d.session=d.session===planned()?profile().recovery:planned();
    save();render();
  };
}
function options(items,current){return items.map(([v,l])=>'<option value="'+escapeHTML(v)+'"'+(current===v?' selected':'')+'>'+escapeHTML(l)+'</option>').join("");}
const difficultyOptions=[["","Not logged"],["easy","Too easy"],["good","Good"],["hard","Too hard"]];
const painOptions=[["","Not assessed"],["none","None"],["mild","Mild, manageable"],["worse","Increasing / aggravated"],["stop","Sharp / unmanageable"]];
function renderExercises(){
  const s=sessions[activeSession()];
  $("exercises").innerHTML=s.ids.map(id=>{
    const ex=exercises[id],t=targetFor(id),entry=record()?.entries?.[id]||{};
    const timed=ex[4].includes("min")||ex[4].includes("sec");
    const label=timed?(ex[4].includes("min")?"Minutes completed":"Seconds per side"):"Reps per set (lowest)";
    return '<article class="exercise'+(entry.done?' done':'')+'" data-id="'+id+'"><div class="checkline"><input type="checkbox" id="done-'+id+'" data-field="done" '+(entry.done?'checked':'')+'><label for="done-'+id+'"><h3>'+escapeHTML(ex[0])+'</h3><div class="target">'+escapeHTML(targetText(t,ex))+'</div></label></div><p class="instructions">'+escapeHTML(ex[6])+'</p><div class="grid"><label>'+label+'<input type="number" min="0" step="1" inputmode="numeric" data-field="reps" placeholder="'+t.reps+'" value="'+escapeHTML(entry.reps)+'"></label>'+(!timed?'<label>Added weight (kg)<input type="number" min="0" step="any" inputmode="decimal" data-field="weight" placeholder="'+t.weight+'" value="'+escapeHTML(entry.weight)+'"></label>':'')+'<label>Difficulty<select data-field="difficulty">'+options(difficultyOptions,entry.difficulty||"")+'</select></label><label>Pain<select data-field="pain">'+options(painOptions,entry.pain||"")+'</select></label></div><p class="note">'+escapeHTML(t.note)+'</p></article>';
  }).join("");
  $("exercises").querySelectorAll("[data-field]").forEach(el=>{
    const id=el.closest("article").dataset.id,field=el.dataset.field;
    const handle=()=>{
      const entry=ensureEntry(id);
      if(el.type==="number"&&!el.validity.valid)return;
      entry[field]=el.type==="checkbox"?el.checked:el.value;
      if(field==="done"&&entry.done)entry.completedAt=new Date().toISOString();
      if(field==="done"&&!entry.done)delete entry.completedAt;
      if(field==="pain"&&["stop","worse"].includes(entry.pain)){
        entry.done=false;
        delete entry.completedAt;
        el.closest("article").querySelector('[data-field="done"]').checked=false;
      }
      if(field==="done"&&entry.done&&["stop","worse"].includes(entry.pain)){
        entry.done=false;el.checked=false;delete entry.completedAt;
      }
      el.closest("article").classList.toggle("done",entry.done);
      save();updateSummary();renderWeek();renderHistory();
    };
    el.addEventListener(el.type==="number"?"input":"change",handle);
  });
}
function renderWeek(){
  const monday=shift(selected,-((new Date(selected+"T12:00:00").getDay()+6)%7));
  const today=core.dateKey();
  $("week").innerHTML=Array.from({length:7},(_,i)=>{
    const k=shift(monday,i),day=logs()[k],session=sessions[day?.session||planned(k)];
    const count=session.ids.filter(id=>day?.entries?.[id]?.done).length;
    return '<button data-date="'+k+'" class="'+(k===selected?"current ":"")+(count===session.ids.length?"completed":"")+'" '+(k>today?"disabled":"")+' aria-label="'+escapeHTML(fmt(k,{weekday:"long",day:"numeric",month:"long"})+", "+session.name)+'">'+fmt(k,{weekday:"short"})+'<span>'+k.slice(-2)+(count===session.ids.length?" ✓":"")+'</span></button>';
  }).join("");
  $("week").querySelectorAll("button").forEach(b=>b.onclick=()=>{selected=b.dataset.date;render();});
}
function renderHistory(){
  const days=Object.keys(logs()).sort().reverse().slice(0,14);
  $("history").innerHTML=days.length?days.map(k=>{
    const day=logs()[k],s=sessions[day.session]||sessions[planned(k)];
    const count=s.ids.filter(id=>day.entries?.[id]?.done).length;
    return '<div class="historyrow"><button data-history="'+k+'">'+escapeHTML(fmt(k,{day:"numeric",month:"short"}))+'</button><div class="stack" style="text-align:right"><strong>'+escapeHTML(s.name)+'</strong><small>'+count+' / '+s.ids.length+' exercises</small></div></div>';
  }).join(""):'<p class="empty">No workouts logged yet.</p>';
  $("history").querySelectorAll("[data-history]").forEach(b=>b.onclick=()=>{selected=b.dataset.history;render();window.scrollTo(0,0);});
}
function render(){
  const today=core.dateKey();
  $("dateLabel").textContent=(selected===today?"Today · ":"")+fmt(selected,{weekday:"short",day:"numeric",month:"short",year:"numeric"});
  $("next").disabled=selected>=today;
  $("today").disabled=selected===today;
  $("profile").value=state.profile;
  $("nextDay").value=record()?.nextDayPain||"";
  updateSummary();renderWeek();renderExercises();renderHistory();save();
}
$("profile").innerHTML=profiles.map(p=>'<option value="'+escapeHTML(p.id)+'">'+escapeHTML(p.name)+'</option>').join("");
$("profile").onchange=()=>{state.profile=$("profile").value;selected=core.dateKey();save();render();};
$("prev").onclick=()=>{selected=shift(selected,-1);render();};
$("next").onclick=()=>{if(selected<core.dateKey()){selected=shift(selected,1);render();}};
$("today").onclick=()=>{selected=core.dateKey();render();};
$("nextDay").onchange=()=>{record(true).nextDayPain=$("nextDay").value;save();updateSummary();renderHistory();};
$("export").onclick=()=>{
  const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="daily-fitness-"+core.dateKey()+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
function checkDate(){
  const now=core.dateKey();
  if(now!==lastToday){if(selected===lastToday)selected=now;lastToday=now;render();}
}
setInterval(checkDate,30000);window.addEventListener("focus",checkDate);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)checkDate();});
render();
if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});
