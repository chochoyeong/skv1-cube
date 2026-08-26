"use client";

import { useState } from "react";
import Link from "next/link";

const stats = [
  { label: "이번 주 방문", value: "1,284", delta: "+18%" },
  { label: "평균 체류시간", value: "2:41", delta: "+0:22" },
  { label: "전자명함 스캔", value: "96", delta: "+7%" },
  { label: "문의 전환율", value: "6.8%", delta: "+1.1p" },
];

const blockPerf = [
  { name: "AI 추천 매물", views: 812, clicks: 214, rate: "26.4%" },
  { name: "차량 큐레이션", views: 690, clicks: 133, rate: "19.3%" },
  { name: "숏폼 영상", views: 954, clicks: 301, rate: "31.6%" },
  { name: "이벤트존", views: 540, clicks: 88, rate: "16.3%" },
  { name: "판매 완료 히스토리", views: 402, clicks: 51, rate: "12.7%" },
];

const trafficSource = [
  { label: "인스타그램", pct: 38 },
  { label: "직접 방문 · QR", pct: 27 },
  { label: "유튜브", pct: 22 },
  { label: "플랫폼 내 추천", pct: 13 },
];

const faqDraft = [
  { q: "성능점검기록부는 어디서 확인하나요?", a: "매물 상세페이지 하단 '성능·상태점검' 탭에서 원본 PDF를 확인하실 수 있어요." },
  { q: "가격 흥정이 가능한가요?", a: "표시가는 최종가 기준이며, 시승 후 컨디션 확인하신 뒤 별도 상담으로 조정 가능합니다." },
];

type Tab = "analytics" | "faq" | "event";

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>("analytics");

  return (
    <main className="min-h-screen pb-20">
      <header className="sticky top-0 z-30 backdrop-blur bg-ink/80 border-b border-line">
        <div className="mx-auto max-w-5xl px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-sm text-muted hover:text-bone transition focus-ring">← CUBE 보기</Link>
          </div>
          <span className="eyebrow text-[11px] text-teal">딜러 관리 화면</span>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-5 pt-8">
        <h1 className="font-display text-2xl font-semibold tracking-tight">도윤님의 CUBE 관리</h1>
        <p className="text-muted text-sm mt-1">애널리틱스를 확인하고 FAQ·이벤트존을 직접 편집하세요.</p>

        <div className="mt-6 flex gap-1 p-1 rounded-full border border-line w-fit bg-surface">
          {([
            ["analytics", "애널리틱스"],
            ["faq", "FAQ 관리"],
            ["event", "이벤트존 관리"],
          ] as [Tab, string][]).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`focus-ring text-sm px-4 py-2 rounded-full transition ${
                tab === key ? "bg-signal text-ink font-medium" : "text-muted hover:text-bone"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {tab === "analytics" && (
        <section className="mx-auto max-w-5xl px-5 mt-6 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="facet rounded-cube bg-surface p-4">
                <p className="text-xs text-muted">{s.label}</p>
                <p className="font-display text-2xl font-semibold mt-1">{s.value}</p>
                <p className="text-[11px] text-teal font-mono mt-1">{s.delta}</p>
              </div>
            ))}
          </div>

          <div className="facet rounded-cube bg-surface p-6">
            <p className="eyebrow text-[11px] text-teal">블록별 성과</p>
            <h2 className="font-display text-lg font-semibold mt-1">어떤 CUBE 블록이 잘 통했나요</h2>
            <div className="mt-4 space-y-3">
              {blockPerf.map((b) => (
                <div key={b.name}>
                  <div className="flex justify-between text-sm">
                    <span>{b.name}</span>
                    <span className="text-muted font-mono text-xs">
                      조회 {b.views} · 클릭 {b.clicks} · <span className="text-teal">{b.rate}</span>
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-card mt-1.5 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-teal to-signal rounded-full"
                      style={{ width: `${parseFloat(b.rate)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="facet rounded-cube bg-surface p-6">
            <p className="eyebrow text-[11px] text-teal">유입 경로</p>
            <h2 className="font-display text-lg font-semibold mt-1">방문자는 어디서 왔나요</h2>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {trafficSource.map((t) => (
                <div key={t.label} className="rounded-xl border border-line bg-card p-4 text-center">
                  <p className="font-display text-xl font-semibold text-teal">{t.pct}%</p>
                  <p className="text-xs text-muted mt-1">{t.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {tab === "faq" && (
        <section className="mx-auto max-w-5xl px-5 mt-6">
          <div className="facet rounded-cube bg-surface p-6">
            <p className="eyebrow text-[11px] text-teal">FAQ 관리</p>
            <h2 className="font-display text-lg font-semibold mt-1">고객이 자주 묻는 질문을 직접 등록하세요</h2>
            <div className="mt-4 space-y-3">
              {faqDraft.map((f, i) => (
                <div key={i} className="rounded-xl border border-line bg-card p-4">
                  <label className="text-[11px] text-muted">질문</label>
                  <input
                    defaultValue={f.q}
                    className="focus-ring w-full bg-transparent border-b border-line py-1.5 text-sm mt-1 outline-none"
                  />
                  <label className="text-[11px] text-muted mt-3 block">답변</label>
                  <textarea
                    defaultValue={f.a}
                    rows={2}
                    className="focus-ring w-full bg-transparent border-b border-line py-1.5 text-sm mt-1 outline-none resize-none"
                  />
                </div>
              ))}
            </div>
            <button className="focus-ring mt-4 text-sm px-4 py-2 rounded-full border border-dashed border-line text-muted hover:text-bone hover:border-muted transition">
              + 질문 추가하기
            </button>
            <div className="mt-5">
              <button className="focus-ring text-sm px-5 py-2.5 rounded-full bg-signal text-ink font-medium hover:brightness-110 transition">
                저장하기
              </button>
            </div>
          </div>
        </section>
      )}

      {tab === "event" && (
        <section className="mx-auto max-w-5xl px-5 mt-6">
          <div className="facet rounded-cube bg-surface p-6">
            <p className="eyebrow text-[11px] text-teal">이벤트존 관리</p>
            <h2 className="font-display text-lg font-semibold mt-1">이번 달 이벤트를 구성하세요</h2>
            <div className="mt-4 rounded-xl border border-line bg-card p-4 space-y-3">
              <div>
                <label className="text-[11px] text-muted">이벤트 제목</label>
                <input
                  defaultValue="8월, 도윤님과 상담하면"
                  className="focus-ring w-full bg-transparent border-b border-line py-1.5 text-sm mt-1 outline-none"
                />
              </div>
              <div>
                <label className="text-[11px] text-muted">이벤트 내용</label>
                <textarea
                  defaultValue="이번 달 상담 예약하고 계약하시면 블랙박스 무상 장착 + 반년 소모품 쿠폰을 드려요."
                  rows={3}
                  className="focus-ring w-full bg-transparent border-b border-line py-1.5 text-sm mt-1 outline-none resize-none"
                />
              </div>
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="text-[11px] text-muted">시작일</label>
                  <input type="date" className="focus-ring w-full bg-transparent border-b border-line py-1.5 text-sm mt-1 outline-none" />
                </div>
                <div className="flex-1">
                  <label className="text-[11px] text-muted">종료일</label>
                  <input type="date" className="focus-ring w-full bg-transparent border-b border-line py-1.5 text-sm mt-1 outline-none" />
                </div>
              </div>
            </div>
            <div className="mt-5">
              <button className="focus-ring text-sm px-5 py-2.5 rounded-full bg-signal text-ink font-medium hover:brightness-110 transition">
                이벤트존에 게시
              </button>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
