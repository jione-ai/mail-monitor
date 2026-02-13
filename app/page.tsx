type MailItem = {
  time: string;
  sender: string;
  subject: string;
  category: string;
  deadline: string;
  reply: string;
};

type BlogItem = {
  date: string;
  keyword: string;
  title: string;
  href: string;
};

const mailItems: MailItem[] = [
  {
    time: "08:12",
    sender: "notice@navercorp.com",
    subject: "[브랜드데이] 2월 운영 가이드",
    category: "운영요청",
    deadline: "2026-02-14",
    reply: "미회신",
  },
  {
    time: "09:03",
    sender: "event@navercorp.com",
    subject: "[슈퍼세일위크] 사전 점검 체크리스트",
    category: "공지/정책",
    deadline: "2026-02-15",
    reply: "본인회신",
  },
  {
    time: "11:27",
    sender: "marketing@navercorp.com",
    subject: "2월 일반 프로모션 운영안",
    category: "프로모션",
    deadline: "-",
    reply: "타인회신",
  },
];

const blogItems: BlogItem[] = [
  {
    date: "2026-02-13",
    keyword: "브랜드데이",
    title: "브랜드데이 캠페인 운영 공지",
    href: "https://blog.naver.com/naver_seller",
  },
  {
    date: "2026-02-12",
    keyword: "슈퍼세일위크",
    title: "슈퍼세일위크 노출 개선 체크포인트",
    href: "https://blog.naver.com/naver_seller",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-sky-50">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 md:px-8">
        <section className="rounded-2xl border bg-white/80 p-6 shadow-sm backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            메일 모니터링 PoC
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">
            네이버 메일 + 블로그 키워드 대시보드
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            키워드: 브랜드데이, 슈퍼세일위크 | 계정:
            {" "}jiwon_yu@fursys.com
          </p>
        </section>

        <section className="grid gap-4 md:grid-cols-4">
          <article className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">오늘 수집</p>
            <p className="mt-1 text-2xl font-bold">24</p>
          </article>
          <article className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">미회신</p>
            <p className="mt-1 text-2xl font-bold text-rose-600">7</p>
          </article>
          <article className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">D-1 건수</p>
            <p className="mt-1 text-2xl font-bold text-amber-600">3</p>
          </article>
          <article className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">키워드 게시물</p>
            <p className="mt-1 text-2xl font-bold text-sky-700">2</p>
          </article>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <article className="rounded-2xl border bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-lg font-semibold">메일 모니터링</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm">
                <thead>
                  <tr className="border-b text-left text-xs text-slate-500">
                    <th className="py-2 pr-3">수신시각</th>
                    <th className="py-2 pr-3">발신자</th>
                    <th className="py-2 pr-3">제목</th>
                    <th className="py-2 pr-3">분류</th>
                    <th className="py-2 pr-3">마감</th>
                    <th className="py-2">회신</th>
                  </tr>
                </thead>
                <tbody>
                  {mailItems.map((item) => (
                    <tr
                      key={`${item.time}-${item.subject}`}
                      className="border-b last:border-0"
                    >
                      <td className="py-3 pr-3 text-slate-600">{item.time}</td>
                      <td className="py-3 pr-3 text-slate-700">{item.sender}</td>
                      <td className="py-3 pr-3 font-medium">{item.subject}</td>
                      <td className="py-3 pr-3">{item.category}</td>
                      <td className="py-3 pr-3">{item.deadline}</td>
                      <td className="py-3">{item.reply}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <article className="rounded-2xl border bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-lg font-semibold">블로그 키워드 게시물</h2>
            <ul className="space-y-3">
              {blogItems.map((item) => (
                <li
                  key={`${item.date}-${item.title}`}
                  className="rounded-lg border bg-slate-50 p-3"
                >
                  <p className="text-xs text-slate-500">{item.date}</p>
                  <p className="mt-1 inline-block rounded-full bg-sky-100 px-2 py-0.5 text-xs font-semibold text-sky-700">
                    {item.keyword}
                  </p>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 block text-sm font-medium hover:underline"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </article>
        </section>
      </main>
    </div>
  );
}
