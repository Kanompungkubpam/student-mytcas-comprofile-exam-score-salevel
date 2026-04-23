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
  { label: "หน้าแรก", icon: "home" },
  { label: "เข้าสู่ระบบ", icon: "login" },
  { label: "ข้อมูลหลักสูตร", icon: "course" },
  { label: "คู่มือการใช้งาน", icon: "manual" },
];

function NavIcon({ icon }: { icon: string }) {
  if (icon === "home") {
    return <img src="/tcas69-logo.svg" alt="TCAS69" className="h-12 w-12 object-contain" />;
  }

  if (icon === "login") {
    return (
      <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
        <rect width="48" height="48" rx="9" fill="currentColor" />
        <circle cx="24" cy="16" r="7" className="fill-primary-foreground" />
        <rect x="13" y="27" width="22" height="10" rx="5" className="fill-primary-foreground" />
      </svg>
    );
  }

  if (icon === "course") {
    return (
      <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
        <path d="M5 18 24 8l19 10-19 10L5 18Z" fill="currentColor" />
        <path d="M13 24v8c0 4 5 8 11 8s11-4 11-8v-8l-11 6-11-6Z" fill="currentColor" />
        <path d="M40 21v13" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
      <path d="M13 5h22a4 4 0 0 1 4 4v34H13a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4Z" fill="currentColor" />
      <path d="M18 7v17l6-4 6 4V7" className="fill-primary-foreground" opacity="0.9" />
      <path d="M15 39h24" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function CertificateButton() {
  return (
    <a href="/scores_1379900325147_19d9b106f7c.pdf" target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center rounded-[4px] bg-exam-blue px-5 py-3 text-[18px] font-semibold text-primary-foreground shadow-sm transition hover:bg-exam-blue-deep sm:w-auto sm:text-sm">
      หนังสือรับรองผลการสอบแยกรายวิชา
    </a>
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
        <a key={item.label} href="#result" className="flex min-h-[88px] flex-col items-center justify-center gap-1.5 border-r border-exam-line px-1 text-center last:border-r-0 sm:min-h-[112px] sm:gap-2 sm:px-2">
          <span className="flex h-11 min-w-11 items-center justify-center rounded-[8px] text-exam-blue-deep sm:h-12 sm:min-w-12">
            <NavIcon icon={item.icon} />
          </span>
          <span className="text-[16px] font-medium leading-none text-exam-blue-deep sm:text-[24px] lg:text-[18px]">{item.label}</span>
        </a>
      ))}
    </nav>
  );
}

function Index() {
  return (
    <main className="min-h-screen bg-exam-page text-foreground">
      <TopNav />
      <section className="exam-pattern px-4 pb-7 pt-20 text-center sm:pt-24" id="result">
        <img src="/tcas69-logo.svg" alt="mytcas.com TCAS69" className="mx-auto h-auto w-[360px] max-w-[72vw]" />
        <h1 className="mt-8 text-[36px] font-bold leading-tight text-foreground sm:mt-9 sm:text-5xl">
          ประกาศผลสอบ A-Level
        </h1>
      </section>

      <section className="mx-auto max-w-[1120px] px-4 pb-20 sm:px-8">
        <div className="overflow-hidden rounded-[8px] bg-exam-surface shadow-md">
          <h2 id="details" className="bg-exam-blue px-4 py-5 text-center text-[34px] font-medium leading-tight text-primary-foreground sm:py-6 sm:text-4xl">
            รายละเอียดผลสอบ
          </h2>
          <div className="px-5 py-8 sm:px-12">
            <div className="mb-7 text-center text-[34px] font-semibold leading-snug text-foreground sm:text-3xl">
              <p>เลขประจำตัวประชาชน&nbsp;&nbsp;••••••••5147</p>
              <p>ผลสอบจำนวน 9 วิชา</p>
            </div>

            <div className="grid gap-7 lg:grid-cols-2 xl:grid-cols-3">
              {subjects.map((subject) => (
                <SubjectCard key={subject.code} subject={subject} />
              ))}
            </div>

            <div id="certificate" className="mt-8 flex justify-center">
              <CertificateButton />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
