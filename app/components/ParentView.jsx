"use client";

import { useState } from "react";
import { CONCEPTS, masteryPercent, pickWeakestConcept } from "../../lib/curriculum";

export default function ParentView({ snapshot }) {
  const [copied, setCopied] = useState(false);
  const weakestId = snapshot.currentConcept || pickWeakestConcept(snapshot.mastery);
  const weakestName = CONCEPTS.find((c) => c.id === weakestId)?.name || "Fractions";
  const avg = snapshot.liveAvg;

  const reportText = `AdaptEd Weekly Report — ${snapshot.name} (Class 8, CBSE)

Lessons completed: ${snapshot.stats.lessons}
Learning time: ${snapshot.stats.minutes} minutes
Current streak: ${snapshot.stats.streak} days
Average mastery: ${avg}%

Next focus: ${weakestName}
Teacher note: ${snapshot.name} is building momentum. Please encourage one 5-minute lesson each day this week — especially ${weakestName}.`;

  async function copyReport() {
    try {
      await navigator.clipboard.writeText(reportText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div>
      <div className="view-head">
        <div>
          <h1 className="view-title">Parent report</h1>
          <p className="view-sub">Weekly WhatsApp summary sent to parents</p>
        </div>
        <span className="tag">Week 3 • Dec 2026</span>
      </div>

      <div className="report-grid">
        <div className="wa-card">
          <div className="wa-bubble">{reportText}</div>
          <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
            <button className="chip primary" onClick={copyReport}>
              {copied ? "Copied ✓" : "Copy report"}
            </button>
            <button
              className="chip"
              onClick={() =>
                window.open(
                  `https://wa.me/?text=${encodeURIComponent(reportText)}`,
                  "_blank",
                  "noopener,noreferrer"
                )
              }
            >
              Share on WhatsApp
            </button>
          </div>
        </div>

        <div className="side-stack">
          <div className="card">
            <h2 className="card-title">
              <span className="dot" /> Learning snapshot
            </h2>
            <div className="report-row">
              <span>Child</span>
              <span>{snapshot.name} • Class 8</span>
            </div>
            <div className="report-row">
              <span>Lessons completed</span>
              <span>{snapshot.stats.lessons}</span>
            </div>
            <div className="report-row">
              <span>Learning time</span>
              <span>{snapshot.stats.minutes} minutes</span>
            </div>
            <div className="report-row">
              <span>Current streak</span>
              <span>{snapshot.stats.streak} days</span>
            </div>
            <div className="report-row">
              <span>Average mastery</span>
              <span>{avg}%</span>
            </div>
          </div>

          <div className="card">
            <h2 className="card-title">
              <span className="dot" /> Mastery by concept
            </h2>
            {CONCEPTS.map((c) => {
              const pct = masteryPercent(snapshot.mastery[c.id]);
              return (
                <div className="bar-row" key={c.id}>
                  <div className="bar-top">
                    <span>{c.name}</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="bar-track">
                    <div className={`bar-fill ${pct < 50 ? "low" : ""}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="teacher-note">
            <strong>Teacher note:</strong> {snapshot.name} is building momentum. Please encourage one
            5-minute lesson each day this week — especially {weakestName}.
          </div>
        </div>
      </div>
    </div>
  );
}
