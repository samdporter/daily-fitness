/* Pure date, programme and progression logic; also usable from Node for tests. */
(function(root){
  "use strict";
  const dayMs=86400000;
  const mod=(a,b)=>((a%b)+b)%b;
  function dateKey(d=new Date()){
    return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
  }
  function dayNumber(key){return Date.parse(key+"T00:00:00Z")/dayMs;}
  function sessionFor(profile,key){
    const offset=dayNumber(key)-dayNumber(profile.anchor);
    return profile.weeks[mod(Math.floor(offset/7),profile.weeks.length)][mod(offset,7)];
  }
  function initial(ex){return {reps:ex[2],weight:0,sets:ex[1],note:"Starting target"};}
  function latest(history,key,id){
    for(const date of Object.keys(history).filter(d=>d<key).sort().reverse()){
      const entry=history[date].entries?.[id];
      if(entry?.done || entry?.pain==="stop" || entry?.pain==="worse")return history[date].nextDayPain==="worse"?{...entry,pain:"worse"}:entry;
    }
    return null;
  }
  function nextTarget(ex,previous){
    const base=initial(ex);
    if(!previous)return base;
    const t=previous.target||base;
    const result={reps:t.reps,weight:t.weight,sets:t.sets,note:"Repeat previous target"};
    if(previous.pain==="stop"||previous.pain==="worse"){
      return {...result,sets:Math.max(1,t.sets-1),reps:Math.max(1,Math.floor(t.reps*.75)),weight:Math.max(0,t.weight*.5),note:"Pain reported: skip if symptoms persist; reduced target only if comfortable."};
    }
    if(previous.pain!=="none")return {...result,note:"No increase while discomfort or pain is unassessed."};
    if(!ex[5])return {...base,note:"Fixed conservative target; no automatic progression."};
    const actual=Number(previous.reps);
    const hasReps=previous.reps!==""&&previous.reps!=null&&Number.isFinite(actual)&&actual>=0;
    const w=Number(previous.weight);
    if(previous.weight!==""&&previous.weight!=null&&Number.isFinite(w)&&w>=0)result.weight=w;
    if(previous.difficulty==="hard"||(hasReps&&actual<t.reps)){
      return {...result,reps:Math.max(1,Math.min(t.reps-1,hasReps?actual:t.reps-1)),note:"Previous target was too hard; reduce repetitions."};
    }
    if(previous.difficulty==="easy"&&hasReps&&actual>=t.reps){
      if(t.reps<ex[3])return {...result,reps:Math.min(ex[3],t.reps+1),note:"Easy and pain-free: add one repetition per set."};
      if(result.weight>0)return {...result,reps:ex[2],weight:Math.round((result.weight+0.5)*100)/100,note:"Optional +0.5 kg, only if safe and available; otherwise repeat."};
      return {...result,note:"At upper rep target: repeat or choose a slightly harder variation when ready."};
    }
    return result;
  }
  function previousPain(history,key){
    const day=Object.keys(history).filter(d=>d<key).sort().reverse()[0];
    if(!day||dayNumber(key)-dayNumber(day)>2)return false;
    return Object.values(history[day].entries||{}).some(e=>e.pain==="stop"||e.pain==="worse")||history[day].nextDayPain==="worse";
  }
  const api={dateKey,dayNumber,sessionFor,initial,latest,nextTarget,previousPain};
  if(typeof module!=="undefined")module.exports=api;else root.FitnessCore=api;
})(globalThis);
