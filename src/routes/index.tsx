import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ประกาศผลสอบ A-Level TCAS69" },
      {
        name: "description",
        content: "หน้ารายละเอียดผลสอบ A-Level TCAS69 พร้อมคะแนนรายวิชาทั้ง 9 วิชา",
      },
      { property: "og:title", content: "ประกาศผลสอบ A-Level TCAS69" },
      {
        property: "og:description",
        content: "ตรวจสอบรายละเอียดผลสอบ A-Level TCAS69 และคะแนนรายวิชา",
      },
    ],
  }),
  component: Index,
});

const subjects = [
  { no: 1, name: "Math1 คณิตศาสตร์ประยุกต์ 1", code: "61", score: "83.000" },
  { no: 2, name: "Math2 คณิตศาสตร์ประยุกต์ 2", code: "62", score: "ขาดสอบ" },
  { no: 3, name: "Sci วิทยาศาสตร์ประยุกต์", code: "63", score: "ขาดสอบ" },
  { no: 4, name: "Phy ฟิสิกส์", code: "64", score: "46.000" },
  { no: 5, name: "Chem เคมี", code: "65", score: "42.500" },
  { no: 6, name: "Bio ชีววิทยา", code: "66", score: "72.000" },
  { no: 7, name: "Soc สังคมศึกษา", code: "70", score: "46.000" },
  { no: 8, name: "Thai ภาษาไทย", code: "81", score: "60.000" },
  { no: 9, name: "Eng ภาษาอังกฤษ", code: "82", score: "85.000" },
];

function CertificateButton() {
  return (
    <button className="rounded-[4px] bg-exam-blue px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-exam-blue-deep">
      หนังสือรับรองผลการสอบแยกรายวิชา
    </button>
  );
}

function SubjectCard({ subject }: { subject: (typeof subjects)[number] }) {
  return (
    <article className="relative overflow-hidden rounded-[6px] border border-exam-line bg-exam-surface shadow-sm">
      <div className="absolute right-0 top-0 h-0 w-0 border-l-[42px] border-t-[42px] border-l-transparent border-t-exam-blue" />
      <div className="grid min-h-[172px] grid-cols-[68px_1fr] md:grid-cols-[86px_1fr]">
        <div className="flex items-start justify-center border-r border-exam-line bg-exam-surface-soft pt-6 text-2xl font-semibold text-exam-blue-deep">
          {subject.no}
        </div>
        <div className="px-5 py-5 md:px-7">
          <p className="text-[15px] leading-7 text-exam-text-soft">
            <span className="font-semibold text-foreground">ชื่อวิชา</span> {subject.name}
          </p>
          <p className="mt-1 text-[15px] leading-7 text-exam-text-soft">
            <span className="font-semibold text-foreground">รหัสวิชา</span> {subject.code}
          </p>
          <div className="mt-5 border-t border-exam-line pt-4">
            <p className="text-[14px] text-exam-text-soft">คะแนนที่ได้ / คะแนนเต็ม</p>
            <p className="mt-1 text-2xl font-semibold text-foreground">{subject.score}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

function SidebarNav() {
  return (
    <aside className="hidden w-[228px] shrink-0 lg:block">
      <div className="sticky top-8 rounded-[6px] border border-exam-line bg-exam-surface p-4 shadow-sm">
        <img src="/tcas-logo.png" alt="TCAS69" className="mx-auto mb-5 h-auto max-h-20 w-32 object-contain" />
        <nav className="space-y-2 text-sm font-medium text-exam-text-soft" aria-label="เมนูหลัก">
          <a className="block rounded-[4px] bg-exam-blue px-4 py-3 text-primary-foreground" href="#result">
            ผลสอบ A-Level
          </a>
          <a className="block rounded-[4px] px-4 py-3 hover:bg-exam-surface-soft" href="#details">
            รายละเอียดผลสอบ
          </a>
          <a className="block rounded-[4px] px-4 py-3 hover:bg-exam-surface-soft" href="#certificate">
            หนังสือรับรองผล
          </a>
        </nav>
      </div>
    </aside>
  );
}

function Index() {
  return (
    <main className="exam-pattern min-h-screen overflow-hidden text-foreground">
      <header className="border-b border-exam-line bg-exam-surface/95 px-4 py-3 shadow-sm lg:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <img src="/tcas-logo.png" alt="TCAS69" className="h-12 w-auto object-contain" />
          <nav className="flex gap-1 text-[13px] font-semibold text-exam-text-soft" aria-label="เมนูหลักมือถือ">
            <a className="rounded-[4px] bg-exam-blue px-3 py-2 text-primary-foreground" href="#result">
              ผลสอบ
            </a>
            <a className="rounded-[4px] px-3 py-2" href="#certificate">
              รับรองผล
            </a>
          </nav>
        </div>
      </header>

      <div className="relative mx-auto flex max-w-7xl gap-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="pointer-events-none absolute right-[-72px] top-0 hidden h-52 w-52 rounded-full border-[24px] border-exam-blue-muted/30 lg:block" />
        <SidebarNav />

        <section id="result" className="relative w-full pb-12">
          <div className="rounded-[6px] border border-exam-line bg-exam-surface/92 px-5 py-6 shadow-sm sm:px-8 lg:px-10">
            <div className="flex flex-col gap-5 border-b border-exam-line pb-6 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-sm font-semibold text-exam-blue-deep">TCAS69</p>
                <h1 className="mt-2 text-3xl font-semibold leading-tight text-foreground md:text-4xl">
                  ประกาศผลสอบ A-Level
                </h1>
                <h2 id="details" className="mt-4 text-xl font-semibold text-exam-blue-deep">
                  รายละเอียดผลสอบ
                </h2>
                <p className="mt-2 text-base text-exam-text-soft">ผลสอบจำนวน 9 วิชา</p>
              </div>
              <div className="shrink-0 md:pt-10">
                <CertificateButton />
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {subjects.map((subject) => (
                <SubjectCard key={subject.code} subject={subject} />
              ))}
            </div>

            <div id="certificate" className="mt-8 flex justify-center border-t border-exam-line pt-7">
              <CertificateButton />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
