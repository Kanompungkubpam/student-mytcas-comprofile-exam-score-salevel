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

/* ── Sidebar icons ─────────────────────────────── */
function IconPerson() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
      <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
    </svg>
  );
}

function IconGraduation() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
      <path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
    </svg>
  );
}

function IconBookmark() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
      <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z" />
    </svg>
  );
}

/* ── Left sidebar ──────────────────────────────── */
function SideNav() {
  const navItems = [
    { label: "โปรไฟล์", Icon: IconPerson },
    { label: "ข้อมูลหลักสูตร", Icon: IconGraduation },
    { label: "คู่มือการใช้งาน", Icon: IconBookmark },
  ];

  return (
    <nav
      className="fixed left-0 top-0 z-30 flex h-full w-[52px] flex-col items-center gap-2 bg-white py-2 shadow-md"
      aria-label="เมนูหลัก"
    >
      {/* TCAS69 Logo */}
      <a href="#" className="mb-1 flex items-center justify-center p-1">
        <img
          src="/tcas69-logo.svg"
          alt="TCAS69"
          className="h-10 w-10 object-contain"
        />
      </a>

      {/* Icon buttons */}
      {navItems.map(({ label, Icon }) => (
        <a
          key={label}
          href="#"
          title={label}
          className="flex h-10 w-10 items-center justify-center rounded-xl text-white transition hover:opacity-80"
          style={{ backgroundColor: "oklch(0.447 0.157 249.1)" }}
        >
          <Icon />
        </a>
      ))}
    </nav>
  );
}

/* ── Subject card ──────────────────────────────── */
function SubjectCard({ subject }: { subject: (typeof subjects)[number] }) {
  const isAbsent = subject.score === "ขาดสอบ";

  return (
    <article className="relative overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      {/* Top-left right-triangle badge in blue */}
      <div
        className="absolute left-0 top-0"
        style={{
          width: 0,
          height: 0,
          borderStyle: "solid",
          borderWidth: "34px 34px 0 0",
          borderColor: "oklch(0.602 0.168 244.5) transparent transparent transparent",
        }}
      />
      <span className="absolute left-[3px] top-[2px] z-10 text-[11px] font-bold leading-none text-white">
        {subject.no}
      </span>

      {/* Subject name and code */}
      <div className="pb-0 pl-10 pr-4 pt-2">
        <p className="text-[14px] font-semibold leading-snug" style={{ color: "oklch(0.447 0.157 249.1)" }}>
          <span className="font-normal" style={{ color: "oklch(0.447 0.157 249.1)" }}>
            ชื่อวิชา{" "}
          </span>
          {subject.name}
        </p>
        <p className="mt-0.5 text-[13px]" style={{ color: "oklch(0.447 0.157 249.1)" }}>
          รหัสวิชา {subject.code}
        </p>
      </div>

      {/* Score row */}
      <div className="mt-2 grid grid-cols-[1fr_auto] border-t border-slate-200">
        <div className="flex items-center px-4 py-2.5 text-[13px]" style={{ color: "oklch(0.468 0.051 242.1)" }}>
          คะแนนที่ได้ / คะแนนเต็ม
        </div>
        <div
          className="flex min-w-[110px] items-center justify-center border-l border-slate-200 px-4 py-2.5 text-[13px] font-semibold"
          style={{
            backgroundColor: isAbsent ? "oklch(0.976 0.015 223.8)" : "oklch(0.976 0.015 223.8)",
            color: "oklch(0.447 0.157 249.1)",
          }}
        >
          {subject.score}
        </div>
      </div>
    </article>
  );
}

/* ── Page ──────────────────────────────────────── */
function Index() {
  return (
    <div className="min-h-screen">
      <SideNav />

      <main className="ml-[52px] min-h-screen">
        {/* Header section */}
        <section className="px-4 pb-5 pt-8 text-center">
          <img
            src="/tcas69-logo.svg"
            alt="mytcas.com TCAS69"
            className="mx-auto h-auto w-[180px] max-w-[50vw]"
          />
          <h1
            className="mt-4 text-[26px] font-bold"
            style={{ color: "oklch(0.2 0.02 264)" }}
          >
            ประกาศผลสอบ A-Level
          </h1>
        </section>

        {/* Main content card */}
        <section className="mx-auto max-w-[780px] px-4 pb-16 sm:px-6">
          <div className="overflow-hidden rounded-lg bg-white shadow-md">
            {/* Blue header bar */}
            <h2
              className="px-4 py-3 text-center text-[16px] font-semibold text-white"
              style={{ backgroundColor: "oklch(0.602 0.168 244.5)" }}
            >
              รายละเอียดผลสอบ
            </h2>

            {/* ID + count – black */}
            <div className="px-6 py-5 text-center">
              <p className="text-[15px] font-medium text-black">
                เลขประจำตัวประชาชน&nbsp;&nbsp;••••••••5147
              </p>
              <p className="mt-1 text-[15px] font-medium text-black">
                ผลสอบจำนวน 9 วิชา
              </p>
            </div>

            {/* Subject list */}
            <div className="grid gap-3 px-5 pb-6">
              {subjects.map((subject) => (
                <SubjectCard key={subject.code} subject={subject} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
