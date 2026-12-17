"use client";

import { useState } from "react";
import { CONCEPTS, masteryPercent, pickWeakestConcept } from "../../lib/curriculum";

const DEMO_STUDENTS = [
  { name: "Diya Patel", mastery: 72, weakest: "Linear equations", status: "on" },
  { name: "Ananya Rao", mastery: 79, weakest: "Linear equations", status: "on" },
  { name: "Sara Khan", mastery: 66, weakest: "Percentages", status: "on" },
  { name: "Aarav Sharma", mastery: 58, weakest: "Fractions", status: "watch" },
  { name: "Kabir Mehta", mastery: 47, weakest: "Fractions", status: "watch" },
  { name: "Vikram Singh", mastery: 41, weakest: "Geometry — angles", status: "help" },
  { name: "Rohan Kumar", mastery: 34, weakest: "Fractions", status: "help" },
];

const BASE_CONCEPT_AVG = { fractions: 52, linear: 64, percentages: 70, geometry: 58 };

function statusFor(avg) {
  if (avg >= 65) return { key: "on", label: "On track" };
  if (avg >= 45) return { key: "watch", label: "Watch" };
  return { key: "help", label: "Needs help" };
}

export default function TeacherView({ snapshot }) {
  const [assigned, setAssigned] = useState({});
  const liveWeakest = snapshot.currentConcept || pickWeakestConcept(snapshot.mastery);
  const liveConceptName =
    CONCEPTS.find((c) => c.id === liveWeakest)?.name || "Fractions";
  const liveStatus = statusFor(snapshot.liveAvg);
  const liveHasData = snapshot.liveAvg > 0;

  const students = [
    ...(liveHasData
      ? [
          {
            name: `${snapshot.name} (this device)`,
            mastery: snapshot.liveAvg,
            weakest: liveConceptName,
            status: liveStatus.key,
            live: true,
          },
        ]
      : []),
    ...DEMO_STUDENTS,
  ];

  const classAvg = liveHasData
    ? Math.round((61 * 7 + snapshot.liveAvg) / 8)
    : 61;

  const conceptBars = CONCEPTS.map((c) => {
    const base = BASE_CONCEPT_AVG[c.id] || 50;
    const livePct = masteryPercent(snapshot.mastery[c.id]);
    const pct =
      liveHasData && snapshot.mastery[c.id]?.attempts > 0
        ? Math.round(base * 0.7 + livePct * 0.3)
        : base;
    return { ...c, pct };
  });

  const needHelp = students.filter((s) => s.status === "help" || s.status === "watch").slice(0, 4);
  const weakestConcept = [...conceptBars].sort((a, b) => a.pct - b.pct)[0];

  function exportCsv() {
    const header = ["Student", "Mastery %", "Weakest concept", "Status"];
    const rows = students.map((s) => [
      s.name,
      s.mastery,
      s.weakest,
      s.status === "on" ? "On track" : s.status === "watch" ? "Watch" : "Needs help",
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "adapted-class8b-mastery.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div className="view-head">
        <div>
          <h1 className="view-title">Teacher dashboard</h1>
          <p className="view-sub">Class 8B • Maths • CBSE • live class gap map</p>
        </div>
        <div className="view-actions">
          <button className="export-btn" onClick={exportCsv}>
            Export CSV
          </button>
          <span className="tag live">Updated in real time</span>
        </div>
      </div>

      <div className="stat-grid">
        <div className="stat-box">
          <div className="stat-num">42</div>
          <div className="stat-label">Students in class</div>
        </div>
        <div className="stat-box">
          <div className="stat-num">{classAvg}%</div>
          <div className="stat-label">Average mastery</div>
        </div>
        <div className="stat-box">
          <div className="stat-num">{needHelp.length}</div>
          <div className="stat-label">Need support this week</div>
        </div>
        <div className="stat-box">
          <div className="stat-num">{128 + snapshot.stats.lessons}</div>
          <div className="stat-label">Lessons completed</div>
        </div>
      </div>

      <div className="insight-banner">
        <strong>Class insight:</strong> {weakestConcept.name} is the weakest concept this week (
        {weakestConcept.pct}% class mastery). Assign the targeted 5-minute practice to{" "}
        {needHelp.length} students below.
      </div>

      <div className="teacher-grid">
        <div className="side-stack">
          <div className="card">
            <h2 className="card-title">
              <span className="dot" /> Class mastery by concept
            </h2>
            <div className="concept-bars">
              {conceptBars.map((c) => (
                <div className="bar-row" key={c.id}>
                  <div className="bar-top">
                    <span>{c.name}</span>
                    <span>{c.pct}%</span>
                  </div>
                  <div className="bar-track">
                    <div className={`bar-fill ${c.pct < 50 ? "low" : ""}`} style={{ width: `${c.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className="card-title">
              <span className="dot" /> Students needing support
            </h2>
            <div className="need-list">
              {needHelp.map((s) => (
                <div className="need-item" key={s.name}>
                  <div>
                    <div className="need-name">{s.name}</div>
                    <div className="need-why">
                      {s.weakest} • {s.mastery}% mastery
                    </div>
                  </div>
                  <button
                    className="mini-action"
                    onClick={() => setAssigned((prev) => ({ ...prev, [s.name]: true }))}
                  >
                    {assigned[s.name] ? "Assigned ✓" : "Assign practice"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="card-title">
            <span className="dot" /> Student mastery — live snapshot
          </h2>
          <div className="table-wrap">
            <table className="student-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Mastery</th>
                  <th>Weakest concept</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.name}>
                    <td>
                      <div className="student-name">
                        {s.name}
                        {s.live ? " • live" : ""}
                      </div>
                      <div className="student-meta">Class 8B • Maths</div>
                    </td>
                    <td>
                      <div className="bar-track" style={{ width: 86 }}>
                        <div
                          className={`bar-fill ${s.mastery < 50 ? "low" : ""}`}
                          style={{ width: `${s.mastery}%` }}
                        />
                      </div>
                      <div className="student-meta" style={{ marginTop: 3 }}>
                        {s.mastery}%
                      </div>
                    </td>
                    <td>{s.weakest}</td>
                    <td>
                      <span className={`status-badge ${s.status}`}>
                        {s.status === "on" ? "On track" : s.status === "watch" ? "Watch" : "Needs help"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="view-sub" style={{ marginTop: 12 }}>
            Live data comes from the student chat on this device; other rows are demo class data.
          </p>
        </div>
      </div>
    </div>
  );
}
