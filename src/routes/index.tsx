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

const navItems = [
  { label: "หน้าแรก", icon: "69" },
  { label: "เข้าสู่ระบบ", icon: "●" },
  { label: "ข้อมูลหลักสูตร", icon: "▰" },
  { label: "คู่มือการใช้งาน", icon: "▮" },
];

function CertificateButton() {
  return (
    <button className="w-full rounded-[4px] bg-exam-blue px-5 py-3 text-[18px] font-semibold text-primary-foreground shadow-sm transition hover:bg-exam-blue-deep sm:w-auto sm:text-sm">
      หนังสือรับรองผลการสอบแยกรายวิชา
    </button>
  );
}

function SubjectCard({ subject }: { subject: (typeof subjects)[number] }) {
  return (
    <article className="relative overflow-hidden rounded-[8px] border-2 border-exam-blue bg-exam-surface shadow-sm">
      <div className="absolute left-0 top-0 h-0 w-0 border-r-[44px] border-t-[44px] border-r-transparent border-t-exam-blue" />
      <span className="absolute left-3 top-1.5 z-10 text-[20px] font-semibold leading-none text-primary-foreground">
        {subject.no}
      </span>
      <div className="pt-7">
        <div className="px-16 pb-5 sm:px-20">
          <p className="text-[23px] font-semibold leading-10 text-foreground sm:text-[20px]">
            <span>ชื่อวิชา </span>{subject.name}
          </p>
          <p className="mt-1 text-[23px] font-semibold leading-10 text-foreground sm:text-[20px]">
            รหัสวิชา {subject.code}
          </p>
        </div>
        <div className="grid grid-cols-[1fr_40%] border-t-2 border-exam-blue text-center">
          <div className="px-2 py-6 text-[23px] font-semibold leading-tight text-foreground sm:text-[20px]">
            คะแนนที่ได้ / คะแนนเต็ม
          </div>
          <div className="bg-exam-surface-soft px-2 py-6 text-[22px] font-semibold leading-tight text-exam-blue-deep sm:text-[20px]">
            {subject.score}
          </div>
        </div>
      </div>
    </article>
  );
}

function TopNav() {
  return (
    <nav className="sticky top-0 z-30 grid grid-cols-4 border-b border-exam-line bg-exam-surface shadow-sm" aria-label="เมนูหลัก">
      {navItems.map((item) => (
        <a key={item.label} href="#result" className="flex min-h-[112px] flex-col items-center justify-center gap-2 border-r border-exam-line px-2 text-center last:border-r-0">
          <span className="flex h-12 min-w-12 items-center justify-center rounded-[8px] text-[28px] font-bold text-exam-blue-deep">
            {item.icon}
          </span>
          <span className="text-[24px] font-medium leading-none text-exam-blue-deep lg:text-[18px]">{item.label}</span>
        </a>
      ))}
    </nav>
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
