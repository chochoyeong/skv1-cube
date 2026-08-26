"use client";

import { useState } from "react";
import { getDealer } from "@/lib/dealers";
import SubscribedLnb from "@/components/SubscribedLnb";

const curations = [
  {
    id: "c1",
    source: "추천 컨셉",
    title: "첫차로 후회 없는 소형 SUV",
    count: 12,
    cars: [
      { name: "티볼리 VX", year: "2021", price: "1,690만원" },
      { name: "코나 1.6T", year: "2022", price: "1,980만원" },
      { name: "XM3 1.6", year: "2021", price: "1,750만원" },
    ],
  },
  {
    id: "c2",
    source: "추천 컨셉",
    title: "출퇴근 연비러를 위한 준중형 세단",
    count: 9,
    cars: [
      { name: "아반떼 CN7", year: "2022", price: "1,580만원" },
      { name: "K3 1.6", year: "2021", price: "1,390만원" },
      { name: "그랜저 IG 하이브리드", year: "2020", price: "2,190만원" },
    ],
  },
  {
    id: "c3",
    source: "도윤님의 컨셉",
    title: "13년차가 고른, 후회 없는 수입 세단 5",
    count: 5,
    cars: [
      { name: "벤츠 E250", year: "2022", price: "4,980만원" },
      { name: "BMW 520d", year: "2021", price: "4,350만원" },
      { name: "아우디 A6", year: "2022", price: "5,120만원" },
    ],
  },
];

const newArrivals = [
  { id: "n1", name: "제네시스 G80", year: "2023", price: "5,480만원", mileage: "1.2만km", inDate: "8/21 입고" },
  { id: "n2", name: "카니발 9인승", year: "2022", price: "3,290만원", mileage: "2.8만km", inDate: "8/22 입고" },
  { id: "n3", name: "쏘렌토 하이브리드", year: "2023", price: "3,690만원", mileage: "8천km", inDate: "8/22 입고" },
  { id: "n4", name: "볼보 XC60", year: "2021", price: "4,120만원", mileage: "3.1만km", inDate: "8/23 입고" },
];

const initialPosts = [
  { id: "p1", date: "8/20", title: "여름철 타이어 점검, 이것만은 꼭 보세요", body: "장마철 앞두고 트레드 마모 정도와 공기압만 체크해도 사고를 절반은 줄일 수 있어요." },
  { id: "p2", date: "8/17", title: "성능점검기록부, 어디를 봐야 할까요", body: "사고이력보다 더 중요하게 보셔야 하는 항목이 있어요. 다음 글에서 예시로 설명드릴게요." },
];

const initialGuestbook = [
  { id: "g1", name: "익명", date: "8/22", message: "친절한 상담 감사했습니다 :)" },
  { id: "g2", name: "이OO", date: "8/19", message: "다음에 차 바꿀 때도 꼭 연락드릴게요!" },
];

const reels = [
  { id: "v1", tag: "차량", title: "E250 3분 완전정복", len: "0:52" },
  { id: "v2", tag: "정보성", title: "성능점검기록부 보는 법", len: "1:14" },
  { id: "v3", tag: "자기PR", title: "13년 동안 배운 것", len: "0:38" },
  { id: "v4", tag: "차량", title: "5시리즈 vs E클래스", len: "1:05" },
];

const channels = [
  { name: "YouTube", handle: "@doyun.drive", stat: "구독 4.2만" },
  { name: "Instagram", handle: "@doyun_v1", stat: "팔로워 1.8만" },
  { name: "블로그", handle: "도윤의 차고", stat: "이웃 3,100" },
];

const recommended = [
  { id: "r1", name: "벤츠 E250", year: "2022", price: "4,980만원", why: "최근 본 E250과 연식·주행거리 유사" },
  { id: "r2", name: "BMW 520d", year: "2021", price: "4,350만원", why: "찜한 차량과 동급 트림" },
  { id: "r3", name: "아우디 A6", year: "2022", price: "5,120만원", why: "같은 가격대 인기 매물" },
];

type SoldHistory = {
  id: string;
  car: string;
  year: string;
  soldAt: string;
  customerType?: string;
  purposes: string[];
  reasons: string[];
  comment?: string;
};

const initialSoldHistories: SoldHistory[] = [
  {
    id: "sh1",
    car: "쏘렌토 하이브리드",
    year: "2023",
    soldAt: "2026.08.18 판매 완료",
    customerType: "자녀가 있는 가족",
    purposes: ["가족용", "아이 등하원", "주말·여행"],
    reasons: ["넓은 공간", "안전성", "옵션·편의사양"],
    comment: "아이들과 함께 타실 차량이라 2열 공간과 편의사양을 중심으로 비교해드렸어요.",
  },
  {
    id: "sh2",
    car: "BMW 520d",
    year: "2021",
    soldAt: "2026.08.09 판매 완료",
    customerType: "사회초년생",
    purposes: ["출퇴근", "장거리 운전"],
    reasons: ["주행 성능", "연비·유지비", "차량 상태"],
  },
  {
    id: "sh3",
    car: "제네시스 G80",
    year: "2022",
    soldAt: "2026.07.28 판매 완료",
    customerType: "차량 교체 고객",
    purposes: ["출퇴근", "가족용"],
    reasons: ["승차감", "디자인", "브랜드"],
    comment: "기존 세단에서 한 단계 편안한 차량을 원하셔서 승차감과 실내 컨디션을 가장 우선해 안내드렸습니다.",
  },
  { id: "sh4", car: "벤츠 E250", year: "2022", soldAt: "2026.07.16 판매 완료", customerType: "신혼부부", purposes: ["출퇴근", "주말·여행"], reasons: ["디자인", "승차감", "브랜드"], comment: "두 분이 함께 타실 첫 세단이라 편안함과 디자인 만족도를 중심으로 안내드렸어요." },
  { id: "sh5", car: "기아 카니발 9인승", year: "2023", soldAt: "2026.07.03 판매 완료", customerType: "자영업자", purposes: ["가족용", "업무용", "주말·여행"], reasons: ["넓은 공간", "옵션·편의사양", "차량 상태"] },
  { id: "sh6", car: "현대 아반떼 CN7", year: "2024", soldAt: "2026.06.24 판매 완료", customerType: "사회초년생", purposes: ["출퇴근"], reasons: ["합리적인 가격", "연비·유지비", "차량 상태"] },
  { id: "sh7", car: "볼보 XC60", year: "2021", soldAt: "2026.06.11 판매 완료", customerType: "자녀가 있는 가족", purposes: ["가족용", "아이 등하원", "장거리 운전"], reasons: ["안전성", "승차감", "넓은 공간"] },
  { id: "sh8", car: "BMW X3", year: "2022", soldAt: "2026.05.30 판매 완료", customerType: "차량 교체 고객", purposes: ["출퇴근", "레저·캠핑"], reasons: ["주행 성능", "디자인", "브랜드"] },
  { id: "sh9", car: "현대 스타리아", year: "2023", soldAt: "2026.05.19 판매 완료", customerType: "법인·사업자", purposes: ["업무용"], reasons: ["넓은 공간", "합리적인 가격", "차량 상태"] },
  { id: "sh10", car: "기아 스포티지 하이브리드", year: "2023", soldAt: "2026.05.04 판매 완료", customerType: "신혼부부", purposes: ["출퇴근", "주말·여행"], reasons: ["연비·유지비", "옵션·편의사양", "디자인"] },
  { id: "sh11", car: "테슬라 Model Y", year: "2022", soldAt: "2026.04.22 판매 완료", customerType: "자영업자", purposes: ["출퇴근", "장거리 운전"], reasons: ["연비·유지비", "옵션·편의사양", "주행 성능"] },
  { id: "sh12", car: "제네시스 GV70", year: "2022", soldAt: "2026.04.08 판매 완료", customerType: "차량 교체 고객", purposes: ["출퇴근", "가족용"], reasons: ["디자인", "승차감", "안전성"] },
];

const soldVehicleOptions = [
  { id: "sv1", car: "벤츠 E250", year: "2022", soldAt: "2026.08.24 판매 완료" },
  { id: "sv2", car: "카니발 9인승", year: "2022", soldAt: "2026.08.22 판매 완료" },
  { id: "sv3", car: "볼보 XC60", year: "2021", soldAt: "2026.08.20 판매 완료" },
];

const customerTypeOptions = ["사회초년생", "신혼부부", "자녀가 있는 가족", "자영업자", "법인·사업자", "차량 교체 고객"];
const purposeOptions = ["출퇴근", "가족용", "아이 등하원", "주말·여행", "장거리 운전", "업무용", "레저·캠핑"];
const reasonOptions = [
  "합리적인 가격",
  "디자인",
  "승차감",
  "주행 성능",
  "연비·유지비",
  "넓은 공간",
  "안전성",
  "옵션·편의사양",
  "브랜드",
  "차량 상태",
];

const faqs = [
  { q: "성능점검기록부는 어디서 확인하나요?", a: "매물 상세페이지 하단 '성능·상태점검' 탭에서 원본 PDF를 확인하실 수 있어요." },
  { q: "가격 흥정이 가능한가요?", a: "표시가는 최종가 기준이며, 시승 후 컨디션 확인하신 뒤 별도 상담으로 조정 가능합니다." },
  { q: "지방 거주자도 거래할 수 있나요?", a: "탁송 서비스를 제공하고 있어요. 지역별 탁송비는 상담 시 안내드립니다." },
  { q: "할부 상담도 가능한가요?", a: "네, 제휴 캐피탈 3사 비교견적을 함께 안내해드려요." },
];

const weeklyDealerQuestion = {
  week: "8월 4주차",
  question: "중고차를 구매할 때, 주행거리와 연식 중 하나만 더 중요하게 봐야 한다면?",
  answer:
    "둘 중 하나만 꼽자면 저는 주행거리를 조금 더 중요하게 봅니다. 다만 숫자만 보지는 않아요. 같은 주행거리라도 어떻게 관리했는지에 따라 차량 상태는 크게 달라지기 때문에 정비 이력과 실제 컨디션을 꼭 함께 확인합니다.",
  answeredAt: "8/26",
};

const pastDealerAnswers = [
  {
    date: "8/19",
    question: "첫 차를 구매하는 고객에게 딱 하나만 조언한다면?",
    answer: "차량 가격에 예산을 전부 쓰지 않는 걸 권해요. 보험료와 초기 정비 비용까지 생각해서 여유 자금을 남겨두는 편이 좋습니다.",
  },
  {
    date: "8/12",
    question: "10만km가 넘은 중고차, 구매해도 괜찮을까요?",
    answer: "주행거리만으로 피할 필요는 없습니다. 소모품 교환과 정비 이력이 명확하고 현재 상태가 좋다면 충분히 좋은 선택지가 될 수 있어요.",
  },
  {
    date: "8/05",
    question: "중고차를 볼 때 고객들이 의외로 자주 놓치는 부분은 무엇인가요?",
    answer: "옵션보다 타이어와 소모품 상태를 놓치는 경우가 많아요. 구매 직후 들어갈 비용까지 포함해서 차량을 보는 게 좋습니다.",
  },
  {
    date: "7/29",
    question: "3천만원대 패밀리카를 고를 때 가장 먼저 보는 조건은?",
    answer: "가족 구성과 실제 탑승 패턴을 먼저 봅니다. 차가 커 보이는 것보다 카시트, 짐, 주차 환경까지 맞는지가 더 중요해요.",
  },
];

export default function CubeHome({ dealerSlug }: { dealerSlug: string }) {
  const dealer = getDealer(dealerSlug);

  const [activeCuration, setActiveCuration] = useState(curations[0].id);
  const [openFaq, setOpenFaq] = useState<string | null>(faqs[0].q);
  const [qrOpen, setQrOpen] = useState(false);
  const [answersOpen, setAnswersOpen] = useState(false);
  const [weeklyAnswerOpen, setWeeklyAnswerOpen] = useState(false);
  const [minseoWeeklyAnswer, setMinseoWeeklyAnswer] = useState("");
  const [soldHistoryOpen, setSoldHistoryOpen] = useState(false);
  const [ownerView, setOwnerView] = useState(false);
  const [soldHistories, setSoldHistories] = useState(initialSoldHistories);

  const [posts, setPosts] = useState(initialPosts);
  const [postTitle, setPostTitle] = useState("");
  const [postBody, setPostBody] = useState("");

  const [guestbook, setGuestbook] = useState(initialGuestbook);
  const [gbName, setGbName] = useState("");
  const [gbMessage, setGbMessage] = useState("");

  const currentCuration = curations.find((c) => c.id === activeCuration) ?? curations[0];

  function submitPost() {
    if (!postTitle.trim() || !postBody.trim()) return;
    setPosts((prev) => [
      { id: `p${Date.now()}`, date: "방금", title: postTitle.trim(), body: postBody.trim() },
      ...prev,
    ]);
    setPostTitle("");
    setPostBody("");
  }

  function submitGuestbook() {
    if (!gbMessage.trim()) return;
    setGuestbook((prev) => [
      { id: `g${Date.now()}`, name: gbName.trim() || "익명", date: "방금", message: gbMessage.trim() },
      ...prev,
    ]);
    setGbName("");
    setGbMessage("");
  }

  return (
    <main className="min-h-screen pb-28">
      {/* nav */}
      <header className="sticky top-0 z-30 backdrop-blur bg-ink/80 border-b border-line">
        <div className="mx-auto max-w-5xl px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CubeMark />
            <span className="font-display font-semibold tracking-tight">CUBE</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setOwnerView((v) => !v)}
              className="focus-ring text-xs px-3 py-2 rounded-full border border-line text-muted hover:text-bone hover:border-muted transition"
              title="프로토타입 확인용 — 실제로는 로그인 여부로 자동 판별돼요"
            >
              {ownerView ? "👤 딜러로 보는 중" : "🌐 방문자로 보는 중"}
            </button>
            <button
              onClick={() => setQrOpen(true)}
              className="focus-ring text-sm font-medium px-4 py-2 rounded-full bg-signal text-ink hover:brightness-110 transition"
            >
              전자명함
            </button>
          </div>
        </div>
      </header>

      <SubscribedLnb currentSlug={dealer.slug} />

      {/* hero / profile */}
      <section className="mx-auto max-w-5xl px-5 pt-6 lg:pt-10">
        <div className="facet rounded-cube bg-surface p-6 sm:p-8 flex flex-col sm:flex-row gap-6 sm:items-center">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-signal to-teal grid place-items-center text-2xl font-display font-bold text-ink shrink-0">
            {dealer.avatarInitial}
          </div>
          <div className="flex-1">
            <p className="eyebrow text-[11px] text-teal mb-1">SK V1 · {dealer.years}</p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">{dealer.name} 딜러</h1>
            <p className="text-muted mt-1 text-sm">{dealer.role}</p>
            <p className="mt-3 text-bone/90">{dealer.bio}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {dealer.aiTags.map((t, i) => (
                <span
                  key={t}
                  className={`text-xs px-3 py-1 rounded-full border ${
                    i === 0 ? "border-signal/40 text-signal bg-signal/10" : "border-line text-muted"
                  }`}
                >
                  {i === 0 ? "AI 요약 · " : ""}
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="flex sm:flex-col gap-3 sm:gap-2 sm:border-l sm:border-line sm:pl-6 shrink-0">
            <div>
              <p className="text-[11px] text-muted">총 방문자</p>
              <p className="font-mono text-lg text-bone">{dealer.totalVisitors.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-[11px] text-muted">오늘 방문자</p>
              <p className="font-mono text-lg text-teal">{dealer.todayVisitors.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </section>

      {/* bento grid */}
      <section className="mx-auto max-w-5xl px-5 mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* curation - wide */}
        <div className="facet rounded-cube bg-surface p-6 sm:col-span-2">
          <SectionHead eyebrow="01 — 큐레이션" title="차량 큐레이션" />
          <div className="mt-4 flex gap-2 overflow-x-auto scrollbar-none pb-1">
            {curations.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCuration(c.id)}
                className={`focus-ring shrink-0 text-left px-4 py-3 rounded-xl border transition ${
                  activeCuration === c.id
                    ? "border-signal bg-signal/10"
                    : "border-line bg-card hover:border-muted"
                }`}
              >
                <p className="text-[11px] text-muted eyebrow">{c.source}</p>
                <p className="text-sm font-medium mt-1 max-w-[220px]">{c.title}</p>
                <p className="text-xs text-teal mt-1">{c.count}대</p>
              </button>
            ))}
            {ownerView && (
              <button className="focus-ring shrink-0 text-sm px-4 py-3 rounded-xl border border-dashed border-line text-muted hover:text-bone hover:border-muted transition">
                + 내 컨셉 만들기
              </button>
            )}
          </div>

          <div className="mt-4 divide-y divide-line rounded-xl border border-line bg-card overflow-hidden">
            {currentCuration.cars.map((car) => (
              <div key={car.name} className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-card to-line shrink-0" />
                  <div>
                    <p className="text-sm font-medium">{car.name}</p>
                    <p className="text-[11px] text-muted">{car.year}식</p>
                  </div>
                </div>
                <span className="text-sm text-teal font-mono">{car.price}</span>
              </div>
            ))}
            <button className="focus-ring w-full text-center text-xs text-muted hover:text-bone py-2.5 transition">
              이 컨셉의 매물 {currentCuration.count}대 전체 보기 →
            </button>
          </div>
        </div>

        {/* this week's new arrivals - wide */}
        <div className="facet rounded-cube bg-surface p-6 sm:col-span-2">
          <SectionHead eyebrow="02 — 신규 입고" title="이번 주 입고된 차량" />
          <div className="mt-4 grid sm:grid-cols-4 gap-3">
            {newArrivals.map((car) => (
              <div key={car.id} className="rounded-xl border border-line bg-card p-4 relative">
                <span className="absolute top-3 right-3 text-[10px] px-2 py-0.5 rounded-full bg-teal/10 text-teal border border-teal/30">
                  {car.inDate}
                </span>
                <div className="h-20 rounded-lg bg-gradient-to-br from-card to-line mb-3" />
                <p className="text-sm font-medium">{car.name}</p>
                <p className="text-xs text-muted">{car.year}식 · {car.mileage}</p>
                <p className="text-sm text-teal font-mono mt-1">{car.price}</p>
              </div>
            ))}
          </div>
        </div>

        {/* weekly dealer question - wide */}
        <div className="facet rounded-cube bg-surface p-6 sm:col-span-2">
          <div className="flex items-start justify-between gap-4">
            <SectionHead eyebrow="03 — 딜러에게 물었습니다" title="이번 주, 딜러에게 물었습니다" />
            {(dealer.slug !== "minseo" || minseoWeeklyAnswer) && (
              <button
                onClick={() => setAnswersOpen(true)}
                className="focus-ring shrink-0 text-xs text-muted hover:text-bone transition mt-0.5"
              >
                지난 답변 모아보기 →
              </button>
            )}
          </div>

          <div className="mt-4 rounded-xl border border-line bg-card overflow-hidden">
            <div className="px-5 py-3 border-b border-line flex items-center justify-between gap-3">
              <span className="eyebrow text-[10px] text-teal">THIS WEEK · {weeklyDealerQuestion.week}</span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full border ${
                  dealer.slug === "minseo" && !minseoWeeklyAnswer
                    ? "border-line bg-surface text-muted"
                    : "border-signal/30 bg-signal/10 text-signal"
                }`}
              >
                {dealer.slug === "minseo" && !minseoWeeklyAnswer ? "답변 전" : "답변 완료"}
              </span>
            </div>

            {dealer.slug === "minseo" && !minseoWeeklyAnswer ? (
              <div className="grid sm:grid-cols-[1.05fr_0.95fr]">
                <div className="p-5 sm:p-6 sm:border-r border-line">
                  <p className="font-display text-3xl font-semibold text-signal leading-none">Q.</p>
                  <p className="mt-3 text-base sm:text-lg font-semibold leading-relaxed tracking-tight">
                    {weeklyDealerQuestion.question}
                  </p>
                </div>
                <div className="p-5 sm:p-6 flex flex-col justify-center">
                  <p className="text-sm font-medium">아직 이번 주 질문에 답변하지 않았어요.</p>
                  <p className="text-xs text-muted mt-2 leading-relaxed">
                    딜러님의 경험과 생각을 짧게 남겨보세요. 답변은 등록 후 바로 CUBE에 보여집니다.
                  </p>
                  {ownerView ? (
                    <button
                      onClick={() => setWeeklyAnswerOpen(true)}
                      className="focus-ring mt-5 self-start text-xs px-4 py-2.5 rounded-full bg-signal text-ink font-medium hover:brightness-110 transition"
                    >
                      답변하기
                    </button>
                  ) : (
                    <span className="mt-5 text-[11px] text-muted">딜러가 답변하면 이곳에 바로 표시됩니다.</span>
                  )}
                </div>
              </div>
            ) : (
              <div className="grid sm:grid-cols-[0.95fr_1.25fr]">
                <div className="p-5 sm:p-6 sm:border-r border-line">
                  <p className="font-display text-3xl font-semibold text-signal leading-none">Q.</p>
                  <p className="mt-3 text-base sm:text-lg font-semibold leading-relaxed tracking-tight">
                    {weeklyDealerQuestion.question}
                  </p>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="font-display text-3xl text-teal/40 leading-none">“</p>
                  <p className="mt-1 text-sm text-bone/90 leading-7">
                    {dealer.slug === "minseo" ? minseoWeeklyAnswer : weeklyDealerQuestion.answer}
                  </p>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-signal to-teal grid place-items-center text-xs font-display font-bold text-ink">
                      {dealer.avatarInitial}
                    </div>
                    <div>
                      <p className="text-xs font-medium">{dealer.name} 딜러</p>
                      <p className="text-[10px] text-muted font-mono">{dealer.slug === "minseo" ? "방금 답변" : `${weeklyDealerQuestion.answeredAt} 답변`}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* posts - wide */}
        <div className="facet rounded-cube bg-surface p-6 sm:col-span-2">
          <SectionHead eyebrow="04 — 게시물" title={`${dealer.name}님의 이야기`} />

          {ownerView && (
            <div className="mt-4 rounded-xl border border-dashed border-line bg-card p-4 space-y-2">
              <input
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                placeholder="제목을 입력하세요"
                className="focus-ring w-full bg-transparent border-b border-line py-1.5 text-sm outline-none placeholder:text-muted"
              />
              <textarea
                value={postBody}
                onChange={(e) => setPostBody(e.target.value)}
                placeholder="내용을 입력하세요"
                rows={2}
                className="focus-ring w-full bg-transparent border-b border-line py-1.5 text-sm outline-none resize-none placeholder:text-muted"
              />
              <div className="flex justify-end">
                <button
                  onClick={submitPost}
                  className="focus-ring text-xs px-4 py-2 rounded-full bg-signal text-ink font-medium hover:brightness-110 transition"
                >
                  게시하기
                </button>
              </div>
            </div>
          )}

          <div className="mt-4 space-y-3">
            {posts.map((p) => (
              <div key={p.id} className="rounded-xl border border-line bg-card p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{p.title}</p>
                  <span className="text-[11px] text-muted font-mono shrink-0 ml-3">{p.date}</span>
                </div>
                <p className="text-sm text-muted mt-1.5 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* short-form */}
        <div className="facet rounded-cube bg-surface p-6">
          <SectionHead eyebrow="05 — 숏폼" title="영상" />
          <div className="mt-4 grid grid-cols-2 gap-3">
            {reels.map((r) => (
              <div key={r.id} className="rounded-xl overflow-hidden border border-line bg-card aspect-[9/12] relative group cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
                <span className="absolute top-2 left-2 text-[10px] px-2 py-0.5 rounded-full bg-ink/70 text-teal border border-teal/30">
                  {r.tag}
                </span>
                <span className="absolute bottom-2 right-2 text-[10px] text-bone/80 font-mono">{r.len}</span>
                <p className="absolute bottom-2 left-2 right-8 text-xs font-medium leading-tight">{r.title}</p>
              </div>
            ))}
          </div>
        </div>

        {/* channels */}
        <div className="facet rounded-cube bg-surface p-6">
          <SectionHead eyebrow="06 — 채널" title="외부 채널" />
          <div className="mt-4 space-y-2">
            {channels.map((ch) => (
              <a
                key={ch.name}
                href="#"
                className="focus-ring flex items-center justify-between px-4 py-3 rounded-xl border border-line bg-card hover:border-teal/50 transition"
              >
                <div>
                  <p className="text-sm font-medium">{ch.name}</p>
                  <p className="text-xs text-muted">{ch.handle}</p>
                </div>
                <span className="text-xs text-teal font-mono">{ch.stat}</span>
              </a>
            ))}
          </div>
        </div>

        {/* AI recommendation - wide */}
        <div className="facet rounded-cube bg-surface p-6 sm:col-span-2">
          <SectionHead eyebrow="07 — AI 추천" title={`지금 ${dealer.name}님의 매물 중 이런 걸 찾고 계셨죠`} />
          <div className="mt-4 grid sm:grid-cols-3 gap-3">
            {recommended.map((c) => (
              <div key={c.id} className="rounded-xl border border-line bg-card p-4">
                <div className="h-24 rounded-lg bg-gradient-to-br from-card to-line mb-3" />
                <p className="text-sm font-medium">{c.name}</p>
                <p className="text-xs text-muted">{c.year}식 · {c.price}</p>
                <p className="text-[11px] text-teal mt-2">✦ {c.why}</p>
              </div>
            ))}
          </div>
        </div>

        {/* sold history - full width */}
        <div className="facet rounded-cube bg-surface p-6 sm:col-span-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              <SectionHead eyebrow="08 — 판매 히스토리" title="판매 완료 히스토리" />
              <p className="text-xs text-muted mt-2">{dealer.name} 딜러가 판매 완료한 차량과 고객의 선택 이야기를 모아봤어요.</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {ownerView && (
                <button
                  onClick={() => setSoldHistoryOpen(true)}
                  className="focus-ring text-[11px] px-3 py-2 rounded-full border border-signal/40 text-signal bg-signal/10 hover:bg-signal/15 transition"
                >
                  + 히스토리 등록
                </button>
              )}
              <button
                onClick={() => setSoldHistoryAllOpen(true)}
                className="focus-ring text-[11px] px-3 py-2 rounded-full border border-line text-bone/80 hover:border-teal/50 hover:text-teal transition"
              >
                전체 보기 →
              </button>
            </div>
          </div>

          <div className="mt-5 grid md:grid-cols-3 gap-3">
            {soldHistories.slice(0, 3).map((item) => (
              <SoldHistoryCard key={item.id} item={item} compact />
            ))}
          </div>
          <button
            onClick={() => setSoldHistoryAllOpen(true)}
            className="focus-ring mt-4 w-full rounded-xl border border-line bg-card px-4 py-3 text-xs text-muted hover:text-teal hover:border-teal/40 transition"
          >
            지금까지 판매 완료한 차량 {soldHistories.length}대 모두 보기
          </button>
        </div>

        {/* guestbook */}
        <div className="facet rounded-cube bg-surface p-6">
          <SectionHead eyebrow="09 — 방명록" title="방명록" />
          <div className="mt-4 space-y-2">
            <input
              value={gbName}
              onChange={(e) => setGbName(e.target.value)}
              placeholder="이름 (선택)"
              className="focus-ring w-full bg-transparent border-b border-line py-1.5 text-sm outline-none placeholder:text-muted"
            />
            <div className="flex gap-2">
              <input
                value={gbMessage}
                onChange={(e) => setGbMessage(e.target.value)}
                placeholder="한마디 남겨보세요"
                className="focus-ring flex-1 bg-transparent border-b border-line py-1.5 text-sm outline-none placeholder:text-muted"
                onKeyDown={(e) => e.key === "Enter" && submitGuestbook()}
              />
              <button
                onClick={submitGuestbook}
                className="focus-ring text-xs px-3 py-1.5 rounded-full bg-signal text-ink font-medium hover:brightness-110 transition shrink-0"
              >
                남기기
              </button>
            </div>
          </div>
          <div className="mt-4 space-y-2.5 max-h-56 overflow-y-auto scrollbar-none pr-1">
            {guestbook.map((g) => (
              <div key={g.id} className="rounded-xl border border-line bg-card p-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium">{g.name}</p>
                  <span className="text-[10px] text-muted font-mono">{g.date}</span>
                </div>
                <p className="text-sm text-bone/90 mt-1 leading-relaxed">{g.message}</p>
              </div>
            ))}
          </div>
        </div>

        {/* event zone */}
        <div className="facet rounded-cube bg-gradient-to-br from-signal/15 to-surface p-6 flex flex-col justify-between sm:col-span-2">
          <div>
            <SectionHead eyebrow="10 — 이벤트존" title={`8월, ${dealer.name}님과 상담하면`} />
            <p className="mt-4 text-bone/90 text-sm leading-relaxed">
              이번 달 상담 예약하고 계약하시면 블랙박스 무상 장착 + 반년 소모품 쿠폰을 드려요.
            </p>
          </div>
          <button className="focus-ring mt-5 self-start text-sm px-4 py-2 rounded-full bg-signal text-ink font-medium hover:brightness-110 transition">
            이벤트 상담 예약
          </button>
        </div>

        {/* FAQ - wide */}
        <div className="facet rounded-cube bg-surface p-6 sm:col-span-2">
          <SectionHead eyebrow="11 — FAQ" title="자주 묻는 질문" />
          <div className="mt-4 divide-y divide-line">
            {faqs.map((f) => {
              const open = openFaq === f.q;
              return (
                <div key={f.q} className="py-3">
                  <button
                    onClick={() => setOpenFaq(open ? null : f.q)}
                    className="focus-ring w-full flex items-center justify-between text-left"
                  >
                    <span className="text-sm font-medium">{f.q}</span>
                    <span className={`text-muted transition ${open ? "rotate-45" : ""}`}>+</span>
                  </button>
                  {open && <p className="text-sm text-muted mt-2 leading-relaxed pr-6">{f.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* floating e-card CTA (mobile) */}
      <button
        onClick={() => setQrOpen(true)}
        className="focus-ring fixed bottom-6 right-5 sm:hidden w-14 h-14 rounded-full bg-signal text-ink grid place-items-center shadow-lg shadow-signal/30"
        aria-label="전자명함 열기"
      >
        <QrGlyph />
      </button>

      {qrOpen && <QrModal dealerName={dealer.name} dealerRole={dealer.role} onClose={() => setQrOpen(false)} />}
      {answersOpen && (
        <DealerAnswersModal
          dealerName={dealer.name}
          avatarInitial={dealer.avatarInitial}
          onClose={() => setAnswersOpen(false)}
        />
      )}
      {weeklyAnswerOpen && (
        <WeeklyAnswerModal
          dealerName={dealer.name}
          question={weeklyDealerQuestion.question}
          onClose={() => setWeeklyAnswerOpen(false)}
          onSubmit={(answer) => {
            setMinseoWeeklyAnswer(answer);
            setWeeklyAnswerOpen(false);
          }}
        />
      )}
      {soldHistoryAllOpen && (
        <SoldHistoryArchiveModal
          dealerName={dealer.name}
          histories={soldHistories}
          onClose={() => setSoldHistoryAllOpen(false)}
        />
      )}
      {soldHistoryOpen && (
        <SoldHistoryModal
          onClose={() => setSoldHistoryOpen(false)}
          onSubmit={(history) => {
            setSoldHistories((prev) => [history, ...prev]);
            setSoldHistoryOpen(false);
          }}
        />
      )}
    </main>
  );
}

function SoldHistoryCard({ item, compact = false }: { item: SoldHistory; compact?: boolean }) {
  return (
    <article className="rounded-xl border border-line bg-card overflow-hidden h-full">
      <div className={`${compact ? "h-28" : "h-36"} bg-gradient-to-br from-card to-line relative`}>
        <span className="absolute top-3 left-3 text-[10px] px-2 py-0.5 rounded-full bg-ink/75 text-teal border border-teal/30">SOLD</span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-medium">{item.car}</p>
            <p className="text-[11px] text-muted mt-0.5">{item.year}식 · {item.soldAt}</p>
          </div>
          {item.customerType && (
            <span className="text-[10px] px-2 py-1 rounded-full border border-signal/30 bg-signal/10 text-signal shrink-0">{item.customerType}</span>
          )}
        </div>
        {(item.purposes.length > 0 || item.reasons.length > 0) && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {[...item.purposes, ...item.reasons].slice(0, compact ? 4 : 6).map((tag, index) => (
              <span key={`${tag}-${index}`} className="text-[10px] px-2 py-1 rounded-full border border-line text-bone/80">#{tag}</span>
            ))}
            {[...item.purposes, ...item.reasons].length > (compact ? 4 : 6) && (
              <span className="text-[10px] px-2 py-1 rounded-full border border-line text-muted">+{[...item.purposes, ...item.reasons].length - (compact ? 4 : 6)}</span>
            )}
          </div>
        )}
        {!compact && item.comment && (
          <div className="mt-3 pt-3 border-t border-line">
            <p className="text-[10px] eyebrow text-muted">딜러 코멘트</p>
            <p className="text-xs text-bone/85 leading-relaxed mt-1.5 line-clamp-3">“{item.comment}”</p>
          </div>
        )}
      </div>
    </article>
  );
}

function SoldHistoryArchiveModal({
  dealerName,
  histories,
  onClose,
}: {
  dealerName: string;
  histories: SoldHistory[];
  onClose: () => void;
}) {
  const [customerFilters, setCustomerFilters] = useState<string[]>([]);
  const [purposeFilters, setPurposeFilters] = useState<string[]>([]);
  const [reasonFilters, setReasonFilters] = useState<string[]>([]);

  const toggle = (list: string[], value: string, setList: (next: string[]) => void) =>
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);

  const filtered = histories.filter((item) => {
    const customerMatch = customerFilters.length === 0 || (!!item.customerType && customerFilters.includes(item.customerType));
    const purposeMatch = purposeFilters.length === 0 || purposeFilters.some((tag) => item.purposes.includes(tag));
    const reasonMatch = reasonFilters.length === 0 || reasonFilters.some((tag) => item.reasons.includes(tag));
    return customerMatch && purposeMatch && reasonMatch;
  });

  const activeCount = customerFilters.length + purposeFilters.length + reasonFilters.length;
  const clearFilters = () => {
    setCustomerFilters([]);
    setPurposeFilters([]);
    setReasonFilters([]);
  };

  return (
    <div className="fixed inset-0 z-50 bg-ink/90 backdrop-blur-sm overflow-y-auto" onClick={onClose}>
      <div className="min-h-full px-4 sm:px-6 py-6 sm:py-10">
        <div className="facet rounded-cube bg-surface max-w-7xl mx-auto overflow-hidden" onClick={(e) => e.stopPropagation()}>
          <div className="p-6 sm:p-8 border-b border-line flex items-start justify-between gap-5">
            <div>
              <p className="eyebrow text-[11px] text-teal">SOLD HISTORY</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-1">{dealerName} 딜러의 판매 완료 히스토리</h2>
              <p className="text-xs text-muted mt-2">고객 유형, 이용 목적, 차량 선택 이유를 눌러 원하는 판매 사례를 찾아보세요.</p>
            </div>
            <button onClick={onClose} className="focus-ring w-9 h-9 rounded-full border border-line text-muted hover:text-bone hover:border-muted transition shrink-0" aria-label="닫기">×</button>
          </div>

          <div className="p-6 sm:p-8 border-b border-line bg-card/40">
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="flex items-baseline gap-2">
                <p className="text-sm font-medium">태그로 찾아보기</p>
                {activeCount > 0 && <span className="text-[10px] text-teal font-mono">{activeCount}개 선택</span>}
              </div>
              {activeCount > 0 && (
                <button onClick={clearFilters} className="text-[11px] text-muted hover:text-bone transition">선택 초기화</button>
              )}
            </div>
            <FilterTagGroup title="고객 유형" options={customerTypeOptions} selected={customerFilters} onToggle={(v) => toggle(customerFilters, v, setCustomerFilters)} accent="signal" />
            <FilterTagGroup title="주요 이용 목적" options={purposeOptions} selected={purposeFilters} onToggle={(v) => toggle(purposeFilters, v, setPurposeFilters)} accent="teal" />
            <FilterTagGroup title="차량 선택 이유" options={reasonOptions} selected={reasonFilters} onToggle={(v) => toggle(reasonFilters, v, setReasonFilters)} accent="bone" />
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex items-baseline justify-between gap-3 mb-5">
              <p className="font-display text-lg font-semibold">판매 완료 차량</p>
              <span className="text-xs text-muted">총 {filtered.length}대</span>
            </div>
            {filtered.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map((item) => <SoldHistoryCard key={item.id} item={item} />)}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-line py-16 text-center">
                <p className="text-sm text-bone/80">선택한 태그와 일치하는 판매 차량이 없어요.</p>
                <button onClick={clearFilters} className="mt-3 text-xs text-teal">필터 초기화</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterTagGroup({
  title,
  options,
  selected,
  onToggle,
  accent,
}: {
  title: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
  accent: "signal" | "teal" | "bone";
}) {
  const activeClass = accent === "signal"
    ? "border-signal bg-signal/15 text-signal"
    : accent === "teal"
      ? "border-teal bg-teal/15 text-teal"
      : "border-bone/50 bg-bone/10 text-bone";
  return (
    <div className="mb-4 last:mb-0">
      <p className="text-[10px] eyebrow text-muted mb-2">{title}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = selected.includes(option);
          return (
            <button key={option} onClick={() => onToggle(option)} className={`focus-ring text-[11px] px-3 py-1.5 rounded-full border transition ${active ? activeClass : "border-line text-muted bg-surface hover:text-bone hover:border-muted"}`}>
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function WeeklyAnswerModal({
  dealerName,
  question,
  onClose,
  onSubmit,
}: {
  dealerName: string;
  question: string;
  onClose: () => void;
  onSubmit: (answer: string) => void;
}) {
  const [answer, setAnswer] = useState("");

  return (
    <div className="fixed inset-0 z-50 bg-ink/80 backdrop-blur-sm grid place-items-center px-5 py-8" onClick={onClose}>
      <div
        className="facet rounded-cube bg-surface max-w-xl w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-line flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow text-[11px] text-teal">이번 주, 딜러에게 물었습니다</p>
            <h3 className="font-display text-xl font-semibold mt-1">{dealerName} 딜러님의 답변</h3>
            <p className="text-xs text-muted mt-1">2~5문장 정도로 편하게 답변해주세요.</p>
          </div>
          <button
            onClick={onClose}
            className="focus-ring w-8 h-8 rounded-full border border-line text-muted hover:text-bone hover:border-muted transition shrink-0"
            aria-label="닫기"
          >
            ×
          </button>
        </div>
        <div className="p-6">
          <div className="rounded-xl border border-line bg-card p-4">
            <p className="font-display text-2xl font-semibold text-signal leading-none">Q.</p>
            <p className="mt-2 text-sm font-medium leading-relaxed">{question}</p>
          </div>
          <div className="mt-5">
            <label className="text-sm font-medium">딜러님의 생각을 알려주세요.</label>
            <textarea
              autoFocus
              value={answer}
              onChange={(e) => setAnswer(e.target.value.slice(0, 300))}
              rows={6}
              placeholder="예) 저는 주행거리보다 실제 차량 상태와 관리 이력을 함께 보는 편이에요. 숫자만으로 판단하기보다 정비 이력과 현재 컨디션을 꼭 확인해보시길 권합니다."
              className="focus-ring mt-2 w-full rounded-xl border border-line bg-card px-4 py-3 text-sm leading-6 outline-none resize-none placeholder:text-muted"
            />
            <p className="mt-1 text-right text-[10px] text-muted font-mono">{answer.length} / 300</p>
          </div>
          <div className="mt-6 flex justify-end gap-2">
            <button
              onClick={onClose}
              className="focus-ring text-xs px-4 py-2.5 rounded-full border border-line text-muted hover:text-bone hover:border-muted transition"
            >
              취소
            </button>
            <button
              onClick={() => answer.trim() && onSubmit(answer.trim())}
              disabled={!answer.trim()}
              className="focus-ring text-xs px-5 py-2.5 rounded-full bg-signal text-ink font-medium hover:brightness-110 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              답변 등록
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SoldHistoryModal({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: (history: SoldHistory) => void;
}) {
  const [vehicleId, setVehicleId] = useState(soldVehicleOptions[0].id);
  const [customerType, setCustomerType] = useState("");
  const [purposes, setPurposes] = useState<string[]>([]);
  const [reasons, setReasons] = useState<string[]>([]);
  const [comment, setComment] = useState("");

  const selectedVehicle = soldVehicleOptions.find((v) => v.id === vehicleId) ?? soldVehicleOptions[0];

  function toggle(list: string[], value: string, setList: (next: string[]) => void) {
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  }

  function submit() {
    onSubmit({
      id: `sh${Date.now()}`,
      car: selectedVehicle.car,
      year: selectedVehicle.year,
      soldAt: selectedVehicle.soldAt,
      customerType: customerType || undefined,
      purposes,
      reasons,
      comment: comment.trim() || undefined,
    });
  }

  return (
    <div className="fixed inset-0 z-50 bg-ink/80 backdrop-blur-sm grid place-items-center px-5 py-8" onClick={onClose}>
      <div
        className="facet rounded-cube bg-surface max-w-2xl w-full max-h-[88vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-line flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow text-[11px] text-teal">판매 완료 히스토리</p>
            <h3 className="font-display text-xl font-semibold mt-1">판매 스토리 등록</h3>
            <p className="text-xs text-muted mt-1">몇 가지 항목만 선택하면 CUBE의 판매 히스토리 카드가 완성돼요.</p>
          </div>
          <button
            onClick={onClose}
            className="focus-ring w-8 h-8 rounded-full border border-line text-muted hover:text-bone hover:border-muted transition shrink-0"
            aria-label="닫기"
          >
            ×
          </button>
        </div>

        <div className="p-6 overflow-y-auto scrollbar-none space-y-6">
          <div>
            <p className="text-sm font-medium">판매 완료 차량</p>
            <div className="mt-2 grid sm:grid-cols-3 gap-2">
              {soldVehicleOptions.map((vehicle) => (
                <button
                  key={vehicle.id}
                  onClick={() => setVehicleId(vehicle.id)}
                  className={`focus-ring text-left rounded-xl border p-3 transition ${
                    vehicleId === vehicle.id ? "border-signal bg-signal/10" : "border-line bg-card hover:border-muted"
                  }`}
                >
                  <p className="text-xs font-medium">{vehicle.car}</p>
                  <p className="text-[10px] text-muted mt-1">{vehicle.year}식</p>
                </button>
              ))}
            </div>
          </div>

          <ChoiceGroup
            title="어떤 고객님이 구매하셨나요?"
            helper="가장 가까운 유형 하나를 선택해주세요. · 선택"
            options={customerTypeOptions}
            selected={customerType ? [customerType] : []}
            onToggle={(value) => setCustomerType(customerType === value ? "" : value)}
          />

          <ChoiceGroup
            title="주요 이용 목적은 무엇인가요?"
            helper="여러 개 선택할 수 있어요. · 선택"
            options={purposeOptions}
            selected={purposes}
            onToggle={(value) => toggle(purposes, value, setPurposes)}
          />

          <ChoiceGroup
            title="이 차량을 선택한 이유는 무엇인가요?"
            helper="여러 개 선택할 수 있어요. · 선택"
            options={reasonOptions}
            selected={reasons}
            onToggle={(value) => toggle(reasons, value, setReasons)}
          />

          <div>
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-sm font-medium">딜러 코멘트 <span className="text-xs text-muted font-normal">· 선택</span></p>
              <span className="text-[10px] text-muted font-mono">{comment.length}/300</span>
            </div>
            <p className="text-xs text-muted mt-1">이번 판매에서 기억에 남는 이야기나 차량을 추천한 이유를 자유롭게 작성해주세요.</p>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value.slice(0, 300))}
              rows={4}
              placeholder="예) 출퇴근과 주말 가족 이용을 함께 고려하셔서 공간이 넓고 승차감이 좋은 차량을 중심으로 상담했어요."
              className="focus-ring mt-3 w-full rounded-xl border border-line bg-card p-4 text-sm outline-none resize-none placeholder:text-muted/70"
            />
          </div>
        </div>

        <div className="p-5 border-t border-line flex justify-end gap-2">
          <button onClick={onClose} className="focus-ring text-xs px-4 py-2 rounded-full border border-line text-muted hover:text-bone transition">
            취소
          </button>
          <button onClick={submit} className="focus-ring text-xs px-4 py-2 rounded-full bg-signal text-ink font-medium hover:brightness-110 transition">
            히스토리에 등록
          </button>
        </div>
      </div>
    </div>
  );
}

function ChoiceGroup({
  title,
  helper,
  options,
  selected,
  onToggle,
}: {
  title: string;
  helper: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <div>
      <p className="text-sm font-medium">{title}</p>
      <p className="text-xs text-muted mt-1">{helper}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => {
          const active = selected.includes(option);
          return (
            <button
              key={option}
              onClick={() => onToggle(option)}
              className={`focus-ring text-xs px-3 py-2 rounded-full border transition ${
                active ? "border-signal bg-signal/10 text-signal" : "border-line bg-card text-muted hover:text-bone hover:border-muted"
              }`}
            >
              {active ? "✓ " : ""}{option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function DealerAnswersModal({
  dealerName,
  avatarInitial,
  onClose,
}: {
  dealerName: string;
  avatarInitial: string;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 bg-ink/80 backdrop-blur-sm grid place-items-center px-5 py-8" onClick={onClose}>
      <div
        className="facet rounded-cube bg-surface max-w-2xl w-full max-h-[82vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-line flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow text-[11px] text-teal">딜러에게 물었습니다</p>
            <h3 className="font-display text-xl font-semibold mt-1">{dealerName} 딜러의 지난 답변</h3>
            <p className="text-xs text-muted mt-1">매주 질문에 답한 기록을 모아볼 수 있어요.</p>
          </div>
          <button
            onClick={onClose}
            className="focus-ring w-8 h-8 rounded-full border border-line text-muted hover:text-bone hover:border-muted transition shrink-0"
            aria-label="닫기"
          >
            ×
          </button>
        </div>

        <div className="p-6 overflow-y-auto scrollbar-none space-y-3">
          {pastDealerAnswers.map((item, index) => (
            <article key={`${item.date}-${index}`} className="rounded-xl border border-line bg-card p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="eyebrow text-[10px] text-teal">Q&A</span>
                <span className="text-[10px] text-muted font-mono">{item.date}</span>
              </div>
              <p className="mt-2 text-sm font-semibold leading-relaxed">Q. {item.question}</p>
              <p className="mt-3 text-sm text-bone/80 leading-6">{item.answer}</p>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-signal to-teal grid place-items-center text-[10px] font-display font-bold text-ink">
                  {avatarInitial}
                </div>
                <span className="text-[11px] text-muted">{dealerName} 딜러</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="eyebrow text-[11px] text-teal">{eyebrow}</p>
      <h2 className="font-display text-lg font-semibold tracking-tight mt-1">{title}</h2>
    </div>
  );
}

function CubeMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M12 2 L21 7 L21 17 L12 22 L3 17 L3 7 Z" stroke="#FF4B3E" strokeWidth="1.4" fill="none" />
      <path d="M12 2 L12 12 L21 7" stroke="#4FD1C5" strokeWidth="1.4" fill="none" />
      <path d="M12 12 L3 7" stroke="#4FD1C5" strokeWidth="1.4" fill="none" />
      <path d="M12 12 L12 22" stroke="#4FD1C5" strokeWidth="1.4" fill="none" />
    </svg>
  );
}

function QrGlyph() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="7" height="7" stroke="#12141A" strokeWidth="1.6" />
      <rect x="14" y="3" width="7" height="7" stroke="#12141A" strokeWidth="1.6" />
      <rect x="3" y="14" width="7" height="7" stroke="#12141A" strokeWidth="1.6" />
      <rect x="14" y="14" width="3" height="3" fill="#12141A" />
      <rect x="18" y="18" width="3" height="3" fill="#12141A" />
    </svg>
  );
}

function QrModal({
  dealerName,
  dealerRole,
  onClose,
}: {
  dealerName: string;
  dealerRole: string;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 bg-ink/80 backdrop-blur-sm grid place-items-center px-5" onClick={onClose}>
      <div className="facet rounded-cube bg-surface p-7 max-w-sm w-full text-center" onClick={(e) => e.stopPropagation()}>
        <p className="eyebrow text-[11px] text-teal">전자명함</p>
        <h3 className="font-display text-xl font-semibold mt-1">{dealerName} 딜러</h3>
        <p className="text-xs text-muted mt-1">{dealerRole}</p>

        <div className="mx-auto mt-5 w-40 h-40 rounded-xl bg-bone p-3">
          <FakeQr />
        </div>

        <p className="text-xs text-muted mt-4">QR을 스캔하면 이 CUBE 페이지로 바로 연결돼요</p>

        <div className="mt-5 flex gap-2">
          <button className="focus-ring flex-1 text-sm py-2.5 rounded-full bg-signal text-ink font-medium hover:brightness-110 transition">
            연락처 저장
          </button>
          <button
            onClick={onClose}
            className="focus-ring flex-1 text-sm py-2.5 rounded-full border border-line text-bone hover:border-muted transition"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}

function FakeQr() {
  const seed = [1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1];
  const grid = Array.from({ length: 8 }, (_, r) =>
    Array.from({ length: 8 }, (_, c) => seed[(r * 8 + c) % seed.length])
  );
  return (
    <svg viewBox="0 0 8 8" className="w-full h-full">
      {grid.map((row, r) =>
        row.map((v, c) =>
          v ? <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#12141A" /> : null
        )
      )}
      <rect x="0" y="0" width="2" height="2" fill="none" stroke="#12141A" strokeWidth="0.3" />
      <rect x="6" y="0" width="2" height="2" fill="none" stroke="#12141A" strokeWidth="0.3" />
      <rect x="0" y="6" width="2" height="2" fill="none" stroke="#12141A" strokeWidth="0.3" />
    </svg>
  );
}
