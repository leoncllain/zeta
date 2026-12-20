const albums=[
['anna','안나 카레니나',['응접실에서의 차 한 잔','밤에 읽는 편지','여름 정원','모스크바 무도회','기차 여행']],
['vronsky','브론스키',['무도회의 초대','모스크바 기차역','손등에 입맞춤','경마 대회 전','눈보라 속 플랫폼']],
['karenin','카레닌',['기차역에서','벽난로 앞','경마 대회 관람석','촛불을 든 밤','서재에서']],
['kitty','키티',['응접실','저녁의 방문','정원에서의 독서','겨울 스케이트장','무도회']],
['anna-vronsky','안나와 브론스키',['볼로고예역의 눈보라','이탈리아의 화실','모스크바 무도회','오페라 극장','여름 정원']],
['anna-karenin','안나와 카레닌',['부부의 대화','경마 대회 관람석','공식 연회','기차역에서','눈 내리는 밤']]
];
const container=document.getElementById('albums');
for(const [id,name,captions] of albums){
 const section=document.createElement('section');section.className='album';section.id='album-'+id;
 const title=document.createElement('h3');title.textContent=name;section.append(title);
 const grid=document.createElement('div');grid.className='album-grid';
 captions.forEach((caption,i)=>{
 const figure=document.createElement('figure'),btn=document.createElement('button'),img=document.createElement('img'),cap=document.createElement('figcaption');
 btn.className='image-button';btn.dataset.src='assets/'+id+'-'+(i+1)+'.webp';btn.dataset.caption=name+' — '+caption;btn.setAttribute('aria-label',name+' '+caption+' 확대');
 img.src=btn.dataset.src;img.alt=name+' — '+caption;img.loading='lazy';img.decoding='async';btn.append(img);cap.textContent=caption;figure.append(btn,cap);grid.append(figure);
 });section.append(grid);container.append(section);
}
const dialog=document.getElementById('lightbox'),big=document.getElementById('large-image'),caption=document.getElementById('image-caption');
const pictures=[...document.querySelectorAll('button[data-src]')];let current=0,last=null;
function show(i){current=(i+pictures.length)%pictures.length;big.src=pictures[current].dataset.src;big.alt=pictures[current].dataset.caption;caption.textContent=pictures[current].dataset.caption;}
pictures.forEach((b,i)=>b.addEventListener('click',()=>{last=b;show(i);dialog.showModal();document.body.style.overflow='hidden';dialog.querySelector('.close').focus();}));
dialog.querySelector('.close').onclick=()=>dialog.close();
dialog.querySelector('.prev').onclick=()=>show(current-1);
dialog.querySelector('.next').onclick=()=>show(current+1);
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>{document.body.style.overflow='';last?.focus()});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(current-1)}else if(e.key==='ArrowRight'){e.preventDefault();show(current+1)}});
