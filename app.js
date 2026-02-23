/* =============================================
   HomeSub — 토스·쏘카 UX 패턴 적용 앱 로직
============================================= */

// ── 제품 데이터 (기존 유지 + features 추가) ──
const PRODUCTS = [
  {
    id: 1, brand: 'LG', name: 'LG 오브제 냉장고', img: 'https://www.lgnewsroom.com/wp-content/uploads/2021/05/LG-Objet-Collection_Refrigerator.jpg',
    category: '냉장고', popular: true, isNew: false,
    rating: 4.8, reviews: 2413,
    features: [{ icon: '❄️', label: '무풍냉각' }, { icon: '⭐', label: '에너지1등급' }, { icon: '📦', label: '875L' }, { icon: '🔧', label: 'A/S보장' }],
    desc: '최신 푸드케어 기술과 오브제 디자인이 결합된 프리미엄 대형 냉장고. 독립 냉각 시스템으로 신선도를 최대한 유지합니다.',
    basePrice: { monthly: 89000, yearly: 79000, biennial: 69000 },
    specs: [['용량', '875L'], ['에너지등급', '1등급'], ['색상', '크림 화이트'], ['크기', '906×924×1794mm'], ['냉각', '인버터 리니어']],
  },
  {
    id: 2, brand: '삼성', name: '비스포크 세탁기', img: 'https://images.samsung.com/is/image/samsung/p6pim/kr/wf25cb8895bz/gallery/kr-bespoke-ai-washer-wf25cb8895bz-536968843?$720_576_PNG$',
    category: '세탁기', popular: true, isNew: false,
    rating: 4.7, reviews: 1870,
    features: [{ icon: '💧', label: '버블워시' }, { icon: '🤖', label: 'AI절약' }, { icon: '📦', label: '24kg' }, { icon: '🔇', label: '46dB' }],
    desc: '삼성 AI 에너지 절약 기능과 버블 기술이 어우러진 대용량 세탁기. 의류를 부드럽게 세탁하면서도 전기료를 최대 30% 절감합니다.',
    basePrice: { monthly: 55000, yearly: 48000, biennial: 42000 },
    specs: [['용량', '24kg'], ['방식', '드럼'], ['에너지등급', '1등급'], ['소음', '46dB'], ['크기', '600×600×850mm']],
  },
  {
    id: 3, brand: 'LG', name: '휘센 타워 에어컨', img: 'https://www.lgnewsroom.com/wp-content/uploads/2021/01/LG-WHISEN-Tower-Air-Conditioner-1.jpg',
    category: '에어컨', popular: true, isNew: false,
    rating: 4.9, reviews: 3211,
    features: [{ icon: '🌬️', label: '360°무풍' }, { icon: '📏', label: '18평형' }, { icon: '📱', label: 'ThinQ' }, { icon: '⭐', label: '에너지1등급' }],
    desc: '360° 무풍 기류로 직접 바람 없이 쾌적한 실내 환경을 만들어 줍니다. ThinQ 앱으로 어디서든 원격 제어가 가능합니다.',
    basePrice: { monthly: 78000, yearly: 68000, biennial: 62000 },
    specs: [['냉방면적', '18평'], ['소비전력', '1,935W'], ['소음', '19dB'], ['에너지등급', '1등급'], ['연결', 'Wi-Fi/ThinQ']],
  },
  {
    id: 4, brand: '다이슨', name: 'V15 Detect 청소기', img: 'https://www.dyson.co.kr/media/catalog/product/o/g/og_image_v15_detect_vacuum_cleaner.jpg',
    category: '청소기', popular: true, isNew: false,
    rating: 4.8, reviews: 4102,
    features: [{ icon: '🔦', label: '레이저감지' }, { icon: '⏱️', label: '60분' }, { icon: '🍃', label: 'HEPA필터' }, { icon: '💪', label: '230AW' }],
    desc: '레이저 감지 기술로 눈에 보이지 않는 먼지까지 놓치지 않습니다. 최대 60분 연속 사용 가능하며 HEPA 필터로 공기 정화까지.',
    basePrice: { monthly: 38000, yearly: 33000, biennial: 29000 },
    specs: [['흡입력', '230AW'], ['배터리', '60분'], ['필터', 'HEPA'], ['무게', '3.1kg'], ['충전', '3.5시간']],
  },
  {
    id: 5, brand: '삼성', name: '비스포크 AI 건조기', img: 'https://images.samsung.com/is/image/samsung/p6pim/kr/dv20cb8890bz/gallery/kr-bespoke-ai-dryer-dv20cb8890bz-536968843?$720_576_PNG$',
    category: '건조기', popular: false, isNew: true,
    rating: 4.6, reviews: 981,
    features: [{ icon: '🤖', label: 'AI코스' }, { icon: '🔥', label: '히트펌프' }, { icon: '📦', label: '19kg' }, { icon: '⭐', label: '에너지1등급' }],
    desc: '히트펌프 방식으로 옷감 손상 없이 빠르고 효율적으로 건조합니다. AI가 의류 종류를 자동 감지해 최적 코스를 추천합니다.',
    basePrice: { monthly: 52000, yearly: 46000, biennial: 40000 },
    specs: [['용량', '19kg'], ['방식', '히트펌프'], ['에너지등급', '1등급'], ['소음', '47dB'], ['크기', '600×670×850mm']],
  },
  {
    id: 6, brand: '코웨이', name: '공기청정기 노블', img: 'https://img.asiatoday.co.kr/file/2025y/09m/19d/2025091901001848300110251.jpg',
    category: '공기청정기', popular: true, isNew: false,
    rating: 4.7, reviews: 2890,
    features: [{ icon: '🧹', label: 'PM1.0감지' }, { icon: '🍃', label: 'HEPA13' }, { icon: '📏', label: '60㎡' }, { icon: '🌙', label: '수면모드' }],
    desc: '초미세먼지 PM1.0까지 감지하고 HEPA 13 필터로 99.97% 제거. 조용한 수면모드와 공간을 살리는 세련된 노블 디자인.',
    basePrice: { monthly: 28000, yearly: 24000, biennial: 21000 },
    specs: [['적용면적', '60㎡'], ['필터', 'HEPA 13'], ['소음', '22~55dB'], ['PM1.0', '감지 가능'], ['크기', '260×260×770mm']],
  },
  {
    id: 7, brand: '코웨이', name: '코웨이 아이콘 정수기 2', img: 'https://it-it.coway.com/media/wysiwyg/icon-water-purifier-2-main.jpg',
    category: '정수기', popular: false, isNew: false,
    rating: 4.5, reviews: 765,
    features: [{ icon: '🌡️', label: '3단온도' }, { icon: '💧', label: '직수형' }, { icon: '🔬', label: '역삼투' }, { icon: '✅', label: 'NSF인증' }],
    desc: '3단 온도 조절과 직수형 필터로 언제나 깨끗하고 맛있는 물을. 터치 하나로 냉수/상온/온수 즉시 추출.',
    basePrice: { monthly: 21000, yearly: 18500, biennial: 16000 },
    specs: [['타입', '직수형'], ['온도', '냉·상온·온 3단'], ['필터', '미세역삼투'], ['크기', '170×390×480mm'], ['인증', 'NSF 58']],
  },
  {
    id: 8, brand: '삼성', name: '비스포크 AI 스팀 로봇청소기', img: 'https://images.samsung.com/is/image/samsung/p6pim/kr/vr7md97716g/gallery/kr-bespoke-jet-bot-ai-steam-vr7md97716g-540168843?$720_576_PNG$',
    category: '청소기', popular: true, isNew: false,
    rating: 4.8, reviews: 3350,
    features: [{ icon: '📡', label: 'LiDAR' }, { icon: '🗑️', label: '자동비우기' }, { icon: '🤖', label: 'AI회피' }, { icon: '⏱️', label: '300분' }],
    desc: 'LiDAR 센서와 AI 장애물 인식으로 정밀하게 공간을 청소합니다. 자동 수거함으로 최대 60일간 비울 필요 없습니다.',
    basePrice: { monthly: 59000, yearly: 52000, biennial: 46000 },
    specs: [['흡입력', '110W'], ['배터리', '300분'], ['장애물', 'AI카메라'], ['수거함', '자동'], ['크기', '326×326×92mm']],
  },
  {
    id: 9, brand: 'LG', name: '스타일러 슬림온', img: 'https://www.lgnewsroom.com/wp-content/uploads/2021/05/LG-Objet-Collection_Styler.jpg',
    category: '의류관리기', popular: false, isNew: true,
    rating: 4.6, reviews: 1122,
    features: [{ icon: '💨', label: '무빙행어' }, { icon: '♨️', label: '스팀살균' }, { icon: '👔', label: '4벌동시' }, { icon: '🔕', label: '34dB' }],
    desc: '무빙행어 진동과 순간 스팀으로 의류를 살균·탈취합니다. 정장부터 패딩까지 다양한 의류를 집에서 관리하세요.',
    basePrice: { monthly: 48000, yearly: 42000, biennial: 37000 },
    specs: [['용량', '4벌'], ['기능', '무빙행어+스팀+살균'], ['크기', '470×565×1720mm'], ['소음', '34dB'], ['전력', '1,200W']],
  },
  {
    id: 10, brand: '필립스', name: '에어프라이어 XXL', img: 'https://images.philips.com/is/image/PhilipsConsumer/HD9650_99-IMS-ko_KR?$jpglarge$&wid=1250',
    category: '주방가전', popular: true, isNew: false,
    rating: 4.7, reviews: 5201,
    features: [{ icon: '💨', label: 'RapidAir' }, { icon: '📦', label: '7.2L' }, { icon: '📱', label: '스마트앱' }, { icon: '🌡️', label: '200°C' }],
    desc: '특허받은 Rapid Air 기술로 기름 없이 바삭하게. 7.2L 대용량으로 가족 4인도 한 번에 요리할 수 있습니다.',
    basePrice: { monthly: 18000, yearly: 15500, biennial: 13000 },
    specs: [['용량', '7.2L'], ['온도범위', '80~200°C'], ['소비전력', '2,225W'], ['연결', 'Wi-Fi/앱'], ['크기', '380×350×315mm']],
  },
  {
    id: 11, brand: '쿠쿠', name: 'IH 압력밥솥 10인용', img: 'https://www.cuckoo.co.kr/upload_cuckoo/_bo_mall/product/dbaaf6ae-25c3-45d7-94a8-588132031acc.jpg',
    category: '주방가전', popular: false, isNew: false,
    rating: 4.9, reviews: 8830,
    features: [{ icon: '🍚', label: '고압취사' }, { icon: '📦', label: '10인용' }, { icon: '🔥', label: '스테인리스' }, { icon: '🔋', label: '대기전력차단' }],
    desc: 'IH 무압 고압 기술로 밥맛은 더하고 전기료는 뺍니다. 스테인리스 내솥으로 위생까지 완벽하게.',
    basePrice: { monthly: 15000, yearly: 13000, biennial: 11000 },
    specs: [['용량', '10인용'], ['방식', 'IH 압력'], ['내솥', '스테인리스'], ['에너지등급', '1등급'], ['크기', '300×400×290mm']],
  },
  {
    id: 12, brand: '삼성', name: '비스포크 식기세척기', img: 'https://images.samsung.com/is/image/samsung/p6pim/kr/dw60bb800uhcs/gallery/kr-bespoke-dishwasher-dw60bb800uhcs-536064560?$720_576_PNG$',
    category: '주방가전', popular: false, isNew: false,
    rating: 4.5, reviews: 677,
    features: [{ icon: '💧', label: 'AI절수' }, { icon: '🚪', label: '오토오픈' }, { icon: '👥', label: '14인용' }, { icon: '🔕', label: '42dB' }],
    desc: 'AI 절수·절전 모드와 오토 오픈 건조로 편리하게. 스마트 노즐이 오염 정도에 따라 수압과 횟수를 자동 조절합니다.',
    basePrice: { monthly: 35000, yearly: 31000, biennial: 27000 },
    specs: [['용량', '14인용'], ['전력', '1,100W'], ['물', '9L/회'], ['소음', '42dB'], ['크기', '598×600×845mm']],
  },
  {
    id: 13, brand: '발뮤다', name: '더 토스터', img: 'https://cdn.balmuda.com/toaster/v3/assets/images/shared/product/toaster-k05e-bk.jpg',
    category: '주방가전', popular: false, isNew: false,
    rating: 4.7, reviews: 2221,
    features: [{ icon: '💨', label: '스팀기술' }, { icon: '🔥', label: '5가지모드' }, { icon: '✨', label: '프리미엄디자인' }, { icon: '💦', label: '물탱크30ml' }],
    desc: '스팀 기술과 정밀 온도 제어로 빵 본연의 식감을 살립니다. 발뮤다만의 세련된 디자인으로 주방 인테리어를 완성해 보세요.',
    basePrice: { monthly: 12000, yearly: 10500, biennial: 9000 },
    specs: [['방식', '스팀+히터'], ['모드', '5가지'], ['크기', '345×260×220mm'], ['전력', '1,300W'], ['물탱크', '30ml']],
  },
  {
    id: 14, brand: 'LG', name: '트롬 워시타워', img: 'https://www.lgnewsroom.com/wp-content/uploads/2020/08/LG-TROMM-WashTower-1.jpg',
    category: '세탁기', popular: true, isNew: true,
    rating: 4.8, reviews: 1540,
    features: [{ icon: '🔄', label: '세탁+건조' }, { icon: '🤖', label: 'AI DD' }, { icon: '📦', label: '24+16kg' }, { icon: '⭐', label: '에너지1등급' }],
    desc: '세탁과 건조를 하나의 타워로 해결. AI DD 모터가 의류 무게와 소재를 감지해 최적의 세탁 패턴을 자동 적용합니다.',
    basePrice: { monthly: 99000, yearly: 88000, biennial: 78000 },
    specs: [['세탁', '24kg'], ['건조', '16kg'], ['모터', 'AI DD'], ['에너지등급', '1등급'], ['크기', '600×750×1850mm']],
  },
  {
    id: 15, brand: '다이슨', name: '퓨어쿨 공기청정 선풍기', img: 'https://www.dyson.co.kr/media/catalog/product/o/g/og_image_pure_cool_tower_white_silver.jpg',
    category: '공기청정기', popular: false, isNew: false,
    rating: 4.6, reviews: 990,
    features: [{ icon: '🍃', label: 'HEPA13' }, { icon: '🌀', label: '날개없음' }, { icon: '🔄', label: '360°정화' }, { icon: '📱', label: 'DysonLink' }],
    desc: '날개 없는 안전한 구조와 360° 공기 정화를 동시에 제공합니다. Dyson Link 앱으로 실내 공기질을 실시간 모니터링 하세요.',
    basePrice: { monthly: 44000, yearly: 39000, biennial: 35000 },
    specs: [['필터', 'HEPA 13+탄소'], ['세기', '10단계'], ['소음', '56dB'], ['크기', 'Ø254×1100mm'], ['연결', 'Wi-Fi']],
  },
];

const CATS = ['전체', '냉장고', '세탁기', '건조기', '에어컨', '청소기', '공기청정기', '정수기', '의류관리기', '주방가전'];
const CAT_EMOJI = { '전체': '🏠', '냉장고': '🫙', '세탁기': '🌀', '건조기': '🌬️', '에어컨': '❄️', '청소기': '🌪️', '공기청정기': '🍃', '정수기': '💧', '의류관리기': '👔', '주방가전': '🍳' };
const PLANS = [
  { key: 'monthly', label: '월간 구독', desc: '매월 갱신, 언제든 해지 가능', save: null },
  { key: 'yearly', label: '1년 구독', desc: '1년 약정 · 최대 11% 절감', save: '11%' },
  { key: 'biennial', label: '2년 구독', desc: '2년 약정 · 최대 22% 절감', save: '22%' },
];
const PM_MAP = { card: '신용카드', kakao: '카카오페이', naver: '네이버페이', toss: '토스페이', bank: '계좌이체' };

// ── 상태 ──────────────────────────────────────
let curPage = 'home';
let curCat = '전체';
let catCat = '전체';
let curProd = null;
let curPlan = 'monthly';
let curPM = 'card';
let cart = JSON.parse(localStorage.getItem('hs_cart') || '[]');
let mySubs = JSON.parse(localStorage.getItem('hs_subs') || '[]');
let billing = JSON.parse(localStorage.getItem('hs_billing') || '[]');

// [신규] 중고 판매 관련 상태
let sellHistory = JSON.parse(localStorage.getItem('hs_sell') || '[]');
let sellStep = 0;
let sellData = { cat: '', brand: '', year: '', cond: '', price: 0 };

const SELL_CONFIG = {
  cats: [
    { id: 'ref', label: '냉장고', icon: '🫙' },
    { id: 'wash', label: '세탁기', icon: '🌀' },
    { id: 'ac', label: '에어컨', icon: '❄️' },
    { id: 'tv', label: 'TV', icon: '📺' },
  ],
  brands: ['삼성전자', 'LG전자', '위니아', '기타'],
  years: ['2024년형', '2022~23년', '2020~21년', '2019년 이전'],
  conds: [
    { id: 'S', label: '미개봉/새상품', desc: '박스 미개봉 및 사용 흔적 없음' },
    { id: 'A', label: '특A급', desc: '외관 기스 없음, 모든 기능 정상' },
    { id: 'B', label: '사용감 있음', desc: '미세한 기스나 찍힘 있음' },
    { id: 'C', label: '고장/파손', desc: '작동 불량이나 파손 부위 있음' },
  ]
};

// ── 유틸 ──────────────────────────────────────
const $ = id => document.getElementById(id);
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const fmt = n => n.toLocaleString('ko-KR') + '원';
const stars = r => '★'.repeat(Math.floor(r)) + (r % 1 >= 0.5 ? '☆' : '') + '☆'.repeat(5 - Math.floor(r) - (r % 1 >= 0.5 ? 1 : 0));
const saveCart = () => save('hs_cart', cart);

function toast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2600);
}

function updateBadge() {
  const b = $('cart-badge');
  if (cart.length) { b.textContent = cart.length; b.classList.remove('hidden'); }
  else b.classList.add('hidden');
}

// ── 라우팅 ────────────────────────────────────
function go(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  $('page-' + page).classList.add('active');
  document.querySelectorAll('.bottom-nav button').forEach(b => b.classList.remove('active'));
  const tabMap = { home: 'tab-home', catalog: 'tab-catalog', cart: 'tab-cart', my: 'tab-my', detail: 'tab-catalog' };
  const tEl = $(tabMap[page]);
  if (tEl) tEl.classList.add('active');
  curPage = page;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── 추천 엔진 (로직) ───────────────────────
function getRecommendations() {
  if (mySubs.length > 0) {
    // 구독 중인 카테고리 추출
    const myCats = mySubs.map(s => PRODUCTS.find(p => p.id === s.id)?.category);

    // 연관 제품 추천 로직 (예: 세탁기 있으면 건조기 추천)
    const relations = {
      '세탁기': ['건조기', '의류관리기'],
      '냉장고': ['정수기', '주방가전'],
      '에어컨': ['공기청정기'],
    };

    let targets = [];
    myCats.forEach(c => { if (relations[c]) targets = [...targets, ...relations[c]]; });

    // 추천 카테고리 제품 중 아직 구독하지 않은 것 필터링
    let recs = PRODUCTS.filter(p => targets.includes(p.category) && !mySubs.find(s => s.id === p.id));

    // 부족하면 전체 평점 순으로 보충
    if (recs.length < 4) {
      const more = PRODUCTS.filter(p => !mySubs.find(s => s.id === p.id) && !recs.find(r => r.id === p.id))
        .sort((a, b) => b.rating - a.rating);
      recs = [...recs, ...more.slice(0, 4 - recs.length)];
    }
    return { title: '김홈섭 님께 꼭 필요한 <em>추천 가전</em>', list: recs.slice(0, 5) };
  } else {
    // 구독 내역 없으면 베스트 제품 추천
    const bests = [...PRODUCTS].sort((a, b) => b.reviews - a.reviews).slice(0, 5);
    return { title: '당신의 첫 번째 <em>구독 가전</em> 추천', list: bests };
  }
}

// ── 홈 ───────────────────────────────────────
function renderHome() {
  // 맞춤 추천 렌더링
  const recData = getRecommendations();
  $('recommend-title').innerHTML = recData.title;
  const recRow = $('recommend-row');
  recRow.innerHTML = recData.list.map(p => `
    <div class="mini-card recommend-card" data-id="${p.id}">
      <div class="mini-card-img">
        <img src="${p.img}" alt="${p.name}">
        <span class="rec-badge">추천</span>
      </div>
      <div class="mini-body">
        <div class="mini-brand">${p.brand}</div>
        <div class="mini-name">${p.name}</div>
        <div class="mini-price">${fmt(p.basePrice.monthly)} <span>/월</span></div>
      </div>
    </div>`).join('');
  recRow.querySelectorAll('.mini-card').forEach(c => c.addEventListener('click', () => openDetail(+c.dataset.id)));

  // 인기 제품 가로 스크롤
  const popular = PRODUCTS.filter(p => p.popular).slice(0, 8);
  const row = $('featured-row');
  row.innerHTML = popular.map(p => `
    <div class="mini-card" data-id="${p.id}">
      <div class="mini-card-img">
        <img src="${p.img}" alt="${p.name}">
        ${p.popular ? '<span class="mini-badge">인기</span>' : ''}
      </div>
      <div class="mini-body">
        <div class="mini-brand">${p.brand}</div>
        <div class="mini-name">${p.name}</div>
        <div class="mini-price">${fmt(p.basePrice.monthly)} <span>/월</span></div>
      </div>
    </div>`).join('');
  row.querySelectorAll('.mini-card').forEach(c => c.addEventListener('click', () => openDetail(+c.dataset.id)));

  // 카테고리 칩
  const cats = $('home-cat-row');
  cats.innerHTML = CATS.map(c =>
    `<button class="cat-chip" data-cat="${c}">${CAT_EMOJI[c] || ''} ${c}</button>`
  ).join('');
  cats.querySelectorAll('.cat-chip').forEach(chip => {
    chip.addEventListener('click', () => { catCat = chip.dataset.cat; renderCatalog(); go('catalog'); });
  });
}

// ── 카탈로그 ─────────────────────────────────
function renderCatalog() {
  // 칩
  const row = $('catalog-cat-row');
  row.innerHTML = CATS.map(c =>
    `<button class="cat-chip${c === catCat ? ' active' : ''}" data-cat="${c}">${CAT_EMOJI[c] || ''} ${c}</button>`
  ).join('');
  row.querySelectorAll('.cat-chip').forEach(chip => {
    chip.addEventListener('click', () => { catCat = chip.dataset.cat; renderCatalog(); });
  });

  // 그리드
  const filtered = catCat === '전체' ? PRODUCTS : PRODUCTS.filter(p => p.category === catCat);
  const grid = $('catalog-grid');
  grid.innerHTML = filtered.map(p => `
    <div class="product-card" data-id="${p.id}">
      <div class="card-img">
        <img src="${p.img}" alt="${p.name}">
        ${p.popular ? '<span class="card-pop-badge">인기</span>' : ''}
        ${p.isNew ? '<span class="card-new-badge">NEW</span>' : ''}
      </div>
      <div class="card-body">
        <div class="card-brand">${p.brand}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-stars">★${p.rating} <span>(${p.reviews.toLocaleString()})</span></div>
        <div class="card-price">${fmt(p.basePrice.monthly)} <small>/월</small></div>
      </div>
    </div>`).join('');
  grid.querySelectorAll('.product-card').forEach(c => c.addEventListener('click', () => openDetail(+c.dataset.id)));
}

// ── 상세 ──────────────────────────────────────
function openDetail(id) {
  curProd = PRODUCTS.find(p => p.id === id);
  curPlan = 'monthly';
  renderDetail();
  go('detail');
}

function renderDetail() {
  const p = curProd;
  $('detail-hero').innerHTML = `<img src="${p.img}" alt="${p.name}"><div class="detail-hero-glow"></div>`;
  $('detail-brand').textContent = p.brand;
  $('detail-name').textContent = p.name;
  $('detail-stars').textContent = stars(p.rating);
  $('detail-rating-txt').textContent = `${p.rating} (${p.reviews.toLocaleString()}개 리뷰)`;
  $('detail-desc').textContent = p.desc;

  // 쏘카식 특징 칩
  $('detail-features').innerHTML = p.features.map(f =>
    `<div class="feature-chip"><span class="f-icon">${f.icon}</span>${f.label}</div>`
  ).join('');

  renderPlanList();

  // 스펙
  $('spec-grid').innerHTML = p.specs.map(([k, v]) =>
    `<div class="spec-row"><span class="spec-key">${k}</span><span class="spec-val">${v}</span></div>`
  ).join('');
}

function renderPlanList() {
  const p = curProd;
  $('plan-list').innerHTML = PLANS.map(pl => {
    const sel = pl.key === curPlan;
    return `
      <div class="plan-item${sel ? ' selected' : ''}" data-plan="${pl.key}">
        <div class="plan-radio"></div>
        <div class="plan-info">
          <div class="plan-name">${pl.label}</div>
          <div class="plan-desc">${pl.desc}</div>
        </div>
        <div class="plan-price-col">
          <div class="plan-amount">${fmt(p.basePrice[pl.key])}</div>
          <div class="plan-unit">/월</div>
          ${pl.save ? `<span class="plan-save">${pl.save} 절감</span>` : ''}
        </div>
      </div>`;
  }).join('');
  $('plan-list').querySelectorAll('.plan-item').forEach(el => {
    el.addEventListener('click', () => { curPlan = el.dataset.plan; renderPlanList(); updateCtaPrice(); });
  });
  updateCtaPrice();
}

function updateCtaPrice() {
  if (!curProd) return;
  $('cta-amount').textContent = `월 ${fmt(curProd.basePrice[curPlan])}`;
}

// ── 장바구니 ──────────────────────────────────
function addToCart() {
  const p = curProd;
  if (cart.find(i => i.id === p.id && i.plan === curPlan)) {
    toast('이미 담긴 플랜이에요'); return;
  }
  cart.push({ id: p.id, plan: curPlan });
  saveCart(); updateBadge();
  toast(`✅ ${p.name} 장바구니에 담았어요`);
}

function renderCart() {
  const wrap = $('cart-content');
  if (!cart.length) {
    wrap.innerHTML = `
      <div class="cart-empty">
        <div class="e-icon">🛒</div>
        <p>장바구니가 비어 있어요</p>
        <button class="btn-primary" id="go-catalog-btn" style="margin:0 auto;max-width:200px">제품 둘러보기</button>
      </div>`;
    $('go-catalog-btn')?.addEventListener('click', () => { renderCatalog(); go('catalog'); });
    return;
  }

  let total = 0;
  const items = cart.map((item, idx) => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return '';
    const price = p.basePrice[item.plan];
    total += price;
    const planLabel = PLANS.find(pl => pl.key === item.plan)?.label || '';
    return `
      <div class="cart-item">
        <div class="cart-item-img"><img src="${p.img}" style="width:100%;height:100%;object-fit:cover;"></div>
        <div class="cart-item-body">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-plan">${planLabel}</div>
        </div>
        <div class="cart-item-price">${fmt(price)}/월</div>
        <button class="cart-remove" data-idx="${idx}" aria-label="삭제">✕</button>
      </div>`;
  }).join('');

  wrap.innerHTML = `
    <div class="cart-list">${items}</div>
    <div class="receipt-card">
      <div class="receipt-row"><span class="r-key">구독 항목</span><span class="r-val">${cart.length}개</span></div>
      <div class="receipt-row"><span class="r-key">배송·설치비</span><span class="r-free">무료</span></div>
      <div class="receipt-row total"><span class="r-key">월 합계</span><span class="r-val">${fmt(total)}</span></div>
    </div>
    <button class="btn-gold" id="checkout-btn" style="width:100%;box-shadow:0 4px 20px rgba(255,181,71,0.3)">💳 구독 결제하기</button>`;

  wrap.querySelectorAll('.cart-remove').forEach(btn => {
    btn.addEventListener('click', () => { cart.splice(+btn.dataset.idx, 1); saveCart(); updateBadge(); renderCart(); });
  });
  $('checkout-btn')?.addEventListener('click', openPayModal);
}

// ── 결제 모달 ──────────────────────────────────
function openPayModal() {
  const modal = $('payment-modal');
  const body = $('modal-body');
  const total = cart.reduce((s, item) => {
    const p = PRODUCTS.find(x => x.id === item.id);
    return s + (p ? p.basePrice[item.plan] : 0);
  }, 0);

  const orderHTML = cart.map(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return '';
    const planLabel = PLANS.find(pl => pl.key === item.plan)?.label || '';
    return `
      <div class="order-item">
        <div class="order-item-left">
          <div class="order-img"><img src="${p.img}" style="width:100%;height:100%;object-fit:cover;border-radius:8px;"></div>
          <div><div class="order-name">${p.name}</div><div class="order-plan">${planLabel}</div></div>
        </div>
        <div class="order-price">${fmt(p.basePrice[item.plan])}/월</div>
      </div>`;
  }).join('');

  const pmHTML = [
    { key: 'card', icon: '💳', label: '카드' },
    { key: 'kakao', icon: '💛', label: '카카오페이' },
    { key: 'naver', icon: '💚', label: '네이버페이' },
    { key: 'toss', icon: '🔵', label: '토스페이' },
    { key: 'bank', icon: '🏦', label: '계좌이체' },
    { key: 'apple', icon: '🍎', label: '애플페이' },
  ].map(pm => `
    <div class="pay-opt${curPM === pm.key ? ' selected' : ''}" data-pm="${pm.key}">
      <span class="pm-icon">${pm.icon}</span>${pm.label}
    </div>`).join('');

  body.innerHTML = `
    <button class="modal-close" id="modal-close">✕</button>
    <div class="modal-title">결제 확인</div>
    <div class="order-list">${orderHTML}</div>
    <div class="modal-total">
      <span class="t-label">월 합계</span>
      <span class="t-val">${fmt(total)} / 월</span>
    </div>
    <div class="pay-method-title">결제 수단 선택</div>
    <div class="pay-options">${pmHTML}</div>
    <button class="pay-confirm-btn" id="pay-confirm">결제 확정 · ${fmt(total)}/월</button>`;

  modal.classList.add('open');
  $('modal-close').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  body.querySelectorAll('.pay-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      curPM = opt.dataset.pm;
      body.querySelectorAll('.pay-opt').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
    });
  });
  $('pay-confirm').addEventListener('click', confirmPay);
}

function closeModal() { $('payment-modal').classList.remove('open'); }

function confirmPay() {
  const body = $('modal-body');
  const purchased = [...cart];
  const today = new Date().toLocaleDateString('ko-KR');
  purchased.forEach(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return;
    mySubs.unshift({ id: p.id, plan: item.plan, since: today });
    billing.unshift({ img: p.img, name: p.name, plan: PLANS.find(pl => pl.key === item.plan)?.label || '', date: today, amount: p.basePrice[item.plan] });
  });
  save('hs_subs', mySubs); save('hs_billing', billing);
  cart = []; saveCart(); updateBadge();

  body.innerHTML = `
    <div class="pay-success">
      <span class="success-anim">🎉</span>
      <h3>구독이 시작되었어요!</h3>
      <p>${PM_MAP[curPM]}으로 결제 완료<br>48시간 이내 배송·설치 안내 드릴게요</p>
      <button class="btn-primary" id="pay-done" style="margin:0 auto;max-width:220px">내 구독 확인하기</button>
    </div>`;
  $('pay-done').addEventListener('click', () => { closeModal(); renderHome(); renderMy(); go('my'); });
}

// ── 마이페이지 ────────────────────────────────
function renderMy() {
  // 고도화된 요약 카드 (구독 정보)
  const total = mySubs.reduce((s, sub) => {
    const p = PRODUCTS.find(x => x.id === sub.id);
    return s + (p ? p.basePrice[sub.plan] : 0);
  }, 0);

  $('summary-amount').textContent = fmt(total);
  $('summary-badge').textContent = `구독 ${mySubs.length}개`;
  $('summary-sub').textContent = mySubs.length
    ? `${mySubs.length}개 제품을 구독 중이에요`
    : '구독 중인 가전이 없어요 — 지금 시작해 보세요';

  const chips = $('summary-chips');
  chips.innerHTML = mySubs.slice(0, 3).map(sub => {
    const p = PRODUCTS.find(x => x.id === sub.id);
    if (!p) return '';
    return `<div class="summary-chip"><span class="chip-dot"></span><img src="${p.img}" style="width:14px;height:14px;object-fit:cover;border-radius:2px;margin-right:4px;"> ${p.name.slice(0, 6)}</div>`;
  }).join('');

  // 간단한 바 차트 (최근 6개월 시뮬레이션)
  const now = new Date();
  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
    return { label: `${d.getMonth() + 1}월`, isCurrent: i === 5 };
  });
  const baseAmounts = [0.5, 0.65, 0.7, 0.82, 0.9, 1].map(r => Math.round(total * r));
  const maxAmt = Math.max(...baseAmounts, 1);
  $('spending-bars').innerHTML = baseAmounts.map((a, i) =>
    `<div class="bar-item${months[i].isCurrent ? ' current' : ''}" style="height:${Math.round(a / maxAmt * 100)}%"></div>`
  ).join('');
  $('spending-months').innerHTML = months.map(m =>
    `<div class="bar-month${m.isCurrent ? ' current' : ''}">${m.label}</div>`
  ).join('');

  // 통계
  $('my-stats').innerHTML = `
    <div class="my-stat"><div class="my-stat-val">${mySubs.length}</div><div class="my-stat-lbl">구독 중</div></div>
    <div class="my-stat"><div class="my-stat-val">${fmt(total)}</div><div class="my-stat-lbl">월 구독료</div></div>
    <div class="my-stat"><div class="my-stat-val">${billing.length}</div><div class="my-stat-lbl">결제 건</div></div>`;

  // 활성 구독 목록
  const subList = $('sub-list');
  if (!mySubs.length) {
    subList.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📦</div>
        <div class="empty-title">구독 중인 제품이 없어요</div>
        <div class="empty-desc">카탈로그에서 원하는 가전을<br>구독해 보세요</div>
        <button class="btn-primary" id="my-go-cat" style="margin:0 auto;max-width:180px">탐색하기</button>
      </div>`;
    $('my-go-cat')?.addEventListener('click', () => { renderCatalog(); go('catalog'); });
  } else {
    subList.innerHTML = mySubs.map(sub => {
      const p = PRODUCTS.find(x => x.id === sub.id);
      if (!p) return '';
      const planLabel = PLANS.find(pl => pl.key === sub.plan)?.label || '';
      return `
        <div class="sub-item">
          <div class="sub-img"><img src="${p.img}" style="width:100%;height:100%;object-fit:cover;border-radius:12px;"></div>
          <div class="sub-info">
            <div class="sub-name">${p.name}</div>
            <div class="sub-detail">${planLabel} · ${sub.since}부터</div>
          </div>
          <div class="sub-right">
            <span class="sub-status">이용중</span>
            <span class="sub-price">${fmt(p.basePrice[sub.plan])}/월</span>
          </div>
        </div>`;
    }).join('');
  }

  // [신규] 중고 판매 내역 목록
  const sellList = $('sell-list');
  if (!sellHistory.length) {
    sellList.innerHTML = `<p style="color:var(--text-3); font-size:0.85rem; padding:10px 0;">아직 신청한 내역이 없어요.</p>`;
  } else {
    sellList.innerHTML = sellHistory.map(s => `
      <div class="sell-item">
        <div class="sell-icon">💰</div>
        <div class="sell-info">
          <div class="sell-name">${s.brand} ${s.cat}</div>
          <div class="sell-date">${s.year} · ${s.date}</div>
        </div>
        <div class="sub-right">
          <span class="sell-status">검수중</span>
          <span class="sell-price">${fmt(s.price)}</span>
        </div>
      </div>
    `).join('');
  }

  // 청구 타임라인 (토스 활동내역 스타일)
  const timeline = $('billing-timeline');
  if (!billing.length) {
    timeline.innerHTML = `<div class="empty-state"><div class="empty-icon">📋</div><div class="empty-title">청구 내역이 없어요</div></div>`;
  } else {
    timeline.innerHTML = billing.slice(0, 12).map(b => `
      <div class="billing-item">
        <div class="billing-icon"><img src="${b.img}" style="width:100%;height:100%;object-fit:cover;border-radius:8px;"></div>
        <div class="billing-body">
          <div class="billing-name">${b.name}</div>
          <div class="billing-date">${b.plan} · ${b.date}</div>
        </div>
        <div class="billing-amount">-${fmt(b.amount)}</div>
      </div>`).join('');
  }
}

// ── 이벤트 바인딩 ────────────────────────────
function bind() {
  // 탭
  $('tab-home').addEventListener('click', () => { renderHome(); go('home'); });
  $('tab-catalog').addEventListener('click', () => { renderCatalog(); go('catalog'); });
  $('tab-cart').addEventListener('click', () => { renderCart(); go('cart'); });
  $('tab-my').addEventListener('click', () => { renderMy(); go('my'); });

  // 로고
  $('logo-home').addEventListener('click', () => { renderHome(); go('home'); });
  // 장바구니 버튼
  $('nav-cart-btn').addEventListener('click', () => { renderCart(); go('cart'); });

  // 홈 퀵액션
  $('qa-all').addEventListener('click', () => { catCat = '전체'; renderCatalog(); go('catalog'); });
  $('qa-sell').addEventListener('click', () => { startSellWizard(); });
  $('qa-my').addEventListener('click', () => { renderMy(); go('my'); });
  $('qa-billing').addEventListener('click', () => { renderMy(); go('my'); setTimeout(() => { $('billing-timeline').scrollIntoView({ behavior: 'smooth' }); }, 300); });

  // 홈 전체보기
  $('home-more-btn').addEventListener('click', () => { catCat = '전체'; renderCatalog(); go('catalog'); });

  // 상세 뒤로
  $('detail-back-btn').addEventListener('click', () => { renderCatalog(); go('catalog'); });
  // 담기
  $('detail-add-btn').addEventListener('click', addToCart);
}

// ── [신규] 중고 판매 위자드 로직 ──────────────
function startSellWizard() {
  sellStep = 0;
  sellData = { cat: '', brand: '', year: '', cond: '', price: 0 };
  renderSellStep();
  go('sell');

  // 뒤로가기 버튼 이벤트는 한 번만 바인딩 (초기화 시 해도 됨)
  $('sell-back-btn').onclick = () => {
    if (sellStep > 0) { sellStep--; renderSellStep(); }
    else { go('home'); }
  };

  $('sell-next-btn').onclick = () => {
    if (sellStep < 4) { sellStep++; renderSellStep(); }
    else { finishSell(); }
  };
}

function renderSellStep() {
  const container = $('sell-step-container');
  const nextBtn = $('sell-next-btn');
  const progress = $('sell-progress');

  // 프로그레스 바 업데이트
  progress.style.width = `${(sellStep + 1) * 20}%`;
  nextBtn.disabled = true;
  nextBtn.textContent = sellStep === 4 ? '신청 완료' : '다음';

  let html = '';

  switch (sellStep) {
    case 0: // 카테고리 선택
      html = `
        <h2 class="step-title">어떤 가전을<br>판매하실 건가요?</h2>
        <p class="step-desc">매입 가능한 카테고리를 선택해 주세요.</p>
        <div class="opt-grid">
          ${SELL_CONFIG.cats.map(c => `
            <div class="opt-card${sellData.cat === c.label ? ' selected' : ''}" data-val="${c.label}">
              <span class="opt-icon">${c.icon}</span>
              <span class="opt-label">${c.label}</span>
            </div>
          `).join('')}
        </div>`;
      break;

    case 1: // 브랜드 선택
      html = `
        <h2 class="step-title">브랜드를<br>선택해 주세요.</h2>
        <p class="step-desc">정확한 견적을 위해 필요해요.</p>
        <div class="opt-grid">
          ${SELL_CONFIG.brands.map(b => `
            <div class="opt-card${sellData.brand === b ? ' selected' : ''}" data-val="${b}">
              <span class="opt-label">${b}</span>
            </div>
          `).join('')}
        </div>`;
      break;

    case 2: // 연식 선택
      html = `
        <h2 class="step-title">언제 구매하신<br>제품인가요?</h2>
        <p class="step-desc">출시 시기에 따라 가격이 달라져요.</p>
        <div class="opt-grid">
          ${SELL_CONFIG.years.map(y => `
            <div class="opt-card${sellData.year === y ? ' selected' : ''}" data-val="${y}">
              <span class="opt-label">${y}</span>
            </div>
          `).join('')}
        </div>`;
      break;

    case 3: // 상태 선택
      html = `
        <h2 class="step-title">제품의 상태는<br>어떤가요?</h2>
        <p class="step-desc">외관 및 작동 여부를 알려주세요.</p>
        <div class="opt-grid" style="grid-template-columns: 1fr;">
          ${SELL_CONFIG.conds.map(c => `
            <div class="opt-card${sellData.cond === c.id ? ' selected' : ''}" data-val="${c.id}" style="text-align:left; padding:16px;">
              <div class="opt-label" style="font-size:1rem; margin-bottom:4px;">${c.label}</div>
              <div style="font-size:0.75rem; color:var(--text-3);">${c.desc}</div>
            </div>
          `).join('')}
        </div>`;
      break;

    case 4: // 견적 확인
      const price = calculateQuote();
      sellData.price = price;
      html = `
        <h2 class="step-title">예상 매입가는<br>${fmt(price)} 입니다.</h2>
        <p class="step-desc">검수 후 최종 매입가가 확정됩니다.</p>
        <div class="quote-card">
          <div class="quote-label">HomeSub 안심 매입가</div>
          <div class="quote-price">${fmt(price)}</div>
          <div class="quote-info">전문 기사가 방문하여 무료로 수거해 드립니다.</div>
        </div>
        <div class="receipt-card">
          <div class="receipt-row"><span class="r-key">제품</span><span class="r-val">${sellData.brand} ${sellData.cat}</span></div>
          <div class="receipt-row"><span class="r-key">연식</span><span class="r-val">${sellData.year}</span></div>
          <div class="receipt-row"><span class="r-key">상태</span><span class="r-val">${SELL_CONFIG.conds.find(c => c.id === sellData.cond).label}</span></div>
        </div>`;
      nextBtn.disabled = false;
      break;
  }

  container.innerHTML = html;

  // 카드 선택 이벤트 바인딩
  container.querySelectorAll('.opt-card').forEach(card => {
    card.onclick = () => {
      const val = card.dataset.val;
      if (sellStep === 0) sellData.cat = val;
      if (sellStep === 1) sellData.brand = val;
      if (sellStep === 2) sellData.year = val;
      if (sellStep === 3) sellData.cond = val;

      renderSellStep(); // 재렌더링하여 선택 표시
    };
  });

  // 버튼 활성화 체크
  if (sellStep === 0 && sellData.cat) nextBtn.disabled = false;
  if (sellStep === 1 && sellData.brand) nextBtn.disabled = false;
  if (sellStep === 2 && sellData.year) nextBtn.disabled = false;
  if (sellStep === 3 && sellData.cond) nextBtn.disabled = false;
}

function calculateQuote() {
  // 모킹된 견적 계산기
  let base = 500000; // 기본 50만원
  if (sellData.cat === '냉장고') base = 600000;
  if (sellData.cat === '세탁기') base = 400000;
  if (sellData.cat === '에어컨') base = 700000;
  if (sellData.cat === 'TV') base = 800000;

  const yearMulti = { '2024년형': 1.0, '2022~23년': 0.7, '2020~21년': 0.45, '2019년 이전': 0.2 };
  const condMulti = { 'S': 1.0, 'A': 0.9, 'B': 0.75, 'C': 0.3 };

  return Math.floor(base * (yearMulti[sellData.year] || 0.5) * (condMulti[sellData.cond] || 0.5) / 100) * 100;
}

function finishSell() {
  const today = new Date().toLocaleDateString('ko-KR');
  const record = { ...sellData, date: today };
  sellHistory.unshift(record);
  save('hs_sell', sellHistory);

  toast('✅ 매입 신청이 완료되었습니다!');
  renderMy();
  go('my');
}

// ── 초기화 ────────────────────────────────────
function init() {
  renderHome();
  renderCatalog();
  bind();
  updateBadge();
}

document.addEventListener('DOMContentLoaded', init);
