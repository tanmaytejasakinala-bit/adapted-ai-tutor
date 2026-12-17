"use client";

import { useEffect, useRef, useState } from "react";
import { CONCEPTS, CONCEPT_MAP, masteryPercent, pickWeakestConcept } from "../../lib/curriculum";

function Wave() {
  const heights = [6, 12, 8, 16, 10, 14, 7, 12, 9];
  return (
    <span className="voice-wave" aria-hidden="true">
      {heights.map((h, i) => (
        <i key={i} style={{ height: `${h}px` }} />
      ))}
    </span>
  );
}

const STEPS = ["Diagnostic", "Lesson", "Practice", "Done"];

const SUGGESTED_DOUBTS = [
  "What is 3/4 + 1/2?",
  "Solve 2x + 3 = 11",
  "15% of 200",
];

function stepIndexFor(phase) {
  if (phase === "welcome" || phase === "diagnostic") return 0;
  if (phase === "ready" || phase === "lesson") return 1;
  if (phase === "practice") return 2;
  return 3;
}

export default function StudentView({
  state,
  snapshot,
  onStartDiagnostic,
  onAnswerDiagnostic,
  onStartLesson,
  onStartPractice,
  onAnswerPractice,
  onNextLesson,
  onVoiceNote,
  onPlayVoice,
  onAskDoubt,
  onNavigate,
}) {
  const chatRef = useRef(null);
  const [doubt, setDoubt] = useState("");

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [state.messages.length]);

  const currentDiagnostic =
    state.phase === "diagnostic" ? state.diagQuestions[state.diagIndex] : null;
  const currentPractice =
    state.phase === "practice" ? state.practiceQuestions[state.practiceIndex] : null;

  const focusId = state.currentConcept || snapshot.weakest || pickWeakestConcept(state.mastery);
  const focus = CONCEPT_MAP[focusId];
  const currentStep = stepIndexFor(state.phase);

  function submitDoubt(e) {
    e.preventDefault();
    const text = doubt.trim();
    if (!text) return;
    onAskDoubt(text);
    setDoubt("");
  }

  return (
    <div>
      <div className="view-head">
        <div>
          <h1 className="view-title">Student chat</h1>
          <p className="view-sub">Class 8 Maths • CBSE • WhatsApp-style AI tutor</p>
        </div>
        <span className="tag live">Live prototype</span>
      </div>

      <div className="steps-bar" aria-label="Lesson progress">
        {STEPS.map((label, idx) => (
          <div
            className={`step-pill ${idx === currentStep ? "active" : ""} ${idx < currentStep ? "done" : ""}`}
            key={label}
          >
            <span className="step-num">{idx < currentStep ? "✓" : idx + 1}</span>
            {label}
          </div>
        ))}
      </div>

      <div className="student-grid">
        <div className="phone">
          <div className="phone-header">
            <div className="avatar">A</div>
            <div>
              <div className="phone-name">AdaptEd Tutor</div>
              <div className="phone-status">online • replies instantly</div>
            </div>
            <div className="phone-badge">WhatsApp demo</div>
          </div>

          <div className="chat" ref={chatRef} role="log" aria-live="polite" aria-label="Chat with AdaptEd tutor">
            {state.messages.map((msg) => {
              if (msg.type === "lesson") {
                const concept = CONCEPT_MAP[msg.conceptId];
                if (!concept) return null;
                return (
                  <div className="msg-row" key={msg.id}>
                    <div className="lesson-bubble">
                      <div className="lesson-title">{concept.lesson.title}</div>
                      <ol className="lesson-steps">
                        {concept.lesson.steps.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ol>
                      <div className="lesson-example">{concept.lesson.example}</div>
                      <button
                        className="voice-btn"
                        onClick={() => onPlayVoice(concept.id)}
                        disabled={false}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M11 5 6 9H2v6h4l5 4V5z" />
                          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                        </svg>
                        {state.speaking ? "Stop voice explanation" : "Play voice explanation"}
                      </button>
                    </div>
                  </div>
                );
              }
              return (
                <div className={`msg-row ${msg.role}`} key={msg.id}>
                  <div className={`msg ${msg.role} ${msg.type === "voice" ? "voice" : ""}`}>
                    {msg.type === "voice" && <Wave />}
                    {msg.text}
                    <span className="msg-time" suppressHydrationWarning>
                      {msg.time}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="chips">
            {state.phase === "welcome" && (
              <button className="chip primary" onClick={onStartDiagnostic}>
                Start my 2-min diagnostic
              </button>
            )}

            {currentDiagnostic &&
              currentDiagnostic.options.map((opt, idx) => (
                <button className="chip" key={idx} onClick={() => onAnswerDiagnostic(idx)}>
                  {opt}
                </button>
              ))}

            {state.phase === "ready" && (
              <button className="chip primary" onClick={onStartLesson}>
                Start 5-min lesson
              </button>
            )}

            {state.phase === "lesson" && (
              <button className="chip primary" onClick={onStartPractice}>
                I'm ready — practice
              </button>
            )}

            {currentPractice &&
              currentPractice.options.map((opt, idx) => (
                <button className="chip" key={idx} onClick={() => onAnswerPractice(idx)}>
                  {opt}
                </button>
              ))}

            {state.phase === "summary" && (
              <>
                <button className="chip primary" onClick={onNextLesson}>
                  Next lesson
                </button>
                <button className="chip" onClick={() => onNavigate("teacher")}>
                  Open teacher dashboard
                </button>
                <button className="chip ghost" onClick={() => onNavigate("parent")}>
                  Parent report
                </button>
              </>
            )}
          </div>

          <div className="doubt-row">
            <span className="doubt-label">Ask a doubt:</span>
            {SUGGESTED_DOUBTS.map((prompt) => (
              <button
                className="doubt-chip"
                key={prompt}
                onClick={() => onAskDoubt(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>

          <form className="phone-input" onSubmit={submitDoubt}>
            <input
              value={doubt}
              onChange={(e) => setDoubt(e.target.value)}
              placeholder="Ask any maths doubt…"
              aria-label="Ask any maths doubt"
            />
            <button className="send-btn" type="submit" aria-label="Send doubt" title="Send doubt">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
            <button className="mic-btn" type="button" onClick={onVoiceNote} title="Send a voice note" aria-label="Send a voice note">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="2" width="6" height="12" rx="3" />
                <path d="M19 11a7 7 0 0 1-14 0" />
                <line x1="12" y1="18" x2="12" y2="22" />
                <line x1="8" y1="22" x2="16" y2="22" />
              </svg>
            </button>
          </form>
        </div>

        <div className="side-stack">
          <div className="stat-row">
            <div className="stat-card">
              <div className="stat-num">{state.stats.streak} 🔥</div>
              <div className="stat-label">Day streak</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">{state.stats.xp}</div>
              <div className="stat-label">XP earned</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">{state.stats.lessons}</div>
              <div className="stat-label">Lessons done</div>
            </div>
          </div>

          <div className="card">
            <h2 className="card-title">
              <span className="dot" /> Your mastery map
            </h2>
            {CONCEPTS.map((c) => {
              const pct = masteryPercent(state.mastery[c.id]);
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

          <div className="focus-box">
            <span className="tag">{state.phase === "summary" ? "Lesson complete" : "Today's focus"}</span>
            <div className="focus-title">{focus.name}</div>
            <div className="focus-desc">
              {focus.short}. {state.phase === "summary" && state.lastResult
                ? `You scored ${state.lastResult.correct}/${state.lastResult.total} and reached ${state.lastResult.mastery}% mastery.`
                : "5-minute adaptive lesson with voice explanation and 3 practice questions."}
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
              <button className="chip primary" onClick={() => onNavigate("teacher")}>
                Teacher dashboard
              </button>
              <button className="chip" onClick={() => onNavigate("parent")}>
                Parent report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
