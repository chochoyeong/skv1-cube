export type Dealer = {
  slug: string;
  name: string;
  role: string;
  years: string;
  bio: string;
  aiTags: string[];
  avatarInitial: string;
  totalVisitors: number;
  todayVisitors: number;
};

export const DEALERS: Dealer[] = [
  {
    slug: "doyun",
    name: "김도윤",
    role: "SK V1 인증딜러 · 서울 강남",
    years: "13년차",
    bio: "수입 세단 위주로 상담해요. 계약 후에도 3년은 책임집니다.",
    aiTags: ["수입차 중심 딜러", "A/S 만족도 상위 5%", "평균 응답 8분"],
    avatarInitial: "도",
    totalVisitors: 48213,
    todayVisitors: 132,
  },
  {
    slug: "minseo",
    name: "박민서",
    role: "SK V1 인증딜러 · 경기 분당",
    years: "7년차",
    bio: "패밀리카·SUV 상담을 주로 해요. 아이 있는 가정 눈높이로 설명드려요.",
    aiTags: ["SUV·패밀리카 중심 딜러", "재방문율 상위 10%", "평균 응답 15분"],
    avatarInitial: "민",
    totalVisitors: 21870,
    todayVisitors: 64,
  },
  {
    slug: "jaehyun",
    name: "이재현",
    role: "SK V1 인증딜러 · 인천",
    years: "5년차",
    bio: "합리적인 가격의 준중형·경차를 주로 다룹니다.",
    aiTags: ["가성비 딜러", "빠른 상담 응답", "평균 응답 5분"],
    avatarInitial: "재",
    totalVisitors: 9540,
    todayVisitors: 28,
  },
];

export function getDealer(slug: string): Dealer {
  return DEALERS.find((d) => d.slug === slug) ?? DEALERS[0];
}

