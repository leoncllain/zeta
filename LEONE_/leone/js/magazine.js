'use strict';
const $=s=>document.querySelector(s);
const chapters=[[1,'표지'],[2,'목차 및 편집장 서문'],[3,'신우림 프로필'],[4,'WHITE & GOLD'],[6,'단독 인터뷰'],[8,'BLACK & RED'],[10,'EROS'],[12,'신우림의 취향'],[13,'MONOCHROME'],[15,'촬영 비하인드'],[16,'뒤표지']];
const captions={'A01':'화이트 & 골드 표지','B01':'블랙 & 레드 뒤표지','A02-1':'창가의 빛','A02-2':'금박 의자','A02-3':'흰 꽃잎 위','B02-1':'가죽 장갑','B02-2':'붉은 실크','B02-3':'짓눌린 장미','C01-1':'대리석 신전','C01-2':'흰 날개','C01-3':'금빛 화살','D01-1':'손가락 사이','D01-2':'거꾸로 앉은 의자','D01-3':'물에 젖은 얼굴','E01':'인터뷰 — 소파에 앉아','E02':'대기실 — 거울 앞 의상 점검','E03':'화보 촬영 중','E04':'촬영을 마치고','F01':'붉은 장미','F02':'흰 장미','F03':'에로스 조각상','F04':'금빛 손거울'};
const objects=[
['F01','RED ROSE','화려한 꽃일수록 시들었을 때 초라해 보여요. 그래서 피어 있을 때 충분히 감상해 둬야죠.'],
['F02','WHITE ROSE','아무것도 더하지 않아도 아름다운 것. 그런 아름다움이 좋아요.'],
['F03','EROS','늙지도, 변하지도 않잖아요. 가끔은 조각상이 부러워요.'],
['F04','MIRROR','거울은 거짓말하지 않으니까 좋아해요. 보고 싶지 않은 것까지 보여 준다는 게 흠이지만.']];
const interview=[
['본인이 아름답다고 생각하시나요?','네. 아니라고 하면 그게 더 이상하지 않을까요? 제가 매일 보는 얼굴인데요.'],
['아름다움에 대한 기준이 까다로운 편인가요?','상당히요. 사람마다 취향은 다르겠지만 제 취향만큼은 타협하고 싶지 않아요.'],
['외모를 유지하기 위해 특별히 노력하는 것이 있나요?','타고난 것도 관리하지 않으면 사라지잖아요. 제게 주어진 아름다움을 소홀히 하고 싶지는 않아요.'],
['외적인 아름다움과 내적인 아름다움 중 어느 쪽을 중요하게 생각하시나요?','내면까지 아름다우면 좋겠죠. 그런데 적어도 겉모습은 노력해서라도 가꿀 수 있으니까요. 속까지 아름다워지는 건 제법 어려운 일이더라고요.'],
['아름다운 사람을 만나면 어떤 기분이 드나요?','오래 보고 싶어요. 어떤 표정을 짓는지, 웃을 때는 어떤 얼굴인지. 아름다운 얼굴은 아무리 봐도 질리지 않거든요.'],
['자신을 싫어하는 사람에게도 관심을 가질 수 있나요?','그럼요. 미움받는 게 꼭 나쁜 일일까요? 아무에게나 보여 주지 않는 표정을 제게만 보여 준다면 오히려 특별하잖아요.'],
['이상형이 궁금합니다.','아름다운 사람이요. 뻔한 대답인가요? 그런데 제가 다른 대답을 하면 거짓말이 될 것 같아서요.'],
['아름다움이 사라진 뒤에도 사랑할 수 있을까요?','글쎄요. 아직 겪어 보지 못한 일이라 함부로 말하고 싶지 않아요.'],
['영원히 간직하고 싶은 것이 있나요?','시들지 않는 꽃이 있다면 좋겠어요. 아무리 정성스럽게 돌봐도 꽃은 결국 시드니까요.'],
['마지막으로 독자들에게 한마디 부탁드립니다.','아름다운 것들을 많이 보고, 마음껏 사랑하세요. 오늘 여러분이 보신 것 중에 저도 포함되어 있으면 좋겠네요.']];
const photo=id=>`<button class="photo" data-image="${id}" aria-label="${captions[id]} 화보 확대"><img src="images/${id}.webp" alt="${captions[id]}" loading="lazy" decoding="async"></button>`;
const fig=id=>`<div>${photo(id)}<div class="image-caption">${captions[id]}</div></div>`;
const toc=()=>`<div class="toc-list">${chapters.map(([n,t])=>`<button data-page="${n}"><span>${t}</span><b>${String(n).padStart(2,'0')}</b></button>`).join('')}</div>`;
const qa=(from,to)=>`<div class="qa">${interview.slice(from,to).map(([q,a],i)=>`<article><h3><b>${String(from+i+1).padStart(2,'0')} LEONE.</b>${q}</h3><p><strong>신우림.</strong> ${a}</p></article>`).join('')}</div>`;
const running=(text)=>`<div class="running"><span>LEONE</span><span>${text}</span></div>`;
const page=(n,cls,html)=>`<section class="page ${n%2?'odd':'even'} ${cls}" aria-label="${n} 페이지" data-number="${n}"><div class="inner">${html}</div><div class="folio"><span>LEONE / DEC 2026</span><span>${String(n).padStart(2,'0')}</span></div></section>`;
const cover=(n,id)=>`<section class="page cover-page" data-number="${n}" aria-label="${captions[id]}">${photo(id)}</section>`;
const hero=(n,cls,title,sub,id,quote)=>page(n,'hero '+cls,`${running('FASHION EDITORIAL')}<h2 class="title">${title}</h2><p class="subtitle">${sub}</p>${photo(id)}<p class="quote">“${quote}”</p>`);
const duo=(n,cls,title,a,b,copy)=>page(n,'duo '+cls,`${running('SHIN WOORIM')}<div class="duo-photos">${fig(a)}${fig(b)}</div><h2 class="title">${title}</h2><p class="bodycopy">${copy}</p>`);
const pages=[
cover(1,'A01'),
page(2,'',`${running('CONTENTS')}<h2 class="title">Contents</h2>${toc()}<div class="editor"><p class="eyebrow">EDITOR'S LETTER</p><h2 class="kr-title">아름다움이라는 이름의 특권</h2></div><div class="bodycopy"><p>아름다운 얼굴을 가진 배우는 많다. 그러나 아름다움 자체를 삶의 이유처럼 여기는 배우는 드물다.</p><p>스물셋의 신우림은 자신이 아름답다는 사실을 부정하지 않는다. 그렇다고 그것을 자랑하기 위해 애쓰지도 않는다. 아름다운 것을 바라보고, 곁에 두고, 스스로도 그에 어울리는 사람이 되고자 한다.</p><p>이번 LEONE은 순수함과 퇴폐미, 우아함과 오만함이 공존하는 그의 모습을 네 가지 화보에 담았다.</p><p>아름다움을 사랑하는 남자, 신우림.<br>그에게 아름다움이란 무엇인가.</p></div>`),
page(3,'',`${running('COVER PERSONALITY')}<p class="eyebrow">The Art of Being Beautiful</p><h2 class="title">SHIN<br>WOORIM</h2><h3 class="kr-title">신우림</h3><div class="profile-grid"><div>${photo('A02-2')}</div><dl><dt>이름 / 직업</dt><dd>신우림 · 배우</dd><dt>나이 / 신체</dt><dd>23세 · 187cm · 72kg</dd><dt>헤어 / 눈동자</dt><dd>샴페인 금발 · 호박색</dd><dt>취미</dt><dd>미술관 관람, 향수 수집, 사진 촬영</dd><dt>좋아하는 것</dt><dd>생화, 조각상, 실크, 클래식 음악, 자연광</dd></dl></div><p class="quote">“아름답지 않은 것은 곁에 두지 않는다.”</p><p class="bodycopy">사랑의 신 에로스를 연상시키는 외모와 우아한 몸짓. 섬세한 이목구비와 나른한 눈빛은 배역과 화보 콘셉트에 따라 전혀 다른 매력을 만들어 낸다.</p>`),
hero(4,'','WHITE<br>& GOLD','The Innocence of Beauty','A02-1','아름다운 것에는 이유가 필요하지 않다.'),
duo(5,'','Innocence','A02-2','A02-3','아이보리와 금빛 햇살을 중심으로 신우림의 청초함과 우아함을 표현한다.'),
page(6,'interview',`${running('EXCLUSIVE INTERVIEW')}<div class="interview-head"><div><p class="eyebrow">EXCLUSIVE INTERVIEW</p><h2 class="title">The Art<br>of Beauty</h2><h3 class="kr-title">아름다움을 사랑하는 남자</h3></div>${photo('E01')}</div>${qa(0,5)}`),
page(7,'interview',`${running('EXCLUSIVE INTERVIEW')}<p class="eyebrow">SHIN WOORIM</p><h2 class="title" style="font-size:7cqw">A life in beauty</h2>${qa(5,10)}<p class="quote" style="font-size:3.7cqw">“아름다운 것들을 많이 보고, 마음껏 사랑하세요.”</p>`),
hero(8,'dark red','BLACK<br>& RED','Beauty Has No Mercy','B02-1','아름다움에 관해서라면 거짓말하고 싶지 않아요.'),
duo(9,'dark red','No Mercy','B02-2','B02-3','검은색과 진홍색으로 오만함, 퇴폐미, 감각적인 매력을 표현한다.'),
hero(10,'','EROS','The Face of a God','C01-1','아름다움을 빚어 낼 수 있다면, 신은 무슨 얼굴을 만들었을까.'),
duo(11,'','Divine Beauty','C01-2','C01-3','하얀 대리석과 금빛 장식, 고전 조각을 연상시키는 신화적 이미지의 화보.'),
page(12,'',`${running('OBJECTS OF DESIRE')}<h2 class="title">Objects<br>of Desire</h2><h3 class="kr-title">신우림의 취향</h3><p class="bodycopy">사물을 클릭하면 신우림의 코멘트를 읽을 수 있습니다.</p><div class="objects">${objects.map(([id,en])=>`<button class="object" data-image="${id}"><img src="images/${id}.webp" alt="${captions[id]}" loading="lazy"><strong>${en}</strong><span>${captions[id]} ↗</span></button>`).join('')}</div>`),
hero(13,'mono','MONO-<br>CHROME','Beyond the Reflection','D01-1','색을 모두 지워도 아름다운 것은 아름답다.'),
duo(14,'mono','Beyond the Reflection','D01-2','D01-3','흑백의 강한 명암을 통해 신우림의 이목구비와 표정에 집중한다.'),
page(15,'behind',`${running('BEHIND THE SCENES')}<h2 class="title" style="font-size:8cqw">Behind<br>the Scenes</h2><h3 class="kr-title">카메라 밖의 신우림</h3><div class="behind-photos">${fig('E02')}${fig('E03')}${fig('E04')}</div><div class="bodycopy"><p>촬영은 아침부터 저녁까지 이어졌다. 네 가지 콘셉트에 맞춰 의상과 조명, 세트를 바꾸는 동안 신우림은 흐트러짐 없는 모습으로 촬영에 임했다.</p><p>거울 앞에서 직접 옷매무새를 다듬고, 모니터를 보며 빛의 방향과 자신의 표정을 세심하게 점검했다. 미세한 차이에도 예민했지만 스태프들에게는 언제나 부드러운 목소리로 의견을 전했다.</p><p>마지막 촬영이 끝나자 그는 현장의 스태프 한 사람 한 사람에게 감사 인사를 건넸다. 이후 어깨에 담요를 걸친 채 스튜디오 한쪽에 앉아 잠시 눈을 감았다.</p><p>그날 카메라에 담긴 것은 화려한 배우의 모습만이 아니었다. 하루의 긴장을 내려놓은 스물셋 청년의 모습 역시 아름다웠다.</p></div>`),
cover(16,'B01')];
const mobile=matchMedia('(max-width:760px)'), reduce=matchMedia('(prefers-reduced-motion:reduce)');
const book=$('#book'), modal=$('#modal'); const key='leone-beauty-dec2026-page';
let index=1;try{index=Math.max(1,Math.min(16,Number(localStorage.getItem(key))||1))}catch{}
function group(n){if(mobile.matches||n===1||n===16)return[n];let left=n%2?n-1:n;return[left,left+1]}
function render(next=index,animate=false){
 next=Math.max(1,Math.min(16,Number(next)||1)); const old=group(index), newg=group(next), forward=next>index;
 let leaf=null,offset=0;
 if(animate&&!reduce.matches&&old.join()!=newg.join()){
  const el=book.querySelector(`[data-number="${forward?old.at(-1):old[0]}"]`);
  if(el){leaf=el.cloneNode(true);leaf.inert=true;leaf.setAttribute('aria-hidden','true');offset=el.offsetLeft;leaf.classList.add('turning');if(!forward)leaf.classList.add('back');leaf.style.left=offset+'px';}
 }
 index=next;book.innerHTML=newg.map(n=>pages[n-1]).join('');try{localStorage.setItem(key,index)}catch{}
 if(leaf){book.append(leaf);setTimeout(()=>leaf.remove(),560)}
 $('#page-count').textContent=newg.map(n=>String(n).padStart(2,'0')).join('–')+' / 16';
 $('#slider').value=index;$('#slider').setAttribute('aria-valuetext',newg.join('–')+' 페이지');
 $('#chapter').textContent=chapters.filter(([n])=>n<=index).at(-1)[1];
 $('#prev').disabled=newg[0]===1;$('#next').disabled=newg.at(-1)===16;
}
function turn(dir){let g=group(index);const n=dir>0?g.at(-1)+1:g[0]-1;if(n>=1&&n<=16){render(n,true);if(mobile.matches)window.scrollTo(0,0)}}
$('#prev').onclick=()=>turn(-1);$('#next').onclick=()=>turn(1);$('#cover').onclick=()=>render(1,true);
$('#slider').oninput=e=>render(e.target.value);mobile.addEventListener('change',()=>render());
function showModal(title,content,canFull){$('#modal-title').textContent=title;$('#modal-content').innerHTML=content;$('#modal-full').hidden=!canFull;if(!modal.open)modal.showModal();}
function showImage(id){const item=objects.find(x=>x[0]===id);showModal(captions[id],`<img class="modal-image" src="images/${id}.full.webp" alt="${captions[id]}">${item?`<p class="modal-comment">“${item[2]}” <br>— 신우림</p>`:''}`,true)}
function closeModal(){if(document.fullscreenElement===modal)document.exitFullscreen().catch(()=>{});modal.classList.remove('expanded');modal.close()}
$('#contents').onclick=()=>showModal('LEONE · 목차',`<div class="modal-toc"><h2 class="title">Contents</h2>${toc()}</div>`,false);
$('#close-modal').onclick=closeModal;modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
async function full(el){try{if(document.fullscreenElement)await document.exitFullscreen();else if(el.requestFullscreen)await el.requestFullscreen();else {el.classList.toggle('expanded');}}catch{el.classList.toggle('expanded');}}
$('#full').onclick=()=>full(document.documentElement);$('#modal-full').onclick=()=>full(modal);
document.addEventListener('click',e=>{const image=e.target.closest('[data-image]');const jump=e.target.closest('[data-page]');if(image)showImage(image.dataset.image);if(jump){if(modal.open)closeModal();render(jump.dataset.page,true);window.scrollTo(0,0)}});
document.addEventListener('keydown',e=>{if(modal.open||['INPUT','TEXTAREA'].includes(e.target.tagName))return;if(e.key==='ArrowRight'){e.preventDefault();turn(1)}if(e.key==='ArrowLeft'){e.preventDefault();turn(-1)}if(e.key==='Home'){render(1);e.preventDefault()}if(e.key==='End'){render(16);e.preventDefault()}});
let touch=null,suppressUntil=0;book.addEventListener('touchstart',e=>{const t=e.changedTouches[0];touch={x:t.clientX,y:t.clientY}}, {passive:true});book.addEventListener('touchend',e=>{if(!touch||modal.open)return;const t=e.changedTouches[0],dx=t.clientX-touch.x,dy=t.clientY-touch.y;touch=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4){suppressUntil=Date.now()+400;turn(dx<0?1:-1)}},{passive:true});book.addEventListener('click',e=>{if(Date.now()<suppressUntil){e.stopPropagation();e.preventDefault()}},true);
render();
