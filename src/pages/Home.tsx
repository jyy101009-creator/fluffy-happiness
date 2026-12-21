import { useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, ChefHat, RefreshCw, Sparkles, UtensilsCrossed } from 'lucide-react';
import { extraFoods } from '../extraFoods';

type Food = { name: string; category: string; mood: string; desc: string; tags: string[]; image?: string; emoji?: string };
const foods: Food[] = [
  { name: '볶음밥', category: '한식', mood: '든든한', desc: '익숙해서 더 좋은, 실패 없는 한 끼', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=85', tags: ['매콤하게', '든든하게'] },
  { name: '바질 파스타', category: '양식', mood: '가벼운', desc: '향긋한 바질로 산뜻하게 즐기는 한 접시', image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85', tags: ['기분 전환', '새콤하게'] },
  { name: '새우 누들', category: '아시안', mood: '따뜻한', desc: '향긋한 국물로 속을 편안하게', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=85', tags: ['국물 요리', '따뜻하게'] },
  { name: '치킨 샐러드', category: '양식', mood: '가벼운', desc: '신선하게 즐기는 가벼운 한 그릇', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=85', tags: ['깔끔하게', '한 그릇'] },
  { name: '수제 버거', category: '양식', mood: '든든한', desc: '한 입 가득 채우는 행복', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85', tags: ['푸짐하게', '기분 전환'] },
  { name: '뜨끈한 라멘', category: '일식', mood: '따뜻한', desc: '진한 국물이 생각나는 날에', image: 'https://images.unsplash.com/photo-1557872943-16a5ac26437e?auto=format&fit=crop&w=900&q=85', tags: ['국물 요리', '든든하게'] },
  { name: '제육덮밥', category: '한식', mood: '든든한', desc: '매콤한 제육과 밥을 한 그릇에', emoji: '🍚', tags: ['매콤하게', '한 그릇'] },
  { name: '불고기 정식', category: '한식', mood: '든든한', desc: '달콤짭짤한 불고기로 든든하게', emoji: '🥩', tags: ['집밥', '푸짐하게'] },
  { name: '비빔밥', category: '한식', mood: '가벼운', desc: '여러 가지 나물을 골고루 비벼서', emoji: '🥗', tags: ['채소 가득', '한 그릇'] },
  { name: '메밀국수', category: '한식', mood: '가벼운', desc: '시원하고 담백하게 즐기는 면 요리', emoji: '🍜', tags: ['시원하게', '담백하게'] },
  { name: '두부 샐러드', category: '한식', mood: '가벼운', desc: '부드러운 두부와 신선한 채소', emoji: '🥬', tags: ['가볍게', '채소 가득'] },
  { name: '김치찌개', category: '한식', mood: '따뜻한', desc: '보글보글 끓여 더 맛있는 한 끼', emoji: '🍲', tags: ['얼큰하게', '집밥'] },
  { name: '된장찌개', category: '한식', mood: '따뜻한', desc: '구수한 국물에 밥 한 숟갈', emoji: '🍲', tags: ['구수하게', '집밥'] },
  { name: '소고기 미역국', category: '한식', mood: '따뜻한', desc: '따뜻하고 편안한 국물 한 그릇', emoji: '🥣', tags: ['국물 요리', '담백하게'] },
  { name: '돈가스', category: '일식', mood: '든든한', desc: '바삭한 튀김옷 속 촉촉한 고기', emoji: '🍱', tags: ['바삭하게', '푸짐하게'] },
  { name: '규동', category: '일식', mood: '든든한', desc: '달콤짭짤한 소고기 덮밥', emoji: '🍚', tags: ['한 그릇', '든든하게'] },
  { name: '가츠동', category: '일식', mood: '든든한', desc: '돈가스와 달걀을 올린 따끈한 덮밥', emoji: '🍛', tags: ['한 그릇', '든든하게'] },
  { name: '연어 초밥', category: '일식', mood: '가벼운', desc: '부드러운 연어를 한입씩', emoji: '🍣', tags: ['깔끔하게', '기분 전환'] },
  { name: '소바', category: '일식', mood: '가벼운', desc: '시원한 국물에 담백한 메밀면', emoji: '🍜', tags: ['시원하게', '담백하게'] },
  { name: '참치 주먹밥', category: '일식', mood: '가벼운', desc: '간편하게 즐기는 고소한 한 끼', emoji: '🍙', tags: ['간편하게', '고소하게'] },
  { name: '우동', category: '일식', mood: '따뜻한', desc: '쫄깃한 면과 따뜻한 국물', emoji: '🍜', tags: ['국물 요리', '편안하게'] },
  { name: '일본식 카레', category: '일식', mood: '따뜻한', desc: '부드럽고 진한 카레 한 그릇', emoji: '🍛', tags: ['따뜻하게', '한 그릇'] },
  { name: '크림 파스타', category: '양식', mood: '든든한', desc: '고소한 소스로 진하게 즐기는 파스타', emoji: '🍝', tags: ['고소하게', '기분 전환'] },
  { name: '스테이크', category: '양식', mood: '든든한', desc: '특별한 날처럼 즐기는 푸짐한 한 접시', emoji: '🥩', tags: ['푸짐하게', '특별하게'] },
  { name: '시저 샐러드', category: '양식', mood: '가벼운', desc: '아삭한 채소와 고소한 드레싱', emoji: '🥗', tags: ['채소 가득', '가볍게'] },
  { name: '에그 샌드위치', category: '양식', mood: '가벼운', desc: '부드러운 달걀을 듬뿍 넣어', emoji: '🥪', tags: ['간편하게', '브런치'] },
  { name: '토마토 수프', category: '양식', mood: '따뜻한', desc: '토마토의 산뜻함을 따뜻하게', emoji: '🥣', tags: ['따뜻하게', '산뜻하게'] },
  { name: '클램 차우더', category: '양식', mood: '따뜻한', desc: '부드럽고 고소한 조개 수프', emoji: '🍲', tags: ['국물 요리', '고소하게'] },
  { name: '라자냐', category: '양식', mood: '따뜻한', desc: '치즈와 소스를 겹겹이 구운 한 접시', emoji: '🧀', tags: ['치즈', '따뜻하게'] },
  { name: '팟타이', category: '아시안', mood: '든든한', desc: '새콤달콤한 소스로 볶은 쌀국수', emoji: '🍜', tags: ['볶음면', '새콤달콤'] },
  { name: '나시고렝', category: '아시안', mood: '든든한', desc: '향신료 향이 매력적인 볶음밥', emoji: '🍚', tags: ['볶음밥', '이국적인'] },
  { name: '마파두부 덮밥', category: '아시안', mood: '든든한', desc: '매콤한 두부를 밥 위에 듬뿍', emoji: '🍛', tags: ['매콤하게', '한 그릇'] },
  { name: '월남쌈', category: '아시안', mood: '가벼운', desc: '신선한 채소를 라이스페이퍼에 싸서', emoji: '🥬', tags: ['채소 가득', '산뜻하게'] },
  { name: '분짜', category: '아시안', mood: '가벼운', desc: '새콤한 소스에 곁들이는 면과 채소', emoji: '🥗', tags: ['새콤하게', '이국적인'] },
  { name: '포케', category: '아시안', mood: '가벼운', desc: '신선한 재료를 골고루 담은 한 그릇', emoji: '🥗', tags: ['신선하게', '한 그릇'] },
  { name: '쌀국수', category: '아시안', mood: '따뜻한', desc: '향긋한 국물에 부드러운 쌀면', emoji: '🍜', tags: ['국물 요리', '따뜻하게'] },
  { name: '똠얌꿍', category: '아시안', mood: '따뜻한', desc: '새콤하고 매콤한 태국식 국물 요리', emoji: '🍲', tags: ['새콤하게', '얼큰하게'] },
  ...extraFoods,
];
const categories = ['전체', '한식', '일식', '양식', '아시안'];
const moods = ['상관없어요', '든든한', '가벼운', '따뜻한'];

export default function Home() {
  const [category, setCategory] = useState('전체');
  const [mood, setMood] = useState('상관없어요');
  const [visibleCount, setVisibleCount] = useState(9);
  const [pick, setPick] = useState<(typeof foods)[number] | null>(null);
  const filtered = useMemo(() => foods.filter(f => (category === '전체' || f.category === category) && (mood === '상관없어요' || f.mood === mood)), [category, mood]);
  function recommend() {
    if (!filtered.length) { setPick(null); document.getElementById('menu')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); return; }
    const options = filtered.length > 1 ? filtered.filter(f => f.name !== pick?.name) : filtered;
    setPick(options[Math.floor(Math.random() * options.length)]);
    document.getElementById('recommendation')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center' });
  }
  return <div className="min-h-screen bg-[#fafaf7] text-[#24342c] [word-break:keep-all]">
    <header className="border-b border-[#e8ebe3] bg-[#fafaf7]">
      <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-6 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-xl font-black tracking-[-0.06em] text-[#194c35]"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#cbe77c]"><UtensilsCrossed size={18}/></span>오늘 뭐 먹지?</a>
        <nav className="flex items-center gap-6 text-sm font-semibold"><a href="#menu" className="hidden hover:text-[#4a7955] sm:block">메뉴 둘러보기</a><a href="#recommendation" className="rounded-full bg-[#194c35] px-5 py-3 text-white hover:bg-[#2e6549]">메뉴 추천받기</a></nav>
      </div>
    </header>
    <a href="#recommendation" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">추천 메뉴로 건너뛰기</a><main id="top">
      <section className="mx-auto grid max-w-[1240px] items-center gap-10 px-6 pb-16 pt-14 md:grid-cols-2 md:px-10 md:pb-24 md:pt-20">
        <div className="max-w-[560px]">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#e8f1d6] px-4 py-2 text-xs font-bold text-[#41643d]"><Sparkles size={14}/> 매일의 맛있는 고민을 덜어드려요</div>
          <h1 className="text-[42px] font-extrabold leading-[1.2] tracking-[-0.06em] sm:text-[58px]">오늘의 한 끼,<br/>뭐가 좋을까요?</h1>
          <p className="mt-6 max-w-md text-base leading-[1.8] text-[#596e60] md:text-lg">매일 돌아오는 행복한 고민.<br/>지금의 기분에 꼭 맞는 메뉴를 골라드릴게요.</p>
          <a href="#recommendation" className="mt-9 inline-flex items-center gap-8 rounded-full bg-[#194c35] px-7 py-4 text-sm font-bold text-white hover:bg-[#2e6549]">오늘의 메뉴 찾기 <ArrowRight size={18}/></a>
          <div className="mt-12 flex items-center gap-3 text-sm text-[#596e60]"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f1e6c7] text-lg">🍴</span><span><b className="text-[#40584a]">고민은 짧게, 식사는 맛있게.</b><br/>당신의 오늘을 위한 메뉴</span></div>
        </div>
        <div className="relative mx-auto w-full max-w-[530px] pb-7 pl-5 pr-2 pt-3">
          <div className="absolute inset-x-8 bottom-0 top-8 rounded-[44%_56%_42%_58%] bg-[#dfedbe]"/>
          <img className="relative aspect-[1.12] w-full rounded-[46%_46%_42%_45%] object-cover" src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1100&q=85" width="1100" height="982" fetchPriority="high" alt="다채로운 재료로 차린 맛있는 한 끼" />
          <div className="absolute -bottom-1 left-0 rounded-2xl bg-white px-5 py-4 shadow-[0_12px_40px_rgba(37,63,40,0.12)]"><span className="text-lg">✨</span><span className="ml-2 text-sm font-bold">맛있는 하루의 시작</span></div>
          <div className="absolute right-0 top-8 flex h-20 w-20 rotate-12 items-center justify-center rounded-full bg-[#d5ec87] text-center text-xs font-extrabold leading-4 text-[#315339]">오늘도<br/>맛있게!</div>
        </div>
      </section>
      <section id="recommendation" className="bg-[#edf3e4] py-16 md:py-20">
        <div className="mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-3 text-sm font-bold text-[#526e43]">나를 위한 메뉴 추천</p><h2 className="text-3xl font-extrabold tracking-[-0.05em] md:text-4xl">오늘은 어떤 음식이 끌리세요?</h2><p className="mt-3 text-sm leading-7 text-[#596e60]">원하는 종류와 기분을 고르면 메뉴를 추천해 드려요.</p></div><ArrowDown className="hidden text-[#739266] md:block"/></div>
          <div className="rounded-[28px] bg-white p-6 md:p-9">
            <div className="grid gap-8 md:grid-cols-[1fr_1fr_auto] md:items-end">
              <div><h3 className="mb-4 text-sm font-bold">어떤 종류가 좋아요?</h3><div className="flex flex-wrap gap-2">{categories.map(c => <button key={c} type="button" aria-pressed={category === c} onClick={() => { setCategory(c); setPick(null); setVisibleCount(9); }} className={`rounded-full border px-4 py-2.5 text-sm font-semibold ${category === c ? 'border-[#194c35] bg-[#194c35] text-white' : 'border-[#e4e9e2] bg-white text-[#69766d] hover:border-[#9eb99d]'}`}>{c}</button>)}</div></div>
              <div><h3 className="mb-4 text-sm font-bold">지금 기분은 어때요?</h3><div className="flex flex-wrap gap-2">{moods.map(m => <button key={m} type="button" aria-pressed={mood === m} onClick={() => { setMood(m); setPick(null); setVisibleCount(9); }} className={`rounded-full border px-4 py-2.5 text-sm font-semibold ${mood === m ? 'border-[#b9d881] bg-[#e9f4d7] text-[#315c3e]' : 'border-[#e4e9e2] bg-white text-[#69766d] hover:border-[#9eb99d]'}`}>{m}</button>)}</div></div>
              <button onClick={recommend} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d2ea8f] px-6 text-sm font-bold text-[#214b31] hover:bg-[#c2df78]"><Sparkles size={17}/> 메뉴 추천받기</button>
            </div>
            {pick && <div role="status" className="mt-8 flex flex-wrap items-center gap-5 rounded-2xl bg-[#f5f8ee] p-4">{pick.image ? <img src={pick.image} width="80" height="80" alt="" className="h-20 w-20 rounded-xl object-cover"/> : <span aria-hidden="true" className="flex h-20 w-20 items-center justify-center rounded-xl bg-[#e6eedc] text-4xl">{pick.emoji}</span>}<div className="flex-1"><p className="mb-1 text-xs font-bold text-[#526e43]">오늘의 추천 메뉴</p><p className="text-xl font-extrabold">{pick.name}</p><p className="mt-1 text-sm text-[#758176]">{pick.desc}</p></div><button onClick={recommend} className="flex items-center gap-2 rounded-full border border-[#d9e5d2] bg-white px-4 py-2.5 text-sm font-bold"><RefreshCw size={15}/> 다시 추천</button></div>}
          </div>
        </div>
      </section>
      <section id="menu" className="mx-auto max-w-[1160px] px-6 py-20 md:px-10 md:py-24">
        <div className="mb-8 flex items-end justify-between gap-5"><div><p className="mb-3 text-sm font-bold text-[#526e43]">메뉴 둘러보기</p><h2 className="text-3xl font-extrabold tracking-[-0.05em] md:text-4xl">이런 메뉴는 어때요?</h2><p className="mt-3 text-sm leading-7 text-[#596e60]">마음에 드는 메뉴를 천천히 골라보세요.</p></div><span className="whitespace-nowrap text-sm font-semibold text-[#596e60]">{filtered.length}가지 메뉴</span></div>
        {filtered.length ? <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{filtered.slice(0, visibleCount).map(food => <article key={food.name} className="group"><div className="overflow-hidden rounded-[22px] bg-[#edf0e8]">{food.image ? <img src={food.image} width="900" height="652" loading="lazy" alt={food.name} className="aspect-[1.38] w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"/> : <div aria-hidden="true" className="flex aspect-[1.38] items-center justify-center bg-[#e9efe1] text-7xl">{food.emoji}</div>}</div><div className="pt-5"><p className="mb-2 text-xs font-bold text-[#526e43]">{food.category}</p><h3 className="text-xl font-extrabold tracking-[-0.04em]">{food.name}</h3><p className="mt-2 text-sm text-[#596e60]">{food.desc}</p><div className="mt-4 flex gap-2">{food.tags.map(tag => <span key={tag} className="rounded-full bg-[#f0f3ed] px-3 py-1.5 text-xs font-medium text-[#556a59]">#{tag}</span>)}</div></div></article>)}</div> : <div className="rounded-2xl bg-[#f1f4ed] p-10 text-center"><ChefHat className="mx-auto mb-3 text-[#91a787]"/><p className="font-bold">이 조건에 맞는 메뉴가 없어요.</p><p className="mt-2 text-sm text-[#596e60]">다른 종류나 기분을 선택해 보세요.</p><button className="mt-4 text-sm font-bold underline" onClick={() => { setCategory('전체'); setMood('상관없어요'); }}>선택 초기화</button></div>}
        {visibleCount < filtered.length && <div className="mt-10 text-center"><button onClick={() => setVisibleCount(count => count + 9)} className="rounded-full border border-[#c8d8c7] bg-white px-7 py-3 text-sm font-bold text-[#315c3e] hover:bg-[#edf3e4]">메뉴 더 보기</button></div>}
      </section>
      <section className="mx-auto mb-16 max-w-[1080px] px-6 md:px-0"><div className="flex flex-wrap items-center justify-between gap-5 rounded-[28px] bg-[#dcecbf] px-8 py-9 md:px-12"><div><p className="text-sm font-bold text-[#526e43]">아직도 고민 중이라면?</p><h2 className="mt-2 text-2xl font-extrabold tracking-[-0.04em]">오늘은 저희에게 맡겨보세요.</h2></div><button onClick={recommend} className="rounded-full bg-[#194c35] px-6 py-4 text-sm font-bold text-white">메뉴 추천받기</button></div></section>
    </main>
    <footer className="border-t border-[#e8ebe3] py-8"><div className="mx-auto flex max-w-[1160px] flex-wrap justify-between gap-3 px-6 text-sm text-[#596e60] md:px-10"><span className="font-bold text-[#587160]">오늘 뭐 먹지?</span><span>매일의 식탁에 작은 즐거움을 더해요.</span></div></footer>
  </div>;
}
