(()=>{
'use strict';
const KEY='studio-english-v1';
const tracks={
 business:{name:'비즈니스 영어',en:'Business English',icon:'✳',desc:'여러 분야의 업무 상황에서 바로 쓰는 영어',time:'짧은 세션',levels:[['B1','실무 기초'],['B2','실무 커뮤니케이션'],['C1','전략·협상']],topics:['Collocations','Register & Tone','Client Communication','Negotiation','Strategic Framing'],topicKo:['자연스러운 결합 표현','격식과 톤','클라이언트 커뮤니케이션','협상','전략적 프레이밍'],questions:[
 {topic:0,title:'자연스러운 collocation으로 바꿔보기',context:'클라이언트에게 최종 파일을 보내기 전, 팀에서 품질 검수를 하겠다고 말하려고 해요. 괄호 안 표현을 자연스럽게 써서 한 문장으로 답해보세요.',example:'We’ll ___ before sending the final deliverables.',answer:'carry out quality checks',alt:'We’ll run a final quality check before sharing the approved files.',note:'carry out quality checks는 검수를 실제로 수행한다는 실무적 표현이에요. final deliverables는 최종 전달 산출물을 가리켜요.',vocab:['carry out quality checks','final deliverables'],tags:['collocation','register'],mode:'기본'},
 {topic:0,title:'제안의 강점과 고객 필요를 함께 말하기',context:'제안이 흥미롭지만 고객의 구체적인 필요와 연결되지 않았어요. 동료에게 균형 있게 피드백해보세요.',example:'The proposal is promising, but…',answer:'customer need',alt:'The proposal is promising, though we should clarify how it addresses the customer’s main need.',note:'promising으로 장점을 인정한 뒤 customer need를 구체적으로 짚으면 상대를 몰아붙이지 않으면서 개선점을 말할 수 있어요.',vocab:['promising','customer need'],tags:['collocation','strategic framing'],mode:'깊은 대화'},
 {topic:0,title:'개선 작업을 구체적으로 제안하기',context:'전체 프로젝트를 다시 하기보다 핵심 부분만 다듬자고 제안하고 싶어요. targeted refinements를 넣어 말해보세요.',example:'Rather than reworking the entire project, we could…',answer:'targeted refinements',alt:'Rather than reworking the entire project, I suggest a few targeted refinements to the key sections.',note:'targeted refinements는 목표 지점에 한정한 개선을 뜻해요. 범위와 효과를 함께 제시할 때 좋아요.',vocab:['targeted refinements','key sections'],tags:['collocation','strategic framing'],mode:'기본'},
 {topic:1,title:'실수를 인정하면서 차분하게 안내하기',context:'승인된 프로젝트 브리프와 다른 핵심 정보가 파일에 들어간 것을 발견했어요. 과하게 변명하지 않고 사과와 수정 계획을 전달해보세요.',example:'Thank you for flagging this. We’ve identified…',answer:'approved project brief',alt:'Thank you for flagging this. We found an incorrect detail and are correcting the file to align with the approved project brief.',note:'flagging this는 문제를 알려줘서 고맙다는 차분한 표현이에요. We found…는 책임을 인정하면서도 불필요한 변명을 줄여줘요.',vocab:['flag an issue','align with the brief'],tags:['register','client communication'],mode:'기본'},
 {topic:2,title:'마감 배경을 정중하게 확인하기',context:'클라이언트가 예상보다 빠른 마감을 요청했어요. 일정이 중요한 이유를 이해하려고 질문하고, 가능한 범위를 확인해보세요.',example:'May I ask what’s driving the deadline?',answer:'what’s driving the deadline',alt:'May I ask what’s driving the deadline? I can then suggest an option that works for both teams.',note:'May I ask what’s driving the deadline?는 마감 이유를 따지는 대신 맥락을 이해하려는 정중한 질문이에요. 사용자가 특히 마음에 들어 한 표현을 실무 대화에 맞춰 저장했어요.',vocab:['what’s driving the deadline?','works for both teams'],tags:['client communication','register'],mode:'기본'},
 {topic:3,title:'범위와 일정을 함께 조율하기',context:'요청한 일정에 맞추면 세부 마감 품질이 낮아질 수 있어요. 전체 품질을 지키면서 범위나 전달 시점을 조정하는 대안을 제안해보세요.',example:'We can meet the deadline if we…',answer:'targeted refinements',alt:'We can meet the deadline with targeted refinements to the key sections, then deliver the remaining work in a second pass.',note:'협상에서는 단순히 어렵다고 말하기보다 조건과 대안을 함께 제시해요. targeted refinements처럼 조정 범위를 구체화하면 합의 지점이 선명해져요.',vocab:['targeted refinements','a second pass'],tags:['negotiation','scope and timeline'],mode:'기본'},
 {topic:4,title:'제안을 조직의 목표와 연결하기',context:'제안이 인상적이지만 정해진 사업 목표를 뒷받침하는지는 불분명해요. 장점과 목표 적합성을 함께 고려해 추천해보세요.',example:'The proposal is promising, but…',answer:'organizational objective',alt:'The proposal is ambitious, but I recommend a targeted refinement so the solution better supports the organization’s objective.',note:'장점을 인정한 뒤 business objective와 연결하면 취향보다 목적과 근거를 중심으로 의견을 제시할 수 있어요.',vocab:['organizational objective','targeted refinement'],tags:['strategic framing','audience fit'],mode:'깊은 대화'}]},
 everyday:{name:'일상 영어',en:'Everyday English',icon:'☁',desc:'친구와의 대화, 감정 표현, 취향과 문화에 관한 영어',time:'매일 15분',levels:[['B1','편안한 대화'],['B2','깊은 대화'],['C1','미묘한 뉘앙스']],topics:['Everyday flow','Feelings & nuance','Internet culture','Friends & plans','Culture & opinions'],topicKo:['자연스러운 일상 대화','감정과 뉘앙스','인터넷 문화','친구와 약속','문화와 의견'],questions:[
 {topic:0,title:'피곤하지만 약속을 취소하고 싶진 않을 때',context:'친구가 오늘 저녁 어때?라고 물었어요. 피곤하지만 만나고 싶은 마음도 있다는 걸 자연스럽게 말해보세요.',example:'I’m a little wiped, but…',answer:'wiped',alt:'I’m a little wiped, but I’d still love to hang out if we keep it low-key.',note:'wiped는 완전히 지쳤다는 편한 구어체예요. 친한 사람에게 자연스럽고, 공식적인 상황에는 tired가 더 무난해요.',vocab:['wiped','keep it low-key'],tags:['register','natural phrasing'],mode:'오늘 가볍게'},
 {topic:1,title:'상대의 말투가 거슬렸다고 조심스럽게 말하기',context:'상대가 널 깎아내리려던 건 아닐 수 있지만, 말투가 조금 condescending하게 느껴졌다고 설명해보세요.',example:'I know you probably didn’t mean it that way, but…',answer:'condescending',alt:'I know you probably didn’t mean it that way, but the way it came across felt a little condescending.',note:'condescending은 상대를 낮춰 보거나 가르치려 드는 듯한 태도예요. 의도를 단정하지 않고 felt / came across를 쓰면 더 조심스러워요.',vocab:['condescending','came across'],tags:['nuance','register'],mode:'깊은 대화'},
 {topic:2,title:'온라인에서 자주 보이는 dupe를 맥락에 맞게 쓰기',context:'친구가 비싼 가방 대신 비슷한 분위기의 저렴한 제품을 찾았다고 해요. dupe의 의미를 살려 한 문장으로 답해보세요.',example:'That one looks like a great…',answer:'dupe',alt:'That looks like a great dupe for the designer version.',note:'dupe는 패션·뷰티 온라인 대화에서 고가 제품과 비슷한 저가 대안을 말할 때 쓰는 이미 자리 잡은 표현이에요. 새로 뜬 유행어라고 소개하기보다 맥락이 분명할 때 쓰고, 모조품을 뜻하는 knockoff와 구분해요.',source:'https://dictionary.cambridge.org/us/dictionary/english/dupe',sourceChecked:'2026-11-12',vocab:['dupe','lookalike'],tags:['internet culture','vocabulary'],mode:'슬랭 중심'},
 {topic:3,title:'가볍게 반대하면서 대화를 이어가기',context:'친구가 영화가 별로였다고 해요. 너는 좋았지만 상대 감상도 인정하는 한 문장으로 답해보세요.',example:'I can see why you felt that way. I actually…',answer:'I can see why',alt:'I can see why you felt that way. I actually liked how understated it was.',note:'I can see why…는 상대의 이유를 이해한다는 뜻으로, 동의하지 않아도 부드럽게 대화를 이어줘요.',vocab:['I can see why…','understated'],tags:['conversation','register'],mode:'대화 연습'},
 {topic:4,title:'의견을 단정하지 않고 깊게 표현하기',context:'온라인에서 누군가의 공감 표현이 performative하게 느껴졌다고 해요. 이유를 단정하지 않고 한두 문장으로 설명해보세요.',example:'It felt a little performative to me because…',answer:'performative',alt:'It felt a little performative to me. The message sounded supportive, but it didn’t seem connected to any meaningful action.',note:'performative는 실제 변화보다 보여주기나 인상 관리에 치우친 행동을 말할 수 있어요. 사람을 공격하는 낙인처럼 쓰기보다 구체적인 이유를 덧붙여요.',vocab:['performative','meaningful action'],tags:['vocabulary','nuance'],mode:'깊은 대화'}]},
 foundations:{name:'기초 영어',en:'English Foundations',icon:'◌',desc:'문장 만들기부터 시제·전치사·질문까지 차근차근',time:'매일 10분',levels:[['A1','첫 문장'],['A2','문장 확장'],['B1','기초 다지기']],topics:['Sentence basics','Tenses','Questions','Prepositions','Connectors'],topicKo:['문장 기초','시제','질문 만들기','전치사','문장 연결'],questions:[
 {topic:0,title:'기본 어순으로 문장 만들기',context:'“나는 오늘 초안을 검토해요.”를 주어 + 동사 + 목적어 순서로 영어로 써보세요.',example:'I review the draft today.',answer:'review',alt:'I’m reviewing the draft today.',note:'현재 진행 중인 작업이라면 am reviewing이 자연스러워요. 반복되는 업무나 습관이라면 review를 써요.',vocab:['draft','review'],tags:['grammar','verb tense'],mode:'기본'},
 {topic:1,title:'어제 한 일을 과거형으로 말하기',context:'“어제 클라이언트에게 파일을 보냈어요.”를 영어로 써보세요.',example:'I sent the file yesterday.',answer:'sent',alt:'I sent the revised file to the client yesterday.',note:'send의 과거형은 sent예요. yesterday가 과거 시제를 알려주는 단서예요.',vocab:['send → sent','revised file'],tags:['grammar','past tense'],mode:'기본'},
 {topic:2,title:'자연스러운 질문 만들기',context:'“내일 아침까지 보내도 괜찮을까요?”를 정중한 영어 질문으로 만들어보세요.',example:'Would it be okay if…?',answer:'would it be okay',alt:'Would it be okay if I sent it by tomorrow morning?',note:'Would it be okay if…? 뒤에는 보통 과거형을 써서 정중한 가정 표현을 만들어요.',vocab:['Would it be okay if…?','by tomorrow morning'],tags:['grammar','question form'],mode:'기본'},
 {topic:3,title:'by와 until 구분하기',context:'내일 아침까지 파일을 전달하겠다고 말하고 싶어요. by tomorrow morning을 사용해 문장을 만들어보세요.',example:'I’ll send the file by tomorrow morning.',answer:'by tomorrow morning',alt:'We’ll send the corrected file by tomorrow morning.',note:'by는 그 시점까지 완료된다는 뜻이고 until은 그 시점까지 상태나 행동이 계속된다는 뜻이에요.',vocab:['by a deadline','until a point in time'],tags:['grammar','prepositions'],mode:'기본'}]}
};
const wdTopics=['자연스러운 표현','톤과 뉘앙스','상대와 조율하기','내 의견 설명하기','깊은 대화'];
const WEEKDAYS=['월','화','수','목','금','토','일'];
const DEFAULT_DAYS=[0,1,2,3,4];
const seed={version:2,levels:{business:'B2',everyday:'B2',foundations:'A2'},settings:null,records:[]};
let state=load(); let currentTrack='business',currentTopic=null,currentQuestion=0,currentMode='기본',currentQuiz=[],timerId=null,seconds=600,reviewTab='due',recordTab='answers',setupStep=1;
function cleanText(value,max=2000){return typeof value==='string'?value.slice(0,max):''}
function cleanStringList(value,maxItems=30,maxLength=100){return Array.isArray(value)?value.filter(x=>typeof x==='string').slice(0,maxItems).map(x=>x.slice(0,maxLength)):[]}
function normalizeRecord(raw){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return null;
 const date=cleanText(raw.date,10);if(!/^\d{4}-\d{2}-\d{2}$/.test(date))return null;
 const track=Object.prototype.hasOwnProperty.call(tracks,raw.track)?raw.track:'business';
 const level=tracks[track].levels.some(([code])=>code===raw.level)?raw.level:tracks[track].levels[0][0];
 const score=Number.isFinite(raw.score)?Math.max(0,Math.min(100,Math.round(raw.score))):null;
 return {id:cleanText(raw.id,80)||`${Date.now()}-${Math.random().toString(36).slice(2,10)}`,date,track,level,title:cleanText(raw.title,180)||'저장된 레슨',prompt:cleanText(raw.prompt,1200),answer:cleanText(raw.answer,2000),score,minimum:cleanText(raw.minimum,2000),alternative:cleanText(raw.alternative,2000),nuance:cleanText(raw.nuance,2000),tags:cleanStringList(raw.tags,20,80),vocab:cleanStringList(raw.vocab,30,100),rewrite:cleanText(raw.rewrite,2000),historical:raw.historical===true,reviewed:raw.reviewed===true};
}
function normalizeState(raw){
 if(!raw||typeof raw!=='object'||Array.isArray(raw)||![1,2].includes(raw.version))return structuredClone(seed);
 const levels={};for(const [id,t] of Object.entries(tracks)){const v=raw.levels?.[id];levels[id]=t.levels.some(([code])=>code===v)?v:t.levels[0][0]}
 let settings=null;
 if(raw.settings&&typeof raw.settings==='object'&&!Array.isArray(raw.settings)){
  const s=raw.settings,rawDays=Array.isArray(s.days)?s.days:DEFAULT_DAYS,days=[...new Set(rawDays.filter(n=>Number.isInteger(n)&&n>=0&&n<=6))].sort((a,b)=>a-b);
  settings={completed:s.completed===true,skipped:s.skipped===true,focusField:cleanText(s.focusField,80),minutes:[10,15,20].includes(s.minutes)?s.minutes:15,practice:['both','chat','speak'].includes(s.practice)?s.practice:'both',interests:cleanStringList(s.interests,20,40).filter(x=>['friends','culture','internet','art','travel','work'].includes(x)),days:days.length?days:DEFAULT_DAYS};
 }
 const records=Array.isArray(raw.records)?raw.records.slice(0,500).map(normalizeRecord).filter(Boolean):[];
 return {version:2,levels,settings,records};
}
function load(){try{return normalizeState(JSON.parse(localStorage.getItem(KEY)))}catch(e){return structuredClone(seed)}}
function save(){state=normalizeState(state);try{localStorage.setItem(KEY,JSON.stringify(state));renderAll()}catch(e){toast('기기에 저장할 공간이 부족해요. JSON으로 먼저 백업해 주세요.')}}
function dateISO(d=new Date()){const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),day=String(d.getDate()).padStart(2,'0');return `${y}-${m}-${day}`}
function fmtDate(s){if(!s)return '';const [y,m,d]=s.split('-');return `${y}.${m}.${d}`}
function dayIndex(d=new Date()){return (d.getDay()+6)%7}
function weekStart(d=new Date()){const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-dayIndex(x));return dateISO(x)}
function selectedDays(){return state.settings?.days||DEFAULT_DAYS}
function recordsThisWeek(){const w=weekStart(),today=dateISO(),chosen=new Set(selectedDays());return new Set(state.records.filter(r=>{if(r.historical||r.date<w||r.date>today)return false;const parts=r.date.split('-').map(Number),weekday=(new Date(parts[0],parts[1]-1,parts[2]).getDay()+6)%7;return chosen.has(weekday)}).map(r=>r.date)).size}
function dueItems(){return state.records.filter(r=>!r.reviewed&&((r.historical)||r.score!==null&&r.score<80))}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2300)}
function planTrack(){const last=state.records.find(r=>!r.historical&&tracks[r.track]);return last?last.track:'business'}
function planTopic(i){const id=planTrack(),t=tracks[id];return i<5?{track:id,topic:Math.min(i,t.topicKo.length-1),label:t.topicKo[Math.min(i,t.topicKo.length-1)]}:{track:id,topic:null,label:'자유 연습'}}
function recordTopicLabel(r){const t=tracks[r.track];const q=t?.questions.find(x=>x.title===r.title);return q?t.topicKo[q.topic]:(t?.name||'자유 연습')}
function currentReco(){const actualIndex=dayIndex(),isWeekend=actualIndex>4;return {ix:Math.min(actualIndex,4),actualIndex,isWeekend,scheduled:selectedDays().includes(actualIndex)}}
function makeQuiz(id,mode,topic=null){const t=tracks[id],today=dayIndex();let arr=t.questions.filter(q=>Number.isInteger(topic)?q.topic===topic:mode==='기본'?(id==='business'?q.topic===today:true):mode==='드릴'?true:(q.mode===mode||mode==='오늘 가볍게'&&q.topic===0||mode==='단어 중심'&&q.tags.includes('vocabulary')||mode==='대화 연습'&&q.tags.includes('conversation')));if(id==='everyday'&&mode==='기본'&&!Number.isInteger(topic))arr=t.questions.filter(q=>q.topic===today);if(!arr.length&&Number.isInteger(topic))arr=t.questions.filter(q=>q.topic===topic);if(!arr.length)arr=t.questions;arr=arr.slice(0,3);if(id==='everyday'&&arr.length){const q=arr[0];const phrase=q.vocab?.[0]||'오늘의 표현';return [{...q,title:'상황에 맞게 바로 답해보기'},{...q,title:'표현을 한 번 더 자연스럽게 써보기',context:`이번에는 “${phrase}”를 사용해 같은 상황에 더 부드럽게 답해보세요. 말하기가 가능한 날에는 먼저 소리 내어 말한 뒤 적어보세요.`},{...q,title:'한 문장 챌린지 · 내 경험과 연결하기',context:`오늘 배운 “${phrase}”를 활용해 비슷한 경험이나 생각을 영어 한 문장으로 말해보세요. 정답 문장을 그대로 복사하지 않아도 괜찮아요.`}]}return arr}
function autoTags(q,answer){let tags=[],a=answer.toLowerCase();const target=(q.answer||'').toLowerCase().split(/\s+/).filter(w=>w.length>2);if(target.length&&target.filter(w=>a.includes(w)).length<Math.max(1,Math.ceil(target.length/2)))tags.push(...(q.tags||[]));if(/\b(have|has)\s+[a-z]+(ed|en)\b/.test(a)||/\b(have|has)\s+(check|send|write|make|do|go)\b/.test(a))tags.push('문법 · 시제');if(/\b(until tomorrow|until monday|until friday)\b/.test(a))tags.push('문법 · 마감 전치사');if(/\b(fixed file|very sorry|do apology)\b/.test(a))tags.push('register · 어휘 선택');if(/\b(may i ask|what's driving|would it be okay)\b/.test(a))tags.push('협상 문장');if(/\b(impact|audience|goal|recommend|because)\b/.test(a))tags.push('strategic framing');return [...new Set(tags)]}
function scoreAnswer(q,a){let s=50,low=a.toLowerCase();const words=q.answer.toLowerCase().split(/\s+/).filter(w=>w.length>2);let hit=words.filter(w=>low.includes(w)).length;if(hit)s+=Math.min(35,hit*16);if(a.trim().split(/\s+/).length>=8)s+=8;if(/[.!?]/.test(a))s+=4;if(/\b(have|has)\s+(check|send|write|make|do|go)\b/.test(low))s-=14;if(/\b(until tomorrow|until monday|until friday)\b/.test(low))s-=12;if(/\bfixed file\b/.test(low))s-=6;return Math.min(100,Math.max(25,s))}
function makeMin(q,a){let sentence=a.trim().replace(/\s+/g,' ');
 const contractions={dont:"don't",doesnt:"doesn't",didnt:"didn't",cant:"can't",wont:"won't",isnt:"isn't",arent:"aren't",wasnt:"wasn't",werent:"weren't",havent:"haven't",hasnt:"hasn't",couldnt:"couldn't",shouldnt:"shouldn't",wouldnt:"wouldn't",im:"I'm",ive:"I've",ill:"I'll",id:"I'd",thats:"that's",whats:"what's",theyre:"they're",youre:"you're",lets:"let's"};
 sentence=sentence.replace(/\b([A-Za-z]+)\b/g,(w)=>{const k=w.toLowerCase();if(k==='ill'||k==='id'||k==='lets')return w;return contractions[k]?(w[0]===w[0].toUpperCase()?contractions[k][0].toUpperCase()+contractions[k].slice(1):contractions[k]):w});
 sentence=sentence.replace(/\bi\b/g,'I').replace(/\bi'(m|ve|ll|d)\b/g,"I'$1");
 sentence=sentence.replace(/\b(so|very|really|the|a|an|to|i|is|and|it)(\s+\1\b)+/gi,'$1');
 sentence=sentence.replace(/\s+([,.!?])/g,'$1').replace(/([.!?])\s*([a-z])/g,(m,p,c)=>`${p} ${c.toUpperCase()}`);
 if(sentence)sentence=sentence[0].toUpperCase()+sentence.slice(1);
 if(sentence&&!/[.!?]$/.test(sentence))sentence+='.';if(currentTrack==='business'&&/have check/i.test(sentence))sentence=sentence.replace(/have check/ig,'have checked');if(/until tomorrow morning/i.test(sentence))sentence=sentence.replace(/until tomorrow morning/ig,'by tomorrow morning');if(/fixed file/i.test(sentence))sentence=sentence.replace(/fixed file/ig,'corrected file');return sentence||q.alt}
function toMarkdown(){let lines=['# Lopi 학습 기록','',`내보낸 날짜: ${dateISO()}`,''];state.records.forEach(r=>{lines.push(`## ${fmtDate(r.date)} · ${tracks[r.track]?.name||r.track} (${r.level})`,'',`**레슨:** ${r.title}`,`**주제/문제:** ${r.prompt}`,`**내 답변:** ${r.answer}`,`**점수:** ${r.score===null?'미채점':r.score+'/100'}`,`**최소 수정 버전:** ${r.minimum}`,`**다시 쓴 답:** ${r.rewrite||'없음'}`,`**자연스러운 대안:** ${r.alternative}`,`**뉘앙스·오답 이유:** ${r.nuance}`,`**분류:** ${(r.tags||[]).join(', ')}`,`**새 표현·collocation:** ${(r.vocab||[]).join(', ')}`,'','---','')});return lines.join('\n')}
function exportJson(){const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`lopi-${dateISO()}.json`;a.click();URL.revokeObjectURL(url)}
function importJson(file){if(!file)return;if(file.size>5*1024*1024){toast('JSON 백업은 5MB 이하 파일만 불러올 수 있어요.');return}const rd=new FileReader();rd.onload=()=>{try{const imported=normalizeState(JSON.parse(rd.result)),existing=new Set(state.records.map(r=>r.id));state.records=[...imported.records.filter(r=>!existing.has(r.id)),...state.records].slice(0,500);state.levels={...state.levels,...imported.levels};if(!state.settings?.completed&&imported.settings)state.settings=imported.settings;save();toast('학습 기록을 안전하게 확인해 불러왔어요.')}catch(e){toast('읽을 수 있는 학습 백업 파일이 아니에요.')}};rd.readAsText(file)}
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

/* ---------- Lopi UI ---------- */
const FOLDERS={foundations:{name:'영어의 기초',cls:'y'},everyday:{name:'일상에서 대화',cls:'p'},business:{name:'일과 전문성',cls:'g'}};
const FOLDER_ORDER=['foundations','everyday','business'];
let view='home',session=null,pickTrack=null,boxTab='due';
const $=s=>document.querySelector(s);
const minutes=()=>state.settings?.minutes||10;
const dateLong=()=>new Intl.DateTimeFormat('ko-KR',{month:'long',day:'numeric',weekday:'long'}).format(new Date());

function go(v,opts={}){view=v;render();if(!opts.keepScroll)window.scrollTo(0,0)}
function renderAll(){if(document.getElementById('view'))render()}

/* pick a question for a track/topic, preferring one not done yet */
function pickQuestion(track,topic){
  const byTopic=Number.isInteger(topic)?tracks[track].questions.filter(q=>q.topic===topic):[];
  const quiz=byTopic.length?byTopic:makeQuiz(track,'기본',null);
  const done=new Set(state.records.map(r=>r.title));
  return quiz.find(q=>!done.has(q.title))||quiz[0];
}
function reviewQueue(){const t=dateISO();return dueItems().filter(r=>r.date<t)}
function todayMission(){
  const {actualIndex,scheduled}=currentReco();
  const p=planTopic(scheduled?actualIndex:0);
  return {track:p.track,topic:p.topic,label:p.label,q:pickQuestion(p.track,p.topic),scheduled};
}
function startSession(track,topic,{withReview=false}={}){
  const q=pickQuestion(track,topic);
  currentTrack=track;
  session={track,topic,q,recordId:null,review:withReview?reviewQueue()[0]||null:null,feedback:null,first:null};
  go(session.review?'review':'brief');
}

/* ---------- shared pieces ---------- */
const header=(title,{back,right='',close}={})=>`<header class="bar">${back?`<button class="icon" data-act="${back}" aria-label="뒤로">←</button>`:'<span class="icon"></span>'}<h1>${title}</h1>${close?`<button class="icon" data-act="${close}" aria-label="닫기">✕</button>`:`<span class="bar-right">${right}</span>`}</header>`;
const tabs=active=>`<nav class="tabs" aria-label="메뉴">${[['home','홈'],['box','복습'],['log','기록'],['settings','설정']].map(([k,l])=>`<button data-go="${k}" ${active===k?'aria-current="page"':''}>${l}</button>`).join('')}</nav>`;
const footer=inner=>`<div class="foot">${inner}</div>`;
const lab=(t,dot)=>`<p class="lab">${dot?'<i class="dot"></i>':''}${t}</p>`;

/* ---------- views ---------- */
function vHome(){
  const done=recordsThisWeek(),goal=selectedDays().length,m=todayMission(),due=reviewQueue(),todayDone=state.records.some(r=>r.date===dateISO()&&!r.historical);
  const [y,mo,d]=weekStart().split('-').map(Number);
  const dots=WEEKDAYS.map((_,i)=>{const iso=dateISO(new Date(y,mo-1,d+i));const chosen=selectedDays().includes(i);const did=state.records.some(r=>r.date===iso&&!r.historical);return `<i class="${did?'f':''} ${iso===dateISO()&&!did?'t':''} ${chosen?'':'off'}"></i>`}).join('');
  const rows=[];
  if(due.length)rows.push(`<div class="row"><span class="num">01</span><span><b>${esc(due[0].vocab?.[0]||due[0].title)}</b><small>복습 · 힌트 없이 떠올리기</small></span><em>1분</em></div>`);
  rows.push(`<div class="row"><span class="num">0${rows.length+1}</span><span><b>${esc(m.q.title)}</b><small>미션 · ${esc(FOLDERS[m.track].name)}에서</small></span><em>${minutes()-(due.length?1:0)}분</em></div>`);
  return `<header class="bar home"><span class="logo">Lopi<span>.</span></span><span class="date">${dateLong()}</span></header>
  <div class="cols home-cols"><div class="col-a">
  <section class="pad">
    <p class="hello">${todayDone?'오늘 미션<br>끝냈어요':m.scheduled?`오늘은<br>${minutes()}분이면 돼요`:'오늘은<br>쉬는 날이에요'}</p>
    <div class="week"><span class="wd" aria-label="이번 주 ${goal}일 중 ${done}일">${dots}</span>이번 주 ${done} / ${goal}일</div>
  </section>
  <section class="pad mission">
    <p class="lab between"><span>오늘의 미션</span><span>${rows.length}개</span></p>
    <div>${rows.join('')}</div>
    <button class="btn1" data-act="start">${todayDone?'한 번 더 하기':'시작하기'}</button>
  </section></div><div class="col-b">
  <section class="pad pick">
    <p class="lab between"><span>직접 고르기</span></p>
    ${FOLDER_ORDER.map(id=>{const t=tracks[id];const n=new Set(state.records.filter(r=>r.track===id).map(r=>r.title)).size;return `<button class="fs ${FOLDERS[id].cls}" data-folder="${id}"><b>${FOLDERS[id].name}</b><span>${esc(state.levels[id])} · ${n} / ${t.questions.length}<i>→</i></span></button>`}).join('')}
  </section>
  ${state.records.some(r=>!r.historical)?`<section class="pad recent"><p class="lab between"><span>최근 미션</span><button class="more" data-go="log">기록 →</button></p>${state.records.filter(r=>!r.historical).slice(0,3).map(r=>`<div class="rec"><b>${esc(r.title)}</b><small>${fmtDate(r.date)} · ${esc(FOLDERS[r.track]?.name||'')}${r.rewrite?' · 다시 씀':''}</small></div>`).join('')}</section>`:''}
  </div></div>${tabs('home')}`;
}

function vReview(){
  const r=session.review;
  return `${header('복습',{close:'home'})}
  <div class="progress"><span style="width:20%"></span></div>
  <main class="pad stack cols"><div class="col-a stack">
    <p class="meta">${esc(FOLDERS[r.track]?.name||'')} · ${fmtDate(r.date)}</p>
    <section class="paper"><p class="lab dark">지난번 상황</p><p class="paper-big">${esc(r.title)}</p><p class="paper-sub">${esc(r.prompt)}</p></section></div><div class="col-b stack">
    <section class="card">
      ${lab('힌트 없이 떠올려 보세요',true)}
      <details class="reveal"><summary>표현 보기 <span>▾</span></summary><p class="expr">${(r.vocab||[]).map(esc).join(' · ')||esc(r.minimum)}</p></details>
    </section></div>
  </main>
  ${footer(`<div class="two"><button class="btn2" data-act="review-again">다시 볼게요</button><button class="btn1" data-act="review-ok">떠올렸어요</button></div>`)}`;
}

function vBrief(){
  const {q,track}=session,t=tracks[track];
  const last=state.records.find(r=>r.track===track&&!r.historical&&r.tags?.length);
  return `${header('오늘의 미션',{back:'home',right:`${minutes()}분`})}
  <div class="progress"><span style="width:${session.review?40:20}%"></span></div>
  <main class="pad stack cols"><div class="col-a stack">
    <p class="meta">${esc(FOLDERS[track].name)} · ${esc(t.topicKo[q.topic]||'')} · ${esc(state.levels[track])}</p>
    <section class="goal">
      ${lab('오늘의 목표')}
      <p class="goal-big">${esc(q.title)}</p>
      ${last?`<p class="goal-sub"><i class="dot"></i>지난번에 이어서 · ${esc(last.tags[0])}</p>`:''}
    </section></div><div class="col-b stack">
    <section class="paper"><p class="lab dark">상황</p><p class="paper-big">${esc(q.context)}</p>
      ${q.example?`<div class="starter"><span>이렇게 시작해도 돼요</span>${esc(q.example)}</div>`:''}</section>
    ${track==='business'&&state.settings?.focusField?`<p class="hint">내 업무 · ${esc(state.settings.focusField)} 상황에 맞게 바꿔 써도 돼요</p>`:''}</div>
  </main>
  ${footer(`<button class="btn1" data-act="to-answer">답변 쓰기</button>`)}`;
}

function vAnswer(){
  const {q}=session;
  return `${header('답하기',{back:'brief'})}
  <div class="progress"><span style="width:${session.review?55:45}%"></span></div>
  <main class="pad stack cols"><div class="col-a stack">
    <details class="card sum" open><summary><span><small>상황</small><b>${esc(q.title)}</b></span><span class="chev">▾</span></summary><p class="sub">${esc(q.context)}</p></details>${q.example?`<p class="hint">이렇게 시작해도 돼요 · ${esc(q.example)}</p>`:''}</div><div class="col-b stack">
    <section><label for="answer" class="lab between strong"><span>내 답변</span><span>영어로 편하게</span></label>
    <textarea id="answer" rows="7" placeholder="틀려도 괜찮아요. 내 말로 써 보세요.">${esc(session.draft||'')}</textarea></section></div>
  </main>
  ${footer(`<button class="btn1" data-act="submit">피드백 받기</button>`)}`;
}

function analyse(q,a){
  const score=scoreAnswer(q,a),tags=autoTags(q,a),min=makeMin(q,a),low=a.toLowerCase(),notes=[];
  if(currentTrack==='business'&&/\b(so+|really|very|terribly|extremely)\s+(so\s+)?sorry\b|\bsorry\b[^.]*\bsorry\b/.test(low))notes.push('사과는 한 번이면 충분해요. so sorry처럼 강조하면 업무 메일에서는 오히려 불안하게 들릴 수 있어요.');
  if(currentTrack==='business'&&/\b(totally|completely|all)\s+my fault\b|\bi (don't|dont|do not) know what happened\b/.test(low))notes.push('모든 책임을 떠안거나 원인을 모른다고 말하기보다, 무엇을 찾았고 어떻게 고칠지를 말하면 더 신뢰를 줘요.');
  if(notes.length&&!tags.includes('register · 어휘 선택'))tags.push('register · 어휘 선택');
  const strip=x=>x.trim().replace(/\s+/g,' ').replace(/[.!?]+$/,'');
  const fixed=strip(min)!==strip(a);
  const target=(q.answer||'').toLowerCase();
  const good=[];
  if(target&&low.includes(target))good.push(`핵심 표현 ${q.answer}를 넣었어요.`);
  if(!fixed)good.push('문법상 고칠 곳이 없어요.');
  return {score,tags,min,fixed,notes,good,alt:q.alt||min,nuance:q.note||''};
}

function vFeedback(){
  const {q,feedback:f,first}=session,isRe=!!session.second;
  const ans=isRe?session.second:first;
  return `${header('피드백',{back:'answer'})}
  <div class="progress"><span style="width:${session.review?75:70}%"></span></div>
  <main class="pad stack cols"><div class="col-a stack">
    <section>${lab(isRe?'다시 쓴 답':'내 답변')}<p class="mine">${esc(ans)}</p></section>
    ${f.good.length?`<section class="card"><p class="pill">잘된 점</p><p class="body">${f.good.map(esc).join(' ')}</p></section>`:''}</div><div class="col-b stack">
    <section class="card">
      ${lab('다듬을 점',true)}
      ${f.fixed?`<p class="strike">${esc(ans)}</p><p class="fix">${esc(f.min)}</p>`:''}
      ${f.notes.length?`<p class="body">${f.notes.map(esc).join(' ')}</p>`:''}
      ${!f.fixed&&!f.notes.length?`<p class="body">아래 표현과 비교해서 말투를 한 번 더 다듬어 보세요.</p>`:''}
    </section>
    <details class="card plain"><summary>이렇게도 말할 수 있어요 <span>▾</span></summary><p class="fix sm">${esc(f.alt)}</p>${f.nuance?`<p class="sub">${esc(f.nuance)}</p>`:''}</details></div>
  </main>
  ${footer(`<div class="two"><button class="btn2" data-act="to-rewrite">다시 써보기</button><button class="btn1" data-act="finish">미션 마치기</button></div>`)}`;
}

function vRewrite(){
  const {feedback:f,first}=session;
  const focus=f.notes[0]||(f.fixed?'고친 부분을 살려서 내 말로 다시 써 보세요.':'대안 표현을 참고해서 말투를 다듬어 보세요.');
  return `${header('다시 써보기',{back:'feedback',right:'2번째'})}
  <div class="progress"><span style="width:${session.review?85:82}%"></span></div>
  <main class="pad stack cols"><div class="col-a stack">
    <section class="card">${lab('다듬을 점',true)}<p class="focus">${esc(focus)}</p>
      <p class="first"><span>첫 답</span>${esc(first)}</p></section></div><div class="col-b stack">
    <section><label for="rewrite" class="lab between strong"><span>고친 답</span></label>
    <textarea id="rewrite" rows="6">${esc(session.second||first)}</textarea>
    <p class="hint">첫 답과 비교는 기록에서 볼 수 있어요</p></section></div>
  </main>
  ${footer(`<div class="two"><button class="btn2" data-act="finish">그만 쓰기</button><button class="btn1" data-act="resubmit">다시 피드백 받기</button></div>`)}`;
}

function vDone(){
  const r=state.records.find(x=>x.id===session.recordId);
  const final=r.rewrite||(session.feedback.fixed?session.feedback.min:r.answer);
  const good=session.feedback.good[0]||'끝까지 내 말로 써 봤어요.';
  const changed=r.rewrite?'첫 답 → 다시 쓴 답':session.feedback.fixed?'문법 · 표기 다듬음':'';
  return `<header class="bar"><span class="icon"></span><h1></h1><button class="icon" data-act="home" aria-label="닫기">✕</button></header>
  <main class="pad stack">
    <section class="paper done">
      <p class="lab dark between"><span>오늘 미션 끝</span><span>${esc(FOLDERS[r.track]?.name||'')}</span></p>
      <p class="quote">“${esc(final)}”</p>
      <div class="facts"><span class="pill dark">잘된 점</span><span>${esc(good)}</span>${changed?`<span class="k">바뀐 것</span><span>${esc(changed)}</span>`:''}</div>
    </section>
  </main>
  ${r.score!==null&&r.score<80&&(r.vocab||[]).length?`<div class="toast-inline" role="status"><b>복습에 추가됐어요</b> <span>· ${(r.vocab||[]).slice(0,2).map(esc).join(' · ')}</span></div>`:''}
  ${footer(`<div class="two"><button class="btn2" data-go="log">기록</button><button class="btn1" data-act="home">홈으로</button></div>`,true)}`;
}

function vFolder(){
  const id=pickTrack,t=tracks[id];
  return `${header(FOLDERS[id].name,{back:'home'})}
  <main class="pad stack">
    <div class="levels" role="radiogroup" aria-label="레벨">${t.levels.map(([c,l])=>`<button role="radio" aria-checked="${state.levels[id]===c}" data-level="${c}"><b>${c}</b><span>${esc(l)}</span></button>`).join('')}</div>
    <div class="topics grid">${t.topicKo.map((label,i)=>{const n=t.questions.filter(q=>q.topic===i).length;return `<button class="topic" data-topic="${i}" ${n?'':'disabled'}><span class="num">${String(i+1).padStart(2,'0')}</span><span><b>${esc(label)}</b><small>${n?`미션 ${n}개`:'준비 중'}</small></span><i>→</i></button>`}).join('')}</div>
  </main>${tabs('home')}`;
}

function vBox(){
  const due=dueItems(),phrases=new Map();state.records.forEach(r=>(r.vocab||[]).forEach(v=>{if(!phrases.has(v))phrases.set(v,r)}));
  const list=boxTab==='due'?(due.length?due.map(r=>`<article class="card item"><p class="meta">${esc(FOLDERS[r.track]?.name||'')} · ${fmtDate(r.date)}</p><b>${esc(r.title)}</b><p class="expr">${(r.vocab||[]).map(esc).join(' · ')}</p>
      <details><summary>내 답과 고친 답 보기</summary><p class="sub"><b>내 답</b> ${esc(r.answer)}<br><b>고친 답</b> ${esc(r.rewrite||r.minimum)}<br><b>대안</b> ${esc(r.alternative)}</p></details>
      <button class="btn2 sm" data-reviewed="${esc(r.id)}">복습 끝</button></article>`).join(''):`<p class="empty">지금 복습할 표현이 없어요.<br>미션을 하면 다시 볼 표현이 여기에 모여요.</p>`)
    :(phrases.size?[...phrases.entries()].map(([v,r])=>`<article class="card item"><b class="en">${esc(v)}</b><p class="sub">${esc(r.title)}</p><p class="meta">${esc(FOLDERS[r.track]?.name||'')} · ${fmtDate(r.date)}</p></article>`).join(''):`<p class="empty">아직 모은 표현이 없어요.</p>`);
  return `${header('복습')}<main class="pad stack"><div class="seg">${[['due',`복습할 것 ${due.length}`],['all',`모은 표현 ${phrases.size}`]].map(([k,l])=>`<button data-box="${k}" aria-pressed="${boxTab===k}">${l}</button>`).join('')}</div><div class="grid">${list}</div></main>${tabs('box')}`;
}

function vLog(){
  const recs=state.records;
  return `${header('기록')}<main class="pad stack"><div class="grid">${recs.length?recs.map(r=>`<details class="card item log"><summary><span class="meta">${fmtDate(r.date)} · ${esc(r.historical?'기존 기록':FOLDERS[r.track]?.name||'')}</span><b>${esc(r.title)}</b></summary>
    <p class="sub"><b>첫 답</b> ${esc(r.answer)}</p>${r.rewrite?`<p class="sub"><b>다시 쓴 답</b> ${esc(r.rewrite)}</p>`:''}<p class="sub"><b>고친 답</b> ${esc(r.minimum)}</p><p class="sub"><b>대안</b> ${esc(r.alternative)}</p></details>`).join(''):`<p class="empty">아직 기록이 없어요. 오늘의 미션부터 시작해 보세요.</p>`}</div></main>${tabs('log')}`;
}

function vSettings(){
  const s=state.settings||{days:DEFAULT_DAYS,minutes:10,focusField:''};
  return `${header('설정')}<main class="pad stack grid set-grid">
    <section class="card"><p class="lab">요일</p><div class="chips" id="days">${WEEKDAYS.map((d,i)=>`<button role="checkbox" aria-checked="${s.days.includes(i)}" data-day="${i}">${d}</button>`).join('')}</div>
      <p class="lab mt">하루 시간</p><div class="chips">${[10,15,20].map(n=>`<button role="radio" aria-checked="${s.minutes===n}" data-min="${n}">${n}분</button>`).join('')}</div>
      <p class="lab mt">레벨</p>${FOLDER_ORDER.map(id=>`<label class="sel"><span>${FOLDERS[id].name}</span><select data-lv="${id}">${tracks[id].levels.map(([c,l])=>`<option value="${c}" ${state.levels[id]===c?'selected':''}>${c} · ${esc(l)}</option>`).join('')}</select></label>`).join('')}
      <label class="sel col"><span>내 업무 분야 (선택)</span><input id="field" maxlength="80" value="${esc(s.focusField||'')}" placeholder="비워 두면 일반 업무 상황으로 보여줘요"></label>
      <button class="btn2" data-act="save-settings">저장</button></section>
    <section class="card"><p class="lab">기록 옮기기</p><p class="sub" id="sum">총 ${state.records.length}개 기록 · 표현 ${new Set(state.records.flatMap(r=>r.vocab||[])).size}개</p>
      <div class="two"><button class="btn2" data-act="md">Markdown 복사</button><button class="btn2" data-act="json">JSON 내려받기</button></div>
      <label class="btn2 file">JSON 불러오기<input type="file" accept="application/json,.json" id="import"></label></section>
    <section class="card"><p class="lab">개인정보</p><p class="sub">로그인도 서버도 없어요. 기록은 이 브라우저에만, 암호화되지 않은 채로 저장돼요. 기기를 같이 쓴다면 민감한 내용은 쓰지 마세요.</p>
      <button class="btn2 danger" data-act="clear">이 기기에서 기록 지우기</button></section>
  </main>${tabs('settings')}`;
}

function vSetup(){
  const step=session?.setupStep||1;
  const s=state.settings||{days:DEFAULT_DAYS,minutes:10,focusField:''};
  const body=step===1?`<h2>어느 정도 하세요?</h2><p class="sub">대충 골라도 돼요. 미션을 하면서 언제든 바꿀 수 있어요.</p>${FOLDER_ORDER.map(id=>`<label class="sel"><span>${FOLDERS[id].name}</span><select data-lv="${id}">${tracks[id].levels.map(([c,l])=>`<option value="${c}" ${state.levels[id]===c?'selected':''}>${c} · ${esc(l)}</option>`).join('')}</select></label>`).join('')}`
   :step===2?`<h2>업무 예시에 넣을 분야가 있나요?</h2><p class="sub">선택이에요. 비워 두면 일반 업무 상황으로 보여줘요.</p><label class="sel col"><span>내 업무 분야</span><input id="field" maxlength="80" value="${esc(s.focusField||'')}" placeholder="예: 마케팅, 개발, 디자인"></label>`
   :`<h2>언제, 얼마나 할까요?</h2><p class="sub">기록은 이 브라우저에만 저장돼요.</p><p class="lab mt">요일</p><div class="chips" id="days">${WEEKDAYS.map((d,i)=>`<button role="checkbox" aria-checked="${s.days.includes(i)}" data-day="${i}">${d}</button>`).join('')}</div><p class="lab mt">하루 시간</p><div class="chips">${[10,15,20].map(n=>`<button role="radio" aria-checked="${s.minutes===n}" data-min="${n}">${n}분</button>`).join('')}</div>`;
  return `<header class="bar home"><span class="logo">Lopi<span>.</span></span><span class="date">${step} / 3</span></header>
  <div class="progress"><span style="width:${step/3*100}%"></span></div>
  <main class="pad stack setup">${body}</main>
  ${footer(`<div class="two">${step>1?'<button class="btn2" data-act="setup-back">이전</button>':'<button class="btn2" data-act="setup-skip">나중에</button>'}<button class="btn1" data-act="${step<3?'setup-next':'setup-save'}">${step<3?'다음':'시작하기'}</button></div>`)}`;
}

const VIEWS={home:vHome,review:vReview,brief:vBrief,answer:vAnswer,feedback:vFeedback,rewrite:vRewrite,done:vDone,folder:vFolder,box:vBox,log:vLog,settings:vSettings,setup:vSetup};
const TAB_OF={home:'home',folder:'home',box:'box',log:'log',settings:'settings'};
function renderSide(){const el=$('#side');if(!el)return;const cur=TAB_OF[view]||(view==='setup'?'':'home');
  el.hidden=view==='setup';
  el.innerHTML=`<span class="logo">Lopi<span>.</span></span><p class="side-date">${dateLong()}</p><nav aria-label="메뉴">${[['home','홈'],['box','복습'],['log','기록'],['settings','설정']].map(([k,l])=>`<button data-go="${k}" ${cur===k?'aria-current="page"':''}>${l}${k==='box'&&reviewQueue().length?`<em>${reviewQueue().length}</em>`:''}</button>`).join('')}</nav><p class="side-note">로그인 없이 이 브라우저에만 저장돼요.</p>`}
function render(){renderSide();const v=$('#view');v.innerHTML=VIEWS[view]();v.dataset.view=view;const t=v.querySelector('textarea');if(t&&(view==='answer'||view==='rewrite'))setTimeout(()=>t.focus({preventScroll:true}),50)}

/* ---------- settings form helpers ---------- */
function readForm(){
  const root=$('#view'),s={...(state.settings||{days:DEFAULT_DAYS,minutes:10,focusField:''})};
  const dayBtns=root.querySelectorAll('[data-day]');if(dayBtns.length)s.days=[...dayBtns].filter(b=>b.getAttribute('aria-checked')==='true').map(b=>Number(b.dataset.day));
  const m=root.querySelector('[data-min][aria-checked="true"]');if(m)s.minutes=Number(m.dataset.min);
  const f=root.querySelector('#field');if(f)s.focusField=f.value.trim().slice(0,80);
  root.querySelectorAll('[data-lv]').forEach(x=>state.levels[x.dataset.lv]=x.value);
  return s;
}
function commitSettings(s,{skipped=false}={}){state.settings={completed:true,skipped,minutes:s.minutes||10,practice:'chat',focusField:s.focusField||'',interests:[],days:s.days?.length?s.days:DEFAULT_DAYS};save()}

/* ---------- actions ---------- */
function saveRecord(a,f){
  const q=session.q;
  const r={id:crypto.randomUUID?.()||String(Date.now()),date:dateISO(),track:session.track,level:state.levels[session.track],title:q.title,prompt:q.context,answer:a,score:f.score,minimum:f.min,alternative:f.alt,nuance:[...f.notes,f.nuance].filter(Boolean).join(' '),tags:f.tags,vocab:q.vocab||[],rewrite:'',historical:false,reviewed:false};
  state.records.unshift(r);session.recordId=r.id;save();
}
const ACTS={
  home:()=>{session=null;go('home')},
  start:()=>{const m=todayMission();startSession(m.track,m.topic,{withReview:reviewQueue().length>0})},
  'review-ok':()=>{const r=state.records.find(x=>x.id===session.review.id);if(r){r.reviewed=true;save()}toast('✓ 복습 끝 · 힌트 없이 떠올렸어요');go('brief')},
  'review-again':()=>{toast('다음에 한 번 더 볼게요');go('brief')},
  brief:()=>go('brief'),
  'to-answer':()=>go('answer'),
  answer:()=>{session.draft=session.first||session.draft;go('answer')},
  submit:()=>{const a=$('#answer').value.trim();if(!a){toast('답변을 먼저 적어 주세요');return}session.first=a;session.second=null;currentTrack=session.track;session.feedback=analyse(session.q,a);if(session.recordId){const r=state.records.find(x=>x.id===session.recordId);if(r){Object.assign(r,{answer:a,score:session.feedback.score,minimum:session.feedback.min,tags:session.feedback.tags,rewrite:''});save()}}else saveRecord(a,session.feedback);go('feedback')},
  feedback:()=>go('feedback'),
  'to-rewrite':()=>go('rewrite'),
  resubmit:()=>{const a=$('#rewrite').value.trim();if(!a){toast('고친 답을 적어 주세요');return}session.second=a;currentTrack=session.track;session.feedback=analyse(session.q,a);const r=state.records.find(x=>x.id===session.recordId);if(r){r.rewrite=a;r.score=Math.max(r.score??0,session.feedback.score);save()}go('feedback')},
  finish:()=>{if(view==='rewrite'){const v=$('#rewrite').value.trim();const r=state.records.find(x=>x.id===session.recordId);if(r&&v&&v!==session.first){r.rewrite=v;save()}}go('done')},
  'save-settings':()=>{const s=readForm();if(!s.days.length){toast('요일을 하루 이상 골라 주세요');return}commitSettings(s);toast('저장했어요')},
  md:async()=>{const text=toMarkdown();try{await navigator.clipboard.writeText(text)}catch(e){const ta=document.createElement('textarea');ta.value=text;document.body.append(ta);ta.select();document.execCommand('copy');ta.remove()}toast('Markdown을 복사했어요')},
  json:()=>exportJson(),
  clear:()=>{if(confirm('이 브라우저의 기록과 설정을 모두 지울까요? 되돌릴 수 없어요.')){localStorage.removeItem(KEY);state=structuredClone(seed);session={setupStep:1};go('setup');toast('이 기기의 기록을 지웠어요')}},
  'setup-next':()=>{const s=readForm();state.settings={...s,completed:false};session.setupStep++;render()},
  'setup-back':()=>{const s=readForm();state.settings={...s,completed:false};session.setupStep--;render()},
  'setup-skip':()=>{commitSettings({days:DEFAULT_DAYS,minutes:10,focusField:''},{skipped:true});session=null;go('home')},
  'setup-save':()=>{const s=readForm();if(!s.days.length){toast('요일을 하루 이상 골라 주세요');return}commitSettings(s);session=null;go('home');toast('준비됐어요. 오늘의 미션부터 해 볼까요?')},
};

document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act],[data-go],[data-folder],[data-topic],[data-level],[data-box],[data-reviewed],[data-day],[data-min]');if(!el)return;
  const d=el.dataset;
  if(d.act&&ACTS[d.act]){if(view==='answer'&&$('#answer'))session.draft=$('#answer').value;ACTS[d.act]();return}
  if(d.go){session=null;go(d.go);return}
  if(d.folder){pickTrack=d.folder;go('folder');return}
  if(d.topic){startSession(pickTrack,Number(d.topic));return}
  if(d.level){state.levels[pickTrack]=d.level;save();return}
  if(d.box){boxTab=d.box;render();return}
  if(d.reviewed){const r=state.records.find(x=>x.id===d.reviewed);if(r){r.reviewed=true;save();toast('복습 끝으로 표시했어요')}return}
  if(d.day){el.setAttribute('aria-checked',el.getAttribute('aria-checked')==='true'?'false':'true');return}
  if(d.min){el.parentElement.querySelectorAll('[data-min]').forEach(b=>b.setAttribute('aria-checked',b===el?'true':'false'));return}
});
document.addEventListener('change',e=>{if(e.target.id==='import'&&e.target.files[0])importJson(e.target.files[0])});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&['brief','answer','review'].includes(view))ACTS.home()});

if(!state.settings?.completed){session={setupStep:1};view='setup'}
render();

})();
