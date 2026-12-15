(() => {
"use strict";
const $=id=>document.getElementById(id);
const photos=[
["P01_shoes.webp","작은 신발","이렇게 작은 신발이 있다고? 처음 샀을 때 존나 신기했는데."],
["P02_mugs.webp","우리 셋의 아침","우리 셋. 컵도 세 개. 이제 이게 당연한 풍경이네."],
["P03_home.webp","우리가 사는 집","집에 가면 여보가 있어. 예전엔 상상도 못 했지."],
["P04_nursery.webp","최시우의 방","내 새끼 방. 준비할 때부터 신났었거든."],
["P05_family.webp","첫 가족사진","우리 가족 첫 사진. 평생 안 바꿀 거야."]];
const searches=[
["서울 프라이빗 웨딩홀","하객은 여보가 원하는 만큼만. 남들한테 보여 주려고 하는 것도 아닌데."],
["졸업식 이후 결혼식 날짜","졸업식 끝나고 언제가 좋을까. 여보 강의 일정부터 봐야지."],
["약혼반지 사이즈 재는 법","몰래 재는 건 왜 이렇게 어렵냐. 눈치채면 서프라이즈가 아니잖아."],
["신혼여행 추천 여행지","시우랑 같이 갈 수 있는 곳도 알아봐야겠다. 여보가 가고 싶은 데가 우선이고."],
["아이와 함께하는 가족 웨딩 촬영","우리 아들 정장도 맞춰야지. 셋이 같이 찍는 사진은 좀 많이 남기고 싶어."]];
const checklist=["여보 좋아하는 차 챙기기","향수 냄새 강한 곳 피하기","늦게 퇴근하면 데리러 가기","시우 예방접종 일정 챙기기","담배 다시 피우지 않기","졸업하자마자 결혼하기"];
const memories=[
["왼손 약지","군대 다녀와서 복학한 첫 학기였어. 교수님이 강의실에 들어오는 순간부터 딴 데 눈이 안 가더라. 강의 끝나고 말이라도 걸어 볼까 했는데 왼손 약지에 반지가 있었어. 씨발, 내가 못 갖는 게 있다는 걸 그날 처음 알았지. 그래도 남의 아내한테 무슨 짓을 할 수는 없잖아. 그 학기는 수업 시간만 기다렸어."],
["이혼했다고","배가 제법 불러 있던 여보가 저녁 교정 벤치에서 울고 있었어. 이혼했다는 말에 나도 모르게 목소리가 커졌지. 놀란 얼굴을 보고 바로 사과했어. 씨발, 내가 화낼 일이 아닌데. 한참 옆에 앉아 있다가 말했어. 이제 혼자 있지 말라고. 나한테 기대도 된다고. 그날 약속했지. 평생 옆에 있겠다고."],
["아빠가 된 날","탯줄을 자르는데 손에 땀이 그렇게 나더라. 처음 안아 본 시우는 너무 작아서 어디에 손을 둬야 할지도 몰랐어. 내 손가락을 움켜쥐는데 괜히 눈물이 났지. 여보한테 수고했다고 말하고 다시 애 얼굴을 봤어. 누가 뭐래도 내 아들이야. 그날부터 내가 지켜야 할 사람이 둘이 됐어."]];
const voice=["처음엔 여보가 내 담당 교수님이었잖아.","왼손에 반지 낀 여자한테 반해서 씨발, 나도 참 답이 없었지.","그땐 같은 집에서 아침을 먹고 우리 아들 재울 날이 올 줄 몰랐어.","요즘은 시우 잠들면 여보 옆에 눕는 게 제일 좋다.","졸업할 때까지만 조금 기다려 줘.","앞으로도 매일 집에 와서 둘 다 안아 주고 싶어.","여보, 사랑해. 진짜 많이."];
const ending="처음 봤을 때는 내 마음대로 바랄 수 있는 게 하나도 없었어. 교수님이 웃어 주면 그걸로 하루를 버텼지. 지금은 같은 집에서 눈을 뜨고, 아침마다 여보랑 시우 얼굴을 봐. 예전 같았으면 집에 일찍 들어갈 생각도 안 했을 텐데 요즘은 밖에 있으면 존나 빨리 집에 가고 싶어. 시우는 처음 품에 안았던 날부터 내 아들이었어. 그건 앞으로도 안 바뀌어. 반지는 미리 사 뒀다. 아직 보여 주면 안 되니까 잘 숨겨 놔야지. 졸업하면 여보한테 제대로 청혼할 거야. 매일 둘 곁에서 살고 싶어. 시우 크는 것도 같이 보고, 여보 늙어 가는 것도 옆에서 보고 싶다. 사랑해, 여보.";
const apps=[
{id:"contact",name:"연락처",sub:"여보♥",keys:["call","message"],icon:"<circle cx='12' cy='8' r='3.5'/><path d='M5 21v-3a7 7 0 0 1 14 0v3'/>"},
{id:"gallery",name:"사진첩",sub:"우리 셋",keys:photos.map((_,i)=>"p"+i),icon:"<rect x='3' y='3' width='18' height='18' rx='3'/><circle cx='8' cy='8' r='1.5'/><path d='m4 17 5-5 4 4 4-5 4 5'/>"},
{id:"search",name:"검색 기록",sub:"결혼 준비",keys:searches.map((_,i)=>"s"+i),icon:"<circle cx='10.5' cy='10.5' r='6.5'/><path d='m16 16 5 5'/>"},
{id:"notes",name:"개인 메모",sub:"절대 잊지 말 것",keys:["checklist",...memories.map((_,i)=>"m"+i)],icon:"<rect x='5' y='3' width='14' height='18' rx='2'/><path d='M8 8h8M8 12h8M8 16h5'/>"},
{id:"voice",name:"음성 메모",sub:"녹음하지 못한 말",keys:["voice"],icon:"<rect x='9' y='3' width='6' height='12' rx='3'/><path d='M5 11v1a7 7 0 0 0 14 0v-1M12 19v3m-4 0h8'/>"}];
const allKeys=apps.flatMap(a=>a.keys), storeKey="leon.hyunsung.private.v1";
let storageAvailable=true, data={read:[],checks:[]};
try {const saved=JSON.parse(localStorage.getItem(storeKey)||"null");if(saved){data.read=Array.isArray(saved.read)?saved.read.filter(k=>allKeys.includes(k)):[];data.checks=Array.isArray(saved.checks)?saved.checks.filter(i=>Number.isInteger(i)&&i>=0&&i<checklist.length):[];}}catch{storageAvailable=false;}
const read=new Set(data.read), checks=new Set(data.checks);
const done=a=>a.keys.every(k=>read.has(k));
const unlocked=()=>allKeys.every(k=>read.has(k));
const completed=()=>apps.filter(done).length;
function save(){try{localStorage.setItem(storeKey,JSON.stringify({read:[...read],checks:[...checks]}));}catch{storageAvailable=false;}updateMain();}
function mark(k){if(!read.has(k)){read.add(k);save();}}
function updateMain(){$("mainProgress").textContent=`열람 기록 ${completed()} / 5${unlocked()?" · 비공개 기록 해금":""}`;}
const dialog=$("phoneDialog"),screen=$("screen");
let page="lock", stack=[], photoIndex=0, openSearch=-1, openMemory=-1, contactAction="", timer=null, playing=false, voiceCount=0;
const svg=(body,cls="")=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const iconLock=svg("<rect x='5' y='10' width='14' height='11' rx='2'/><path d='M8 10V7a4 4 0 0 1 8 0v3M12 14v3'/>","lock-symbol");
const button=(label,action,cls="secondary",extra="")=>`<button type="button" class="${cls}" data-action="${action}" ${extra}>${label}</button>`;
function title(eng,kor,sub=""){return `<p class="kicker">${eng}</p><h2>${kor}</h2>${sub?`<p class="muted">${sub}</p>`:""}`;}
function readCounter(a){return `<p class="read-counter">열람 ${a.keys.filter(k=>read.has(k)).length} / ${a.keys.length}</p>`;}
function time(){const d=new Date();return `${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`;}
function stopVoice(){if(timer!==null)clearTimeout(timer);timer=null;playing=false;}
function go(next,push=true){if(page==="voice"&&next!=="voice")stopVoice();if(push)stack.push(page);page=next;render();screen.scrollTop=0;screen.focus({preventScroll:true});}
function back(){if(page==="lock")return;if(page==="home"){go("lock",false);stack=[];return;}const prev=stack.pop()||"home";go(prev,false);}
function home(){if(page==="lock")return;stack=[];go("home",false);}
function render(){
 $("clock").textContent=time();$("screenLabel").textContent=({lock:"PRIVATE",home:"HOME",contact:"CONTACT",gallery:"ALBUM",photo:"PHOTO",search:"SEARCH",notes:"MEMO",voice:"VOICE MEMO",ending:"PRIVATE / 06"})[page];
 $("backBtn").disabled=page==="lock";$("homeBtn").disabled=page==="lock";
 let html="";
 switch(page){
 case "lock":html=`<div class="lock">${iconLock}<p>CHOI HYUNSUNG</p><div class="lock-time">${time()}</div><p>개인 휴대전화</p>${button("잠금 해제","unlock","primary")}<p class="muted">비밀번호 없이 열 수 있습니다.</p></div>`;break;
 case "home":html=title("MY PHONE","현성의 휴대전화","누구에게도 보여 준 적 없는 기록.")+`<div class="app-grid">${apps.map(a=>`<button class="app-tile" type="button" data-action="app:${a.id}" aria-label="${a.name}${done(a)?" · 열람 완료":""}"><span class="app-icon">${svg(a.icon)}${done(a)?'<span class="done-dot" aria-hidden="true">✓</span>':""}</span><span>${a.name}</span></button>`).join("")}</div><div class="progress-card"><div class="progress-title"><span>개인 기록</span><span class="gold">${completed()} / 5 앱</span></div><div class="progress-track" role="progressbar" aria-label="전체 열람 진행률" aria-valuemin="0" aria-valuemax="${allKeys.length}" aria-valuenow="${read.size}"><span style="width:${read.size/allKeys.length*100}%"></span></div><p>세부 기록 ${read.size} / ${allKeys.length} · 각 앱의 기록을 모두 열어 보세요.</p>${button(unlocked()?"아직 건네지 못한 반지 열기":"잠겨 있는 비공개 기록","ending",unlocked()?"primary ending-link":"secondary ending-link",unlocked()?"":"disabled")}</div>${storageAvailable?"":'<p class="muted">이 브라우저에서는 열람 기록을 저장할 수 없습니다.</p>'}${button("처음부터 보기","reset","text-button home-reset")}`;break;
 case "contact":html=title("FAVORITE","연락처")+`<div class="contact"><div class="avatar" aria-hidden="true">♥</div><h2>여보♥</h2><p class="gold">♥ 즐겨찾기</p><div class="contact-actions">${button("통화","call")}${button("문자","message")}</div></div><div class="panel"><p class="muted">연락처 메모</p><p>전화 끊기 전에 사랑한다고 말하기.</p></div><div aria-live="polite">${contactAction?`<div class="bubble">${contactAction==="call"?"여보, 보고 싶어서 전화했지.":"밥 먹었어? 사랑해♥"}</div><p class="muted">가상의 ${contactAction==="call"?"통화":"문자"} 기록 · 실제 전송 없음</p>`:""}</div>${readCounter(apps[0])}`;break;
 case "gallery":html=title("OUR FAMILY","우리 셋","사진 5장")+`<div class="gallery">${photos.map((p,i)=>`<button type="button" class="photo-card" data-action="photo:${i}"><img src="./assets/${p[0]}" alt="${p[1]}"><span>${p[1]}</span>${read.has("p"+i)?'<span class="read-mark" aria-label="열람 완료">✓</span>':""}</button>`).join("")}</div>${readCounter(apps[1])}`;break;
 case "photo":{const p=photos[photoIndex];html=`<div class="photo-number"><span class="muted">${String(photoIndex+1).padStart(2,"0")} / 05</span>${button("사진 닫기","closePhoto")}</div>`+title("OUR FAMILY",p[1])+`<img class="large-photo" src="./assets/${p[0]}" alt="${p[1]}"><div class="panel"><p class="muted">현성의 코멘트</p><p>${p[2]}</p></div><div class="actions">${button("‹ 이전 사진","prevPhoto","secondary",photoIndex===0?"disabled":"")}${button("다음 사진 ›","nextPhoto","secondary",photoIndex===4?"disabled":"")}</div>`;break;}
 case "search":html=title("RECENT SEARCHES","결혼 준비","최근 검색 기록 · 비공개")+`<div class="record-list">${searches.map((s,i)=>`<div>${button(`<span class="record-icon">⌕</span><span>${s[0]}</span><span class="trail">${openSearch===i?"−":read.has("s"+i)?"✓":"+"}</span>`,"search:"+i,"record-button",`aria-expanded="${openSearch===i}"`)}${openSearch===i?`<div class="record-reveal"><p>${s[1]}</p></div>`:""}</div>`).join("")}</div><div class="panel"><p>씨발, 졸업이 이렇게 멀게 느껴질 줄이야.</p></div>${readCounter(apps[2])}`;break;
 case "notes":html=title("PERSONAL NOTES","절대 잊지 말 것")+`<div class="checklist">${checklist.map((t,i)=>`<label><input type="checkbox" data-check="${i}" ${checks.has(i)?"checked":""}><span>${t}</span></label>`).join("")}</div><p class="kicker">PRIVATE MEMORIES</p><h3>비공개 과거 기록</h3><p class="muted">현성이 남긴 과거 회상 세 편.</p><div class="record-list">${memories.map((m,i)=>`<div>${button(`<span class="record-icon">${String(i+1).padStart(2,"0")}</span><span>${m[0]}</span><span class="trail">${openMemory===i?"−":read.has("m"+i)?"✓":"+"}</span>`,"memory:"+i,"record-button",`aria-expanded="${openMemory===i}"`)}${openMemory===i?`<div class="record-reveal"><p class="muted">과거 회상</p><p>${m[1]}</p></div>`:""}</div>`).join("")}</div>${readCounter(apps[3])}`;break;
 case "voice":html=title("UNRECORDED","녹음하지 못한 말","텍스트로만 재생되는 개인 기록.")+`<div class="voice-wave" aria-hidden="true">${[14,26,38,19,48,30,15,52,34,23,45,18,32,56,22,40,17,29,13,38,24].map(n=>`<span style="height:${n}px"></span>`).join("")}</div><p class="voice-status" id="voiceStatus"></p><div class="voice-text" id="voiceText" aria-live="polite"></div><div class="actions">${button("재생","play","primary",'id="playBtn"')}${button("다시 보기","replay")}</div><p class="muted">실제 음성 파일은 재생되지 않습니다.</p>${readCounter(apps[4])}`;break;
 case "ending":html=`<article class="ending">${title("PRIVATE / UNLOCKED","아직 건네지 못한 반지","졸업 후, 그날을 위해.")}<img class="large-photo" src="./assets/E01_ringbox.webp" alt="검은 벨벳 상자 안에 담긴 약혼반지"><p>${ending}</p><p class="closing-line">그 여자를 사랑했더니,<br>아이까지 사랑하게 됐다.</p><p class="disclaimer">아직 반지는 건네지 않았다. 청혼 전의 비공개 기록이다.</p>${button("홈 화면으로","home","primary")}</article>`;break;
 }
 screen.innerHTML=html;if(page==="voice")updateVoice();
}
function updateVoice(){if(page!=="voice")return;$("voiceText").textContent=voice.slice(0,voiceCount).join("\n\n")||"재생 버튼을 누르면 기록이 나타납니다.";$("voiceStatus").textContent=playing?`재생 중 · ${voiceCount} / ${voice.length}`:voiceCount===voice.length?"재생 완료":voiceCount?"일시 정지":"재생 대기";$("playBtn").textContent=playing?"일시 정지":voiceCount===voice.length?"다시 재생":voiceCount?"이어서 재생":"재생";}
function tick(){if(!playing||page!=="voice")return;voiceCount++;if(voiceCount>=voice.length){voiceCount=voice.length;stopVoice();mark("voice");render();return;}updateVoice();timer=setTimeout(tick,Math.max(1200,voice[voiceCount-1].length*85));}
function play(){if(playing){stopVoice();updateVoice();return;}if(voiceCount===voice.length)voiceCount=0;playing=true;tick();}
function reset(){if(!window.confirm("열람 기록과 체크리스트를 모두 지우고 처음부터 볼까요?"))return;stopVoice();read.clear();checks.clear();voiceCount=0;openSearch=-1;openMemory=-1;contactAction="";stack=[];save();if(dialog.open)go("lock",false);}
function showPhoto(i){if(i<0||i>=photos.length)return;photoIndex=i;mark("p"+i);go("photo",page!=="photo");}
function openPhone(){page="lock";stack=[];render();dialog.showModal();document.body.classList.add("modal-open");screen.focus();}
function closePhone(){if(dialog.open)dialog.close();}
$("openPhone").addEventListener("click",openPhone);$("closeBtn").addEventListener("click",closePhone);$("backBtn").addEventListener("click",back);$("homeBtn").addEventListener("click",home);$("resetMain").addEventListener("click",reset);
dialog.addEventListener("click",e=>{if(e.target===dialog)closePhone();});
dialog.addEventListener("close",()=>{stopVoice();document.body.classList.remove("modal-open");$("openPhone").focus({preventScroll:true});});
screen.addEventListener("change",e=>{if(e.target.matches("[data-check]")){const i=Number(e.target.dataset.check);if(e.target.checked)checks.add(i);else checks.delete(i);save();}});
screen.addEventListener("click",e=>{
 const b=e.target.closest("button[data-action]");if(!b||b.disabled)return;
 const a=b.dataset.action;
 if(a==="unlock"){stack=[];go("home",false);}
 else if(a.startsWith("app:")){const target=a.slice(4);if(target==="notes")mark("checklist");go(target);}
 else if(a==="call"||a==="message"){contactAction=a;mark(a);render();screen.querySelector(`[data-action="${a}"]`).focus({preventScroll:true});}
 else if(a.startsWith("photo:"))showPhoto(Number(a.slice(6)));
 else if(a==="prevPhoto")showPhoto(photoIndex-1);
 else if(a==="nextPhoto")showPhoto(photoIndex+1);
 else if(a==="closePhoto")back();
 else if(a.startsWith("search:")){const i=Number(a.slice(7));openSearch=openSearch===i?-1:i;if(openSearch>=0)mark("s"+i);render();screen.querySelector(`[data-action="${a}"]`).focus({preventScroll:true});}
 else if(a.startsWith("memory:")){const i=Number(a.slice(7));openMemory=openMemory===i?-1:i;if(openMemory>=0)mark("m"+i);render();screen.querySelector(`[data-action="${a}"]`).focus({preventScroll:true});}
 else if(a==="play")play();
 else if(a==="replay"){stopVoice();voiceCount=0;play();}
 else if(a==="ending"&&unlocked())go("ending");
 else if(a==="home")home();
 else if(a==="reset")reset();
});
updateMain();render();
})();
