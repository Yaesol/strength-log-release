// Log Sync v1.4 — Scriptable, local-only
const fm=FileManager.local(), root=fm.documentsDirectory();
const path=fm.joinPath(root,'strength-log-v1.json');
const adapters={strength:{path,apply(db,r){
 const x=r.data; if(!x||typeof x!=='object'||Array.isArray(x))throw Error('data 형식 오류');
 if(typeof x.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(x.date)||!Number.isFinite(Date.parse(x.date))||new Date(x.date).toISOString().slice(0,10)!==x.date)throw Error('날짜 오류');
 const key={workout:'workouts',recovery:'recovery',coaching:'coaching',nutrition:'nutrition',daily:'daily',bodyweight:'bodyweights'}[r.type];
 if(['nutrition','daily','bodyweight'].includes(r.type)&&db[key]===undefined)db[key]=[];
 if(!['workout','recovery','coaching','nutrition','daily','bodyweight'].includes(r.type)||!Array.isArray(db[key]))throw Error('지원하지 않는 기록 종류');
 let v={date:x.date};
 if(r.type==='workout'){
 if(typeof x.exercise!=='string'||!x.exercise.trim()||!['PT','개인'].includes(x.type))throw Error('운동명/구분 오류');
 Object.assign(v,{exercise:x.exercise.trim(),type:x.type});
 if(x.minutes!==undefined){if(!Number.isFinite(x.minutes)||x.minutes<=0)throw Error('유산소 시간 오류');v.minutes=x.minutes;}
 else {if(!Number.isFinite(x.weight)||x.weight<0||!Number.isInteger(x.reps)||x.reps<1||!Number.isInteger(x.sets)||x.sets<1)throw Error('중량/반복/세트 오류');Object.assign(v,{weight:x.weight,reps:x.reps,sets:x.sets});}
 if(typeof x.note==='string'&&x.note.trim())v.note=x.note;
 }else if(r.type==='bodyweight'){if(!Number.isFinite(x.weight)||x.weight<=0||x.weight>500)throw Error('공복 체중 오류: weight는 0 초과 500 이하 kg 숫자');v.weight=x.weight;}else if(r.type==='nutrition'){if(!['아침','점심','저녁','간식'].includes(x.meal)||typeof x.food!=='string'||!x.food.trim())throw Error('식단 오류');Object.assign(v,{meal:x.meal,food:x.food.trim()});}else if(r.type==='daily'){if(!['rest','training','unknown'].includes(x.status)||!['','양호','피곤함','매우 피곤함'].includes(x.fatigue??''))throw Error('컨디션 오류');Object.assign(v,{status:x.status,fatigue:x.fatigue??''});if(x.soreness!==undefined){if(!Number.isInteger(x.soreness)||x.soreness<0||x.soreness>10)throw Error('근육통 오류');v.soreness=x.soreness;}}else{if(typeof x.note!=='string'||!x.note.trim())throw Error('메모 오류');v.note=x.note;}
 const a=db[key];const same=y=>Object.keys(v).every(k=>y[k]===v[k])&&Object.keys(y).filter(k=>k!=='id'&&!(k==='note'&&!y[k])).every(k=>k in v);
 const i=a.findIndex(y=>y.id===r.id);if(i>=0){if(same(a[i]))return 'skip';a[i]={...v,id:r.id};return 'update';}
 if(['daily','nutrition','bodyweight'].includes(r.type)){const n=a.findIndex(y=>y.date===v.date&&(r.type!=='nutrition'||y.meal===v.meal));if(n>=0){a[n]={...v,id:r.id};return 'update';}}
 const j=a.findIndex(y=>!y.id&&same(y));if(j>=0){a[j].id=r.id;return 'link';}a.push({...v,id:r.id});return 'add';
}}};
async function alert(title,message){const a=new Alert();a.title=title;a.message=message;a.addAction('확인');await a.presentAlert();}
function voicePacket(input,now=new Date()){
 const date=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
 const source=input.trim().replace(/^(오늘\s*)/,'');
 const re=/(공복\s*(?:몸무게|체중)|몸무게|체중|아침|점심|저녁|간식|회복(?:\s*상태)?|근육통)(?:은|는|에|으로|이|가)?\s*[:：]?\s*/g;
 const matches=[...source.matchAll(re)],records=[],seen=new Set();
 if(!matches.length||source.slice(0,matches[0].index).trim())throw Error('기록 항목을 먼저 말해주세요. 예: 공복 체중 49.2, 아침은 머핀');
 function add(type,key,data){if(seen.has(key))throw Error('같은 항목이 두 번 나왔습니다: '+key);seen.add(key);records.push({target:'strength',type,operation:'upsert',id:date+'-voice-'+key,data:{date,...data}});}
 for(let i=0;i<matches.length;i++){
 const m=matches[i],key=m[1],value=source.slice(m.index+m[0].length,matches[i+1]?.index??source.length).trim().replace(/[\s,，;.!。]+$/,'').trim();
 if(!value)throw Error('내용이 비어 있습니다: '+key);
 if(/체중|몸무게/.test(key)){
 const w=/^(\d+(?:\.\d+)?)\s*(?:kg|킬로그램|킬로|키로그램|키로)?\s*(?:이야|였어|입니다|이에요|이었어)?$/i.exec(value);
 if(!w)throw Error('체중을 숫자로 말해주세요.');
 add('bodyweight','체중',{weight:Number(w[1])});
 }else if(['아침','점심','저녁','간식'].includes(key)){
 if(/(?:휴식|운동\s*(?:했|안|기록)|공복|몸무게|체중)/.test(value))throw Error('식단과 다른 기록을 구분해서 말해주세요.');
 add('nutrition',key,{meal:key,food:value.replace(/\s*(?:먹었어|먹었어요|먹었습니다|먹음)$/,'').trim()});
 }else{add('recovery','회복',{note:key==='근육통'?'근육통: '+value:value});}
 }
 return {protocol:'logsync',version:'1.0',transaction_id:'voice-'+Date.now(),records};
}
const direct=args.shortcutParameter!==null&&args.shortcutParameter!==undefined;
function report(message){Script.setShortcutOutput(message);}
async function main(){
 const raw=direct?args.shortcutParameter:Pasteboard.pasteString();if(!raw)throw Error('먼저 ChatGPT의 JSON을 복사하세요.');
 const p=direct&&typeof raw==='string'&&!raw.trim().startsWith('{')?voicePacket(raw):typeof raw==='object'?raw:JSON.parse(raw.trim().replace(/^```(?:json)?\s*|\s*```$/g,''));
 if(p.protocol!=='logsync'||p.version!=='1.0'||typeof p.transaction_id!=='string'||!p.transaction_id.trim()||!Array.isArray(p.records)||!p.records.length||p.records.length>500)throw Error('Log Sync 프로토콜 오류');
 const staged=new Map(),counts={add:0,update:0,link:0,skip:0},ids=new Set();
 for(const r of p.records){if(!r||!Object.prototype.hasOwnProperty.call(adapters,r.target)||r.operation!=='upsert'||typeof r.id!=='string'||!r.id.trim())throw Error('지원하지 않는 대상/작업/ID');const k=r.target+':'+r.id;if(ids.has(k))throw Error('패킷 내 중복 ID');ids.add(k);const ad=adapters[r.target];if(!staged.has(r.target)){if(!fm.fileExists(ad.path))throw Error('대상 앱을 먼저 실행하세요.');const original=fm.readString(ad.path);staged.set(r.target,{ad,original,db:JSON.parse(original)});}try{counts[ad.apply(staged.get(r.target).db,r)]++;}catch(e){throw Error('레코드 '+r.id+' ('+r.type+') : '+e.message+' / data='+JSON.stringify(r.data));}}
 const msg=`추가 ${counts.add} · 수정 ${counts.update} · 기존 연결 ${counts.link} · 중복 건너뜀 ${counts.skip}`;
 if(counts.skip===p.records.length){if(direct)report('이미 저장된 기록입니다.');else await alert('변경 없음',msg);return;}
 if(!direct){const a=new Alert();a.title='Log Sync';a.message=msg+'\n대상: '+[...staged.keys()].join(', ');a.addAction('저장');a.addCancelAction('취소');if(await a.presentAlert()!==0)return;}
 for(const {ad,original} of staged.values())if(fm.readString(ad.path)!==original)throw Error('다른 앱에서 기록이 변경되었습니다. 다시 시도하세요.');
 for(const {ad,original,db} of staged.values()){
 const backup=ad.path+'.backup-'+Date.now();fm.writeString(backup,original);try{fm.writeString(ad.path,JSON.stringify(db));JSON.parse(fm.readString(ad.path));}catch(e){fm.writeString(ad.path,original);throw e;}}
 if(direct)report('저장 완료. '+msg);else await alert('동기화 완료',msg+'\nStrength Log를 다시 열어 확인하세요.');
}
try{await main();}catch(e){if(direct)report('저장 실패: '+String(e));else await alert('동기화 실패',String(e));}Script.complete();
