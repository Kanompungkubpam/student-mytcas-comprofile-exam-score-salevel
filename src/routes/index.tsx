import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ประกาศผลสอบ A-Level TCAS69 - mytcas.com" },
      {
        name: "description",
        content: "หน้ารายละเอียดผลสอบ A-Level TCAS69 พร้อมคะแนนรายวิชาทั้ง 9 วิชา",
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

/* ────────────────────────────────────────────────
   Sidebar icons  (person / graduation cap / bookmark)
   matching the reference screenshot
──────────────────────────────────────────────── */
function IconPerson() {
  return (
    <svg viewBox="0 0 40 40" className="h-7 w-7" fill="currentColor" aria-hidden="true">
      <circle cx="20" cy="13" r="7" />
      <path d="M6 34c0-7.732 6.268-14 14-14s14 6.268 14 14H6Z" />
    </svg>
  );
}

function IconGraduation() {
  return (
    <svg viewBox="0 0 40 40" className="h-7 w-7" fill="currentColor" aria-hidden="true">
      <path d="M20 6 4 14l16 8 16-8-16-8Z" />
      <path d="M10 19v8c0 3.866 4.477 7 10 7s10-3.134 10-7v-8l-10 5-10-5Z" />
      <rect x="33" y="14" width="3" height="10" rx="1.5" />
    </svg>
  );
}

function IconBookmark() {
  return (
    <svg viewBox="0 0 40 40" className="h-7 w-7" fill="currentColor" aria-hidden="true">
      <path d="M10 5h20a3 3 0 0 1 3 3v28l-13-7-13 7V8a3 3 0 0 1 3-3Z" />
    </svg>
  );
}

/* ────────────────────────────────────────────────
   Left sidebar – logo on top, then 3 icon buttons
──────────────────────────────────────────────── */
function SideNav() {
  return (
    <nav
      className="fixed left-0 top-0 z-30 flex h-full w-[56px] flex-col items-center gap-1 bg-white py-2 shadow-md"
      aria-label="เมนูหลัก"
    >
      {/* TCAS Logo */}
      <a href="#" className="mb-2 flex items-center justify-center">
        <img
          src="/tcas69-logo.svg"
          alt="TCAS69"
          className="h-12 w-12 object-contain"
        />
      </a>

      {/* Icon buttons */}
      {[
        { label: "โปรไฟล์", Icon: IconPerson },
        { label: "ข้อมูลหลักสูตร", Icon: IconGraduation },
        { label: "คู่มือการใช้งาน", Icon: IconBookmark },
      ].map(({ label, Icon }) => (
        <a
          key={label}
          href="#"
          title={label}
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-exam-blue-deep text-white transition hover:opacity-80"
        >
          <Icon />
        </a>
      ))}
    </nav>
  );
}

/* ────────────────────────────────────────────────
   Subject card – triangle corner badge like the reference
──────────────────────────────────────────────── */
function SubjectCard({ subject }: { subject: (typeof subjects)[number] }) {
  const isAbsent = subject.score === "ขาดสอบ";
  return (
    <article className="relative overflow-hidden rounded-lg border border-exam-blue/40 bg-white shadow-sm">
      {/* Triangle corner badge – top-left triangle in exam-blue */}
      <div
        className="absolute left-0 top-0"
        style={{
          width: 0,
          height: 0,
          borderStyle: "solid",
          borderWidth: "36px 36px 0 0",
          borderColor: "var(--color-exam-blue) transparent transparent transparent",
        }}
      />
      {/* Number on top of the triangle */}
      <span className="absolute left-1 top-0.5 z-10 text-xs font-bold leading-none text-white">
        {subject.no}
      </span>

      {/* Subject info */}
      <div className="pl-10 pr-4 pt-2 pb-0">
        <p className="text-[15px] font-semibold leading-snug text-exam-blue-deep">
          <span className="font-normal text-exam-text-soft">ชื่อวิชา </span>
          {subject.name}
        </p>
        <p className="mt-0.5 text-[13px] text-exam-text-soft">
          รหัสวิชา {subject.code}
        </p>
      </div>

      {/* Score row */}
      <div className="mt-3 grid grid-cols-[1fr_auto] border-t border-exam-blue/30">
        <div className="flex items-center px-4 py-2.5 text-[13px] text-exam-text-soft">
          คะแนนที่ได้ / คะแนนเต็ม
        </div>
        <div
          className={`flex min-w-[110px] items-center justify-center border-l border-exam-blue/30 px-4 py-2.5 text-[14px] font-semibold ${
            isAbsent
              ? "bg-exam-surface-soft text-exam-blue-deep"
              : "bg-exam-surface-soft text-exam-blue-deep"
          }`}
        >
          {subject.score}
        </div>
      </div>
    </article>
  );
}

/* ────────────────────────────────────────────────
   Certificate download button
──────────────────────────────────────────────── */
function CertificateButton() {
  return (
    <a
      href="/scores_1379900325147_19d9b106f7c.pdf"
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center justify-center rounded px-6 py-3 text-[15px] font-semibold text-white shadow-sm transition hover:opacity-90"
      style={{ backgroundColor: "var(--color-exam-blue)" }}
    >
      หนังสือรับรองผลการสอบแยกรายวิชา
    </a>
  );
}

/* ────────────────────────────────────────────────
   Page
──────────────────────────────────────────────── */
function Index() {
  return (
    <div className="min-h-screen">
      <SideNav />

      <main className="ml-[56px] min-h-screen">
        {/* Header */}
        <section className="px-4 pb-6 pt-10 text-center">
          <img
            src="/tcas69-logo.svg"
            alt="mytcas.com TCAS69"
            className="mx-auto h-auto w-[200px] max-w-[55vw]"
          />
          <h1 className="mt-4 text-[28px] font-bold text-exam-blue-deep sm:text-3xl">
            ประกาศผลสอบ A-Level
          </h1>
        </section>

        {/* Main card */}
        <section className="mx-auto max-w-[820px] px-4 pb-20 sm:px-6">
          <div className="overflow-hidden rounded-lg bg-white shadow-md">
            {/* Blue header bar */}
            <h2
              className="px-4 py-3.5 text-center text-[18px] font-semibold text-white"
              style={{ backgroundColor: "var(--color-exam-blue)" }}
            >
              รายละเอียดผลสอบ
            </h2>

            {/* ID + count – black text */}
            <div className="px-6 py-6 text-center">
              <p className="text-[16px] font-medium text-black">
                เลขประจำตัวประชาชน&nbsp;&nbsp;••••••••5147
              </p>
              <p className="mt-1 text-[16px] font-medium text-black">
                ผลสอบจำนวน 9 วิชา
              </p>
            </div>

            {/* Subject list */}
            <div className="grid gap-4 px-6 pb-6">
              {subjects.map((subject) => (
                <SubjectCard key={subject.code} subject={subject} />
              ))}
            </div>

            {/* Certificate button */}
            <div className="flex justify-center pb-8">
              <CertificateButton />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
