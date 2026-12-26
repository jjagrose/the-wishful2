const products=[
 {id:7,name:'KG 포팅믹스 분갈이 흙 50L',price:18990,cat:'가드닝',img:'kg-potting-mix',tag:'NEW',fresh:true,source:'https://www.costco.co.kr/PatioLawnGarden/Garden-ToolsEquipment/FertilizersSoilGravels/KG-Potting-Mix-50L/p/636824',desc:'화분 분갈이와 가정 원예에 사용하는 50L 배양토입니다. 코코피트, 피트모스, 펄라이트 등을 포함합니다. 표시 가격은 코스트코 페이지에서 확인한 참고 가격이며 실제 판매 조건은 달라질 수 있습니다.'},
 {id:1,name:'화이트 세라믹 머그',price:18000,cat:'테이블웨어',img:'cup',tag:'BEST',fresh:true,best:true,desc:'부드러운 곡선과 깨끗한 화이트 컬러가 돋보이는 머그입니다.'},
 {id:2,name:'메탈 플로어 램프',price:89000,cat:'조명',img:'lamp',tag:'NEW',fresh:true,desc:'차분한 공간에 포인트를 더하는 메탈 플로어 램프입니다.'},
 {id:3,name:'글라스 센티드 캔들',price:24000,cat:'향 & 소품',img:'candle',tag:'BEST',best:true,desc:'은은한 빛으로 편안한 분위기를 만드는 글라스 캔들입니다.'},
 {id:4,name:'우드 스툴',price:59000,cat:'가구',img:'chair',tag:'NEW',fresh:true,desc:'담백한 나무 소재로 만든 실용적인 스툴입니다.'},
 {id:5,name:'글라스 플로어 베이스',price:32000,cat:'향 & 소품',img:'vase',best:true,desc:'드라이 플라워와 잘 어울리는 투명한 플로어 베이스입니다.'},
 {id:6,name:'라운지 체어 셀렉션',price:159000,cat:'가구',img:'linen',best:true,desc:'휴식 공간을 위한 라운지 체어 셀렉션입니다.'}
];
const categories=['전체','테이블웨어','조명','향 & 소품','가구','가드닝'];
const $=id=>document.getElementById(id);
const money=n=>n.toLocaleString('ko-KR')+'원';
const heartIcon=selected=>selected?'♥':'♡';
let favorites=[],cart=[];
try{favorites=JSON.parse(localStorage.getItem('wishful-favorites')||'[]');cart=JSON.parse(localStorage.getItem('wishful-cart')||'[]')}catch{}
if(!Array.isArray(favorites))favorites=[];
if(!Array.isArray(cart))cart=[];
cart=cart.filter(x=>products.some(p=>p.id===x.id)&&Number.isInteger(x.qty)&&x.qty>0);
let category='전체',view='all',query='',slide=0,timer;
function save(){try{localStorage.setItem('wishful-favorites',JSON.stringify(favorites));localStorage.setItem('wishful-cart',JSON.stringify(cart))}catch{} $('cartCount').textContent=cart.reduce((a,b)=>a+b.qty,0)}
function toast(msg){$('toast').textContent=msg;$('toast').style.display='block';clearTimeout(timer);timer=setTimeout(()=>$('toast').style.display='none',2200)}
function render(){
 $('filters').innerHTML='';
 categories.forEach(c=>{let b=document.createElement('button');b.textContent=c;b.className=c===category?'active':'';b.onclick=()=>{category=c;render()};$('filters').append(b)});
 let list=products.filter(p=>(category==='전체'||p.cat===category)&&(view==='all'||view==='new'&&p.fresh||view==='best'&&p.best||view==='wish'&&favorites.includes(p.id))&&(!query||(p.name+' '+p.cat).toLowerCase().includes(query.toLowerCase())));
 $('sectionTitle').textContent=query?'검색 결과':({all:'봄 추천 상품',new:'신상품',best:'베스트 상품',wish:'찜한 상품'})[view];
 $('grid').innerHTML='';
 list.forEach(p=>{
 let el=document.createElement('article');el.className='product';
 let selected=favorites.includes(p.id);
 el.innerHTML='<div class="photo"><img src="assets/'+p.img+'.jpg" alt="'+p.name+'">'+(p.tag?'<span class="badge">'+p.tag+'</span>':'')+'<button class="heart '+(selected?'selected':'')+'" aria-label="찜하기" aria-pressed="'+selected+'">'+heartIcon(selected)+'</button></div><div class="product-info"><div class="category">'+p.cat+'</div><button class="product-name">'+p.name+'</button><div class="price">'+money(p.price)+'</div></div>';
 el.querySelector('.photo').onclick=()=>detail(p.id);
 el.querySelector('.product-name').onclick=()=>detail(p.id);
 el.querySelector('.heart').onclick=e=>{e.stopPropagation();toggleWish(p.id)};
 $('grid').append(el);
 });
 $('empty').hidden=list.length>0;
}
function toggleWish(id){let has=favorites.includes(id);favorites=has?favorites.filter(x=>x!==id):[...favorites,id];save();render();toast(has?'찜 목록에서 삭제했어요':'찜 목록에 담았어요')}
function go(v){view=v;category='전체';query='';render();$('catalog').scrollIntoView({behavior:'smooth'});close()}
function panel(title,html){$('panelTitle').textContent=title;$('panelBody').innerHTML=html;if(!$('panel').open)$('panel').showModal()}
function close(){if($('panel').open)$('panel').close()}
function detail(id){let p=products.find(x=>x.id===id);panel(p.name,'<img class="panel-img" src="assets/'+p.img+'.jpg" alt="'+p.name+'"><p>'+p.desc+'</p>'+(p.source?'<p><a class="text-link" href="'+p.source+'" target="_blank" rel="noopener noreferrer">코스트코 상품 정보 ↗</a></p>':'')+'<p class="price">'+money(p.price)+'</p><button class="primary" id="addCart">장바구니 담기 ↗</button>');$('addCart').onclick=()=>{let row=cart.find(x=>x.id===id);if(row)row.qty++;else cart.push({id,qty:1});save();close();toast('장바구니에 담았어요')}}
function showCart(){
 let html=cart.length?cart.map(r=>{let p=products.find(x=>x.id===r.id);return '<div class="panel-row"><div>'+p.name+'<br><small>'+money(p.price*r.qty)+'</small></div><div><button data-qty="'+r.id+'" data-d="-1">−</button> '+r.qty+' <button data-qty="'+r.id+'" data-d="1">+</button></div></div>'}).join(''):'<p>장바구니가 비어 있어요.</p>';
 if(cart.length)html+='<p class="price">합계 '+money(cart.reduce((a,r)=>a+products.find(p=>p.id===r.id).price*r.qty,0))+'</p><button class="primary" id="checkout">주문 화면 보기 ↗</button>';
 panel('장바구니',html);
 $('panelBody').querySelectorAll('[data-qty]').forEach(b=>b.onclick=()=>{let r=cart.find(x=>x.id===Number(b.dataset.qty));r.qty+=Number(b.dataset.d);cart=cart.filter(x=>x.qty>0);save();showCart()});
 if($('checkout'))$('checkout').onclick=()=>{panel('주문 미리보기','<p>현재는 시연용 쇼핑몰입니다. 실제 결제는 연결되어 있지 않습니다.</p><p class="price">주문 금액 '+money(cart.reduce((a,r)=>a+products.find(p=>p.id===r.id).price*r.qty,0))+'</p><button class="primary" id="backCart">장바구니로 돌아가기</button>');$('backCart').onclick=showCart};
}
function story(){panel('더위시풀 이야기','<img class="panel-img" src="assets/linen.jpg" alt="햇살이 드는 거실"><p>더위시풀은 일상에 머무는 작은 아름다움을 고릅니다. 공간과 취향에 자연스럽게 어우러지는 라이프스타일 제품을 만나보세요.</p><button class="primary" id="storyShop">상품 둘러보기 ↗</button>');$('storyShop').onclick=()=>go('all')}
const slides=[
 {title:'꽃잎이 내려앉는<br><em>봄의 일상</em>',desc:'햇살과 꽃잎을 닮은 산뜻한 소품으로<br>당신의 공간에 봄을 초대하세요.',img:'hero',caption:'SPRING BLOOM',view:'all'},
 {title:'꽃으로 물드는<br><em>테이블</em>',desc:'화사한 색감과 함께하는<br>기분 좋은 봄날을 만나보세요.',img:'spring-bouquet',caption:'FLORAL EDIT',view:'new'},
 {title:'햇살을 닮은<br><em>셀렉션</em>',desc:'봄의 밝고 경쾌한 분위기를 담은<br>인기 아이템을 모았어요.',img:'spring-flowers',caption:'SUNNY DAYS',view:'best'}
];
function drawSlide(){let s=slides[slide];$('heroTitle').innerHTML=s.title;$('heroDesc').innerHTML=s.desc;$('heroImage').style.backgroundImage="url('assets/"+s.img+".jpg')";$('heroImage').querySelector('.image-caption').innerHTML='<span>0'+(slide+1)+'</span> / '+s.caption;$('slideNumber').textContent='0'+(slide+1)+' / 03'}
$('prev').onclick=()=>{slide=(slide+2)%3;drawSlide()};$('next').onclick=()=>{slide=(slide+1)%3;drawSlide()};$('heroAction').onclick=()=>go(slides[slide].view);
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>go(b.dataset.view));
$('allBtn').onclick=()=>go('all');$('storyBtn').onclick=story;$('storyMore').onclick=story;$('cartBtn').onclick=showCart;$('wishBtn').onclick=()=>go('wish');$('closePanel').onclick=close;
$('searchBtn').onclick=()=>{panel('상품 검색','<form id="searchForm"><input class="panel-input" id="searchInput" placeholder="상품명 또는 카테고리" required><p><button class="primary">검색하기</button></p></form>');$('searchInput').focus();$('searchForm').onsubmit=e=>{e.preventDefault();let q=$('searchInput').value.trim();go('all');query=q;render()}};
$('panel').addEventListener('click',e=>{if(e.target===$('panel'))close()});
save();render();drawSlide();

let petalsOn=true;
try{petalsOn=localStorage.getItem('wishful-petals')!=='off'}catch{}
function updatePetals(){
 $('petalLayer').classList.toggle('paused',!petalsOn);
 $('petalToggle').textContent=petalsOn?'꽃잎 끄기':'꽃잎 켜기';
 $('petalToggle').setAttribute('aria-pressed',String(petalsOn));
}
$('petalToggle').onclick=()=>{petalsOn=!petalsOn;try{localStorage.setItem('wishful-petals',petalsOn?'on':'off')}catch{}updatePetals()};
updatePetals();
