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

/* ── Sidebar ───────────────────────────────────── */
function SideNav() {
  return (
    <nav
      aria-label="เมนูหลัก"
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        width: 52,
        height: "100%",
        backgroundColor: "#fff",
        boxShadow: "2px 0 8px rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "8px 0",
        gap: 6,
        zIndex: 30,
      }}
    >
      {/* TCAS logo – open-book icon matching the real site */}
      <a href="#" style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 4 }}>
        {/* Book icon from the real nav (icon-eV579) */}
        <svg width="32" height="32" viewBox="0 0 50 60" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="TCAS Logo">
          <path d="M25 0S16 11 0 10.6v11.1l50 0V10.6C34 11 25 0 25 0z" fill="#FFB600"/>
          <path d="M0 10.7v40.4C16 50.7 25 62 25 62V21.6S16 10.5 0 10.7z" fill="#00A0A9"/>
          <path d="M50 10.7v40.4C34 50.7 25 62 25 62V21.6S34 10.5 50 10.7z" fill="#006E96"/>
          <text x="25" y="45" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="bold" fontFamily="sans-serif">69</text>
        </svg>
      </a>

      {/* Person / login */}
      <a
        href="#"
        title="เข้าสู่ระบบ"
        style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          width: 40, height: 40, borderRadius: 10,
          backgroundColor: "#00A0A9", color: "#fff",
          transition: "opacity 0.15s",
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 48 48" fill="currentColor">
          <path d="M24 4A10 10 0 1024 24 10 10 0 1024 4zM36.021 28H11.979C9.785 28 8 29.785 8 31.979V33.5c0 3.312 1.885 6.176 5.307 8.063C16.154 43.135 19.952 44 24 44c7.706 0 16-3.286 16-10.5v-1.521C40 29.785 38.215 28 36.021 28z"/>
        </svg>
      </a>

      {/* Graduation cap / course */}
      <a
        href="#"
        title="ข้อมูลหลักสูตร"
        style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          width: 40, height: 40, borderRadius: 10,
          backgroundColor: "#00A0A9", color: "#fff",
          transition: "opacity 0.15s",
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 48 48" fill="currentColor">
          <path d="M24 6.01C22.97 6.01 21.93 6.24 20.97 6.68L2.87 15.14C2.34 15.38 2 15.92 2 16.5s.34 1.11.87 1.36L20.97 26.31C21.95 26.77 22.97 27 24 27s2.05-.23 3.03-.69L34 23.06V35.5a2.5 2.5 0 003 2.5 2.5 2.5 0 001.5-4.5V21.84a1.5 1.5 0 00-.24-1.07l-.07-.1a1.5 1.5 0 00-.77-.52l-9.64-4.47a1 1 0 01-.33-1.58 1 1 0 011.42-.09l10.44 4.84c.7.32 1.14 1.02 1.14 1.79L46 17.86C45.98 17.85 45.97 17.84 45.95 17.83a1.5 1.5 0 00-1.86-.69L24 6.01z"/>
          <path d="M15 31.18V35L24 40l9-4.82v-4L24 35l-9-3.82z"/>
        </svg>
      </a>

      {/* Bookmark / manual */}
      <a
        href="#"
        title="คู่มือการใช้งาน"
        style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          width: 40, height: 40, borderRadius: 10,
          backgroundColor: "#00A0A9", color: "#fff",
          transition: "opacity 0.15s",
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 48 48" fill="currentColor">
          <path d="M34 6H14c-2.21 0-4 1.79-4 4v32l14-6 14 6V10c0-2.21-1.79-4-4-4z"/>
        </svg>
      </a>
    </nav>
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
                color: isAbsent ? "#556eda" : "#191e23",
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

      <main style={{ marginLeft: 52, minHeight: "100vh" }}>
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
