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
  { label: "หน้าแรก", icon: "home", href: "#" },
  { label: "เข้าสู่ระบบ", icon: "login", href: "#" },
  { label: "ข้อมูลหลักสูตร", icon: "course", href: "#" },
  { label: "คู่มือการใช้งาน", icon: "manual", href: "#" },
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
  const isAbsent = subject.score === "ขาดสอบ";
  return (
    <article className="relative overflow-hidden rounded-lg border border-exam-blue/40 bg-white shadow-sm">
      <div className="absolute left-0 top-0 flex h-7 w-7 items-center justify-center rounded-br-lg bg-exam-blue text-sm font-semibold text-white">
        {subject.no}
      </div>
      <div className="pl-10 pr-4 pt-2 pb-3">
        <p className="text-base font-semibold text-exam-blue-deep">
          <span className="text-exam-text-soft">ชื่อวิชา </span>{subject.name}
        </p>
        <p className="text-sm text-exam-text-soft">
          รหัสวิชา {subject.code}
        </p>
      </div>
      <div className="grid grid-cols-[1fr_auto] border-t border-exam-blue/30">
        <div className="flex items-center px-4 py-3 text-sm font-medium text-exam-text-soft">
          คะแนนที่ได้ / คะแนนเต็ม
        </div>
        <div className={`flex min-w-[120px] items-center justify-center px-4 py-3 text-base font-semibold ${isAbsent ? "bg-gray-100 text-gray-500" : "bg-exam-surface-soft text-exam-blue-deep"}`}>
          {subject.score}
        </div>
      </div>
    </article>
  );
}

function SideNav() {
  return (
    <nav className="fixed left-0 top-0 z-30 flex h-full w-[60px] flex-col items-center gap-2 bg-white/90 py-4 shadow-md backdrop-blur-sm" aria-label="เมนูหลัก">
      {navItems.map((item) => (
        <a key={item.label} href={item.href} className="flex h-12 w-12 items-center justify-center rounded-lg text-exam-blue-deep transition hover:bg-exam-surface-soft" title={item.label}>
          <NavIcon icon={item.icon} />
        </a>
      ))}
    </nav>
  );
}

function Index() {
  return (
    <div className="min-h-screen">
      <SideNav />
      <main className="ml-[60px] min-h-screen text-foreground">
        <section className="px-4 pb-7 pt-12 text-center sm:pt-16" id="result">
          <img src="/tcas69-logo.svg" alt="mytcas.com TCAS69" className="mx-auto h-auto w-[280px] max-w-[60vw]" />
          <h1 className="mt-6 text-[32px] font-bold leading-tight text-exam-blue-deep sm:mt-8 sm:text-4xl">
            ประกาศผลสอบ A-Level
          </h1>
        </section>

        <section className="mx-auto max-w-[900px] px-4 pb-20 sm:px-8">
          <div className="overflow-hidden rounded-lg bg-white/95 shadow-lg backdrop-blur-sm">
            <h2 id="details" className="bg-exam-teal px-4 py-4 text-center text-[24px] font-medium leading-tight text-white sm:py-5 sm:text-2xl">
              รายละเอียดผลสอบ
            </h2>
            <div className="px-5 py-8 sm:px-12">
              <div className="mb-7 text-center text-[22px] font-semibold leading-snug text-exam-blue-deep sm:text-xl">
                <p>เลขประจำตัวประชาชน&nbsp;&nbsp;••••••••5147</p>
                <p className="mt-1">ผลสอบจำนวน 9 วิชา</p>
              </div>

              <div className="grid gap-5">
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
    </div>
  );
}
