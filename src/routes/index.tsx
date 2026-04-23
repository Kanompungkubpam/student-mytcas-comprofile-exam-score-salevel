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

const NAV_ITEMS = [
  {
    label: "หน้าแรก",
    title: "TCAS69",
    href: "https://student.mytcas.com/",
    icon: (
      <img
        src="https://student.mytcas.com/assets/img/icon.svg"
        alt="TCAS69"
        width={32}
        height={32}
      />
    ),
    hasBg: false,
    isLogo: true,
  },
  {
    label: "เข้าสู่ระบบ",
    title: "เข้าสู่ระบบ",
    href: "https://student.mytcas.com/login",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a5 5 0 1 0 0 10A5 5 0 0 0 12 2zm0 12c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z"/>
      </svg>
    ),
    hasBg: true,
    isLogo: false,
  },
  {
    label: "ข้อมูลหลักสูตร",
    title: "ข้อมูลหลักสูตร",
    href: "https://student.mytcas.com/courses",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zm7-11L1 7l11 6 9-4.91V17h2V7L12 2z"/>
      </svg>
    ),
    hasBg: false,
    isLogo: false,
  },
  {
    label: "คู่มือการใช้งาน",
    title: "คู่มือการใช้งาน",
    href: "https://student.mytcas.com/manual",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/>
      </svg>
    ),
    hasBg: false,
    isLogo: false,
  },
];

/* ── Sidebar ───────────────────────────────────── */
function SideNav() {
  return (
    <>
      {/* ── Desktop: left vertical sidebar (md+) ── */}
      <nav
        aria-label="เมนูหลัก"
        className="hidden md:flex"
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          width: 52,
          height: "100%",
          backgroundColor: "#fff",
          boxShadow: "2px 0 8px rgba(0,0,0,0.08)",
          flexDirection: "column",
          alignItems: "center",
          padding: "8px 0",
          gap: 8,
          zIndex: 30,
        }}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            title={item.title}
            target={item.isLogo ? undefined : "_blank"}
            rel={item.isLogo ? undefined : "noopener noreferrer"}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: item.isLogo ? "auto" : 40,
              height: item.isLogo ? "auto" : 40,
              borderRadius: item.hasBg ? 10 : undefined,
              backgroundColor: item.hasBg ? "#00A0A9" : undefined,
              color: item.hasBg ? "#fff" : "#191e23",
              marginBottom: item.isLogo ? 4 : 0,
              flexShrink: 0,
            }}
          >
            {item.icon}
          </a>
        ))}
      </nav>

      {/* ── Mobile: bottom tab bar (< md) ── */}
      <nav
        aria-label="เมนูหลัก"
        className="flex md:hidden"
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          height: 64,
          backgroundColor: "#fff",
          boxShadow: "0 -2px 8px rgba(0,0,0,0.10)",
          flexDirection: "row",
          alignItems: "stretch",
          zIndex: 30,
        }}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            title={item.title}
            target={item.isLogo ? undefined : "_blank"}
            rel={item.isLogo ? undefined : "noopener noreferrer"}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 3,
              color: "#00A0A9",
              textDecoration: "none",
              fontSize: 10,
              fontWeight: 500,
            }}
          >
            <span style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 36,
              height: 36,
              borderRadius: 10,
              backgroundColor: item.hasBg ? "#00A0A9" : "transparent",
              color: item.hasBg ? "#fff" : "#00A0A9",
            }}>
              {item.icon}
            </span>
            <span style={{ color: "#191e23", fontSize: 10, lineHeight: 1 }}>{item.label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}

/* ── Subject card ──────────────────────────────── */
function SubjectCard({ subject }: { subject: (typeof subjects)[number] }) {
  const isAbsent = subject.score === "ขาดสอบ";

  return (
    <div className="xm-box" style={{
      position: "relative",
      border: "1px solid #d5d5d7",
      borderRadius: 8,
      backgroundColor: "#fff",
      overflow: "hidden",
      marginBottom: 0,
    }}>
      {/* Triangle number badge — top-left CSS triangle */}
      <div
        className="num"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 0,
          height: 0,
          borderStyle: "solid",
          borderWidth: "32px 32px 0 0",
          borderColor: "#5b87d6 transparent transparent transparent",
        }}
      />
      <b style={{
        position: "absolute",
        left: 4,
        top: 3,
        fontSize: 11,
        fontWeight: 700,
        color: "#fff",
        lineHeight: 1,
        zIndex: 1,
      }}>
        {subject.no}
      </b>

      {/* Content list matching real site structure */}
      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        <li style={{ padding: "10px 12px 4px 40px" }}>
          <span style={{ color: "#191e23", fontSize: 14 }}>ชื่อวิชา </span>
          <b style={{ color: "#191e23", fontSize: 14 }}>{subject.name}</b>
        </li>
        <li style={{ padding: "0 12px 10px 40px" }}>
          <span style={{ color: "#191e23", fontSize: 14 }}>รหัสวิชา </span>
          <b style={{ color: "#191e23", fontSize: 14 }}>{subject.code}</b>
        </li>
        <li className="score" style={{
          borderTop: "1px solid #d5d5d7",
          display: "grid",
          gridTemplateColumns: "1fr auto",
        }}>
          <dl style={{ margin: 0, padding: 0, display: "contents" }}>
            <dt style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 12px",
              fontSize: 13,
              color: "#191e23",
              margin: 0,
            }}>
              คะแนนที่ได้ / คะแนนเต็ม
            </dt>
            <dd style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minWidth: 100,
              padding: "8px 12px",
              borderLeft: "1px solid #d5d5d7",
              backgroundColor: isAbsent ? "#eef2f9" : "#eef2f9",
              margin: 0,
            }}>
              <strong style={{
                fontSize: 13,
                fontWeight: 600,
                color: "#556eda",
              }}>
                {subject.score}
              </strong>
            </dd>
          </dl>
        </li>
      </ul>
    </div>
  );
}

/* ── Page ──────────────────────────────────────── */
function Index() {
  return (
    <div style={{ minHeight: "100vh" }}>
      <SideNav />

      <main className="md:ml-[52px] pb-[72px] md:pb-0" style={{ minHeight: "100vh" }}>
        {/* Header */}
        <section style={{ textAlign: "center", padding: "32px 16px 16px" }}>
          <img
            src="/tcas69-logo.svg"
            alt="mytcas.com TCAS69"
            style={{ margin: "0 auto", width: 200, height: "auto", display: "block" }}
          />
          <h1 style={{
            marginTop: 16,
            fontSize: 26,
            fontWeight: 700,
            color: "#191e23",
          }}>
            ประกาศผลสอบ A-Level
          </h1>
        </section>

        {/* Card */}
        <section style={{ maxWidth: 780, margin: "0 auto", padding: "0 16px 64px" }}>
          <div style={{
            borderRadius: 8,
            backgroundColor: "#fff",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            overflow: "hidden",
          }}>
            {/* Blue header */}
            <h2 style={{
              backgroundColor: "#5b87d6",
              color: "#fff",
              textAlign: "center",
              margin: 0,
              padding: "12px 16px",
              fontSize: 16,
              fontWeight: 600,
            }}>
              รายละเอียดผลสอบ
            </h2>

            {/* ID + count */}
            <div style={{ textAlign: "center", padding: "20px 16px 16px" }}>
              <p style={{ margin: 0, fontSize: 15, fontWeight: 500, color: "#191e23" }}>
                เลขประจำตัวประชาชน&nbsp;&nbsp;••••••••5147
              </p>
              <p style={{ margin: "6px 0 0", fontSize: 15, fontWeight: 500, color: "#191e23" }}>
                ผลสอบจำนวน 9 วิชา
              </p>
            </div>

            {/* Subject list */}
            <div style={{ padding: "0 16px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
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
