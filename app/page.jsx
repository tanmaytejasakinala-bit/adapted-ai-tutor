"use client";

import { useEffect, useMemo, useState } from "react";
import StudentView from "./components/StudentView";
import TeacherView from "./components/TeacherView";
import ParentView from "./components/ParentView";
import {
  CONCEPT_MAP,
  buildPractice,
  emptyMastery,
  getDiagnosticQuestions,
  masteryPercent,
  pickNextConcept,
  pickWeakestConcept,
} from "../lib/curriculum";
import { answerDoubt } from "../lib/tutor";

const STORAGE_KEY = "adapted-prototype-v1";

function nowTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function makeWelcomeMessages() {
  return [
    {
      id: "w1",
      role: "bot",
      text: "Hi! 👋 I'm AdaptEd, your personal AI tutor. I'll help you master Class 8 Maths in just 5 minutes a day — in your own language, right here on WhatsApp.",
      time: nowTime(),
    },
    {
      id: "w2",
      role: "bot",
      text: "First, let's find your exact level with a quick 2-minute diagnostic. Ready?",
      time: nowTime(),
    },
  ];
}

function createInitialState() {
  return {
    profile: { name: "Aarav", className: "Class 8", board: "CBSE", language: "English" },
    messages: makeWelcomeMessages(),
    phase: "welcome",
    diagQuestions: getDiagnosticQuestions(),
    diagIndex: 0,
    diagRecords: [],
    mastery: emptyMastery(),
    currentConcept: null,
    practiceQuestions: [],
    practiceIndex: 0,
    practiceCorrect: 0,
    stats: { streak: 4, minutes: 5, xp: 40, lessons: 0 },
    lastResult: null,
    speaking: false,
  };
}

export default function Page() {
  const [view, setView] = useState("student");
  const [state, setState] = useState(createInitialState);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved && saved.mastery && saved.messages) {
          setState((prev) => ({ ...prev, ...saved, speaking: false }));
        }
      }
    } catch {
      // ignore corrupt storage
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      const { speaking, ...persisted } = state;
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // storage may be unavailable
    }
  }, [state, loaded]);

  function resetDemo() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setState(createInitialState());
    setView("student");
  }

  function appendBot(text, extra = {}) {
    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, { id: `b${Date.now()}${Math.random()}`, role: "bot", text, time: nowTime(), ...extra }],
    }));
  }

  function startDiagnostic() {
    const first = state.diagQuestions[0];
    setState((prev) => ({
      ...prev,
      phase: "diagnostic",
      diagIndex: 0,
      messages: [
        ...prev.messages,
        {
          id: `q-${first.id}`,
          role: "bot",
          text: `Question 1 of ${prev.diagQuestions.length}: ${first.prompt}`,
          time: nowTime(),
        },
      ],
    }));
  }

  function answerDiagnostic(optionIndex) {
    setState((prev) => {
      const q = prev.diagQuestions[prev.diagIndex];
      if (!q) return prev;
      const concept = CONCEPT_MAP[q.conceptId];
      const correct = optionIndex === q.answer;
      const record = prev.mastery[q.conceptId] || { correct: 0, attempts: 0 };
      const mastery = {
        ...prev.mastery,
        [q.conceptId]: { correct: record.correct + (correct ? 1 : 0), attempts: record.attempts + 1 },
      };
      const diagRecords = [...prev.diagRecords, { conceptId: q.conceptId, correct }];
      const messages = [
        ...prev.messages,
        { id: `u${Date.now()}`, role: "user", text: q.options[optionIndex], time: nowTime() },
        {
          id: `fb${Date.now()}`,
          role: "bot",
          text: correct
            ? `✅ Correct! ${q.explanation}`
            : `Not quite — good try. ${q.hint} ${q.explanation}`,
          time: nowTime(),
        },
      ];
      const nextIndex = prev.diagIndex + 1;
      if (nextIndex < prev.diagQuestions.length) {
        const nextQ = prev.diagQuestions[nextIndex];
        messages.push({
          id: `q-${nextQ.id}`,
          role: "bot",
          text: `Question ${nextIndex + 1} of ${prev.diagQuestions.length}: ${nextQ.prompt}`,
          time: nowTime(),
        });
        return { ...prev, messages, mastery, diagRecords, diagIndex: nextIndex };
      }
      const weakest = pickWeakestConcept(mastery);
      const wc = CONCEPT_MAP[weakest];
      messages.push({
        id: `diag-done${Date.now()}`,
        role: "bot",
        text: `Diagnostic complete! 🎯 I found your focus area: ${wc.name} — ${wc.short}. Let's close that gap with a 5-minute lesson.`,
        time: nowTime(),
      });
      return {
        ...prev,
        messages,
        mastery,
        diagRecords,
        diagIndex: nextIndex,
        currentConcept: weakest,
        phase: "ready",
      };
    });
  }

  function startLesson(conceptId) {
    const id = conceptId || state.currentConcept || pickWeakestConcept(state.mastery);
    const concept = CONCEPT_MAP[id];
    setState((prev) => ({
      ...prev,
      currentConcept: id,
      phase: "lesson",
      practiceQuestions: [],
      practiceIndex: 0,
      practiceCorrect: 0,
      messages: [
        ...prev.messages,
        {
          id: `lesson-${id}-${Date.now()}`,
          role: "bot",
          type: "lesson",
          conceptId: id,
          text: `Today's 5-minute lesson: ${concept.lesson.title}`,
          time: nowTime(),
        },
      ],
    }));
  }

  function startPractice() {
    setState((prev) => {
      const conceptId = prev.currentConcept || pickWeakestConcept(prev.mastery);
      const concept = CONCEPT_MAP[conceptId];
      const pct = masteryPercent(prev.mastery[conceptId]);
      const questions = buildPractice(conceptId, pct);
      const first = questions[0];
      return {
        ...prev,
        phase: "practice",
        practiceQuestions: questions,
        practiceIndex: 0,
        practiceCorrect: 0,
        messages: [
          ...prev.messages,
          {
            id: `pstart${Date.now()}`,
            role: "bot",
            text: `Great! Let's practice ${concept.name} with 3 quick questions. Take your time — hints are free.`,
            time: nowTime(),
          },
          {
            id: `pq-${first.id}`,
            role: "bot",
            text: `Q1 of 3: ${first.prompt}`,
            time: nowTime(),
          },
        ],
      };
    });
  }

  function answerPractice(optionIndex) {
    setState((prev) => {
      const q = prev.practiceQuestions[prev.practiceIndex];
      if (!q) return prev;
      const conceptId = prev.currentConcept;
      const correct = optionIndex === q.answer;
      const record = prev.mastery[conceptId] || { correct: 0, attempts: 0 };
      const mastery = {
        ...prev.mastery,
        [conceptId]: { correct: record.correct + (correct ? 1 : 0), attempts: record.attempts + 1 },
      };
      const correctCount = prev.practiceCorrect + (correct ? 1 : 0);
      const messages = [
        ...prev.messages,
        { id: `pu${Date.now()}`, role: "user", text: q.options[optionIndex], time: nowTime() },
        {
          id: `pfb${Date.now()}`,
          role: "bot",
          text: correct
            ? `✅ Correct! ${q.explanation}`
            : `Not quite. ${q.hint} ${q.explanation}`,
          time: nowTime(),
        },
      ];
      const nextIndex = prev.practiceIndex + 1;
      if (nextIndex < prev.practiceQuestions.length) {
        const nextQ = prev.practiceQuestions[nextIndex];
        messages.push({
          id: `pq-${nextQ.id}`,
          role: "bot",
          text: `Q${nextIndex + 1} of ${prev.practiceQuestions.length}: ${nextQ.prompt}`,
          time: nowTime(),
        });
        return {
          ...prev,
          messages,
          mastery,
          practiceIndex: nextIndex,
          practiceCorrect: correctCount,
        };
      }
      const concept = CONCEPT_MAP[conceptId];
      const pct = masteryPercent(mastery[conceptId]);
      const total = prev.practiceQuestions.length;
      messages.push({
        id: `psum${Date.now()}`,
        role: "bot",
        text: `Lesson complete! 🎉 You scored ${correctCount}/${total} on ${concept.name}. Your mastery is now ${pct}%.\n\n+${20 + correctCount * 10} XP  •  ${prev.stats.streak}-day streak  •  5 min well spent.`,
        time: nowTime(),
      });
      return {
        ...prev,
        messages,
        mastery,
        practiceIndex: nextIndex,
        practiceCorrect: correctCount,
        phase: "summary",
        lastResult: { conceptId, correct: correctCount, total, mastery: pct },
        stats: {
          ...prev.stats,
          xp: prev.stats.xp + 20 + correctCount * 10,
          minutes: prev.stats.minutes + 5,
          lessons: prev.stats.lessons + 1,
        },
      };
    });
  }

  function nextLesson() {
    const nextId = pickNextConcept(state.mastery, state.currentConcept);
    appendBot(`Next up: ${CONCEPT_MAP[nextId].name} — ${CONCEPT_MAP[nextId].short}.`);
    startLesson(nextId);
  }

  function sendVoiceNote() {
    const conceptId = state.currentConcept || pickWeakestConcept(state.mastery);
    const concept = CONCEPT_MAP[conceptId];
    setState((prev) => ({
      ...prev,
      messages: [
        ...prev.messages,
        {
          id: `v${Date.now()}`,
          role: "user",
          type: "voice",
          text: 'Voice note: "I didn\'t understand this step"',
          time: nowTime(),
        },
        {
          id: `vr${Date.now()}`,
          role: "bot",
          text: `No problem! Here's a simpler way to think about it:\n${concept.lesson.example}\n\nRemember step 1: ${concept.lesson.steps[0]} Want me to read this aloud?`,
          time: nowTime(),
        },
      ],
    }));
  }

  function askDoubt(text) {
    const clean = String(text || "").trim();
    if (!clean) return;
    setState((prev) => {
      const reply = answerDoubt(clean, prev.currentConcept);
      return {
        ...prev,
        messages: [
          ...prev.messages,
          { id: `du${Date.now()}`, role: "user", text: clean, time: nowTime() },
          { id: `db${Date.now()}`, role: "bot", text: reply, time: nowTime() },
        ],
      };
    });
  }

  function playVoice(conceptId) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const concept = CONCEPT_MAP[conceptId];
    if (!concept) return;
    if (state.speaking) {
      window.speechSynthesis.cancel();
      setState((prev) => ({ ...prev, speaking: false }));
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(concept.lesson.voice);
    utterance.lang = "en-IN";
    utterance.rate = 0.95;
    utterance.onend = () => setState((prev) => ({ ...prev, speaking: false }));
    utterance.onerror = () => setState((prev) => ({ ...prev, speaking: false }));
    setState((prev) => ({ ...prev, speaking: true }));
    window.speechSynthesis.speak(utterance);
  }

  const liveAvg = useMemo(() => {
    const attempted = Object.values(state.mastery).filter((m) => m.attempts > 0);
    if (!attempted.length) return 0;
    return Math.round(
      attempted.reduce((sum, m) => sum + masteryPercent(m), 0) / attempted.length
    );
  }, [state.mastery]);

  const snapshot = {
    name: state.profile.name,
    mastery: state.mastery,
    liveAvg,
    stats: state.stats,
    phase: state.phase,
    currentConcept: state.currentConcept,
    weakest: state.currentConcept || pickWeakestConcept(state.mastery),
    lastResult: state.lastResult,
  };

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7A8.4 8.4 0 0 1 4 11.5 8.5 8.5 0 0 1 12.5 3 8.5 8.5 0 0 1 21 11.5z" />
              </svg>
            </div>
            <div>
              <div className="brand-name">AdaptEd</div>
              <div className="brand-sub">Personal AI tutor on WhatsApp</div>
            </div>
          </div>
          <nav className="nav" aria-label="Prototype views">
            <button className={`nav-btn ${view === "student" ? "active" : ""}`} onClick={() => setView("student")}>
              Student chat
            </button>
            <button className={`nav-btn ${view === "teacher" ? "active" : ""}`} onClick={() => setView("teacher")}>
              Teacher dashboard
            </button>
            <button className={`nav-btn ${view === "parent" ? "active" : ""}`} onClick={() => setView("parent")}>
              Parent report
            </button>
          </nav>
          <button className="reset-btn" onClick={resetDemo} title="Reset prototype data">
            Reset demo
          </button>
        </div>
      </header>

      <main className="main">
        {view === "student" && (
          <StudentView
            state={state}
            snapshot={snapshot}
            onStartDiagnostic={startDiagnostic}
            onAnswerDiagnostic={answerDiagnostic}
            onStartLesson={() => startLesson()}
            onStartPractice={startPractice}
            onAnswerPractice={answerPractice}
            onNextLesson={nextLesson}
            onVoiceNote={sendVoiceNote}
            onPlayVoice={playVoice}
            onAskDoubt={askDoubt}
            onNavigate={setView}
          />
        )}
        {view === "teacher" && <TeacherView snapshot={snapshot} />}
        {view === "parent" && <ParentView snapshot={snapshot} />}
      </main>

      <footer className="footer-note">
        <strong>AdaptEd</strong> working prototype • Adaptics Open Innovation Hackathon 2026 • Progress is saved locally in your browser
      </footer>
    </div>
  );
}
