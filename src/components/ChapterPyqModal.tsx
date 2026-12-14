"use client";

import React, { useState, useMemo } from "react";
import { EXAMS_DATA, Question, Subject } from "../data/quizData";
import { renderQuestionText } from "../lib/formatMathText";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onStartPyqQuiz: (questions: Question[], title: string) => void;
}

type YearRangePreset = "all" | "last5" | "last3" | "2026" | "2025" | "2024" | "2023" | "2022" | "older";
type SortOrder = "newest" | "oldest" | "shuffle";
type TypeFilter = "ALL" | "MCQ" | "MSQ" | "NAT";

function extractGateYear(yearStr?: string): number | null {
  if (!yearStr) return null;
  const m = yearStr.match(/GATE\s*(\d{4})/i);
  return m ? parseInt(m[1], 10) : null;
}

function getNormalizedType(q: Question): "MCQ" | "MSQ" | "NAT" {
  const qt = (q.questionType || "").toUpperCase();
  if (qt === "MSQ") return "MSQ";
  if (qt === "NAT") return "NAT";
  return "MCQ";
}

export default function ChapterPyqModal({ isOpen, onClose, onStartPyqQuiz }: Props) {
  // Collect GATE CS subjects (excluding Made Easy TWT chapters)
  const gateSubjects = useMemo(() => {
    const gateExam = EXAMS_DATA[0];
    if (!gateExam) return [];
    const rawSubjects: Subject[] = gateExam.branches
      ? gateExam.branches.flatMap((b) => b.subjects)
      : gateExam.subjects || [];

    return rawSubjects
      .map((subj) => {
        const chapters = subj.chapters
          .filter((ch) => !ch.id.includes("twt") && !ch.name.toLowerCase().includes("topic wise test"))
          .map((ch) => {
            const pyqs = ch.questions.filter((q) => extractGateYear(q.year) !== null);
            return { ...ch, pyqs };
          });
        const totalPyqs = chapters.reduce((sum, c) => sum + c.pyqs.length, 0);
        return { id: subj.id, name: subj.name, chapters, totalPyqs };
      })
      .filter((s) => s.chapters.length > 0 && s.totalPyqs > 0);
  }, []);

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(() => {
    const coa = gateSubjects.find((s) => s.id === "gate-cs-coa");
    return coa ? coa.id : gateSubjects[0]?.id || "";
  });

  const activeSubject = useMemo(
    () => gateSubjects.find((s) => s.id === selectedSubjectId) || gateSubjects[0],
    [gateSubjects, selectedSubjectId]
  );

  const [selectedChapterId, setSelectedChapterId] = useState<string>("all");
  const [yearPreset, setYearPreset] = useState<YearRangePreset>("last5");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("ALL");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");

  // Reset chapter selection when subject changes if current chapter doesn't belong to new subject
  const effectiveChapterId = useMemo(() => {
    if (selectedChapterId === "all") return "all";
    const exists = activeSubject?.chapters.some((c) => c.id === selectedChapterId);
    return exists ? selectedChapterId : "all";
  }, [activeSubject, selectedChapterId]);

  const baseChapterPyqs = useMemo(() => {
    if (!activeSubject) return [];
    if (effectiveChapterId === "all") {
      return activeSubject.chapters.flatMap((c) => c.pyqs);
    }
    const ch = activeSubject.chapters.find((c) => c.id === effectiveChapterId);
    return ch ? ch.pyqs : [];
  }, [activeSubject, effectiveChapterId]);

  const filteredPyqs = useMemo(() => {
    const list = baseChapterPyqs.filter((q) => {
      const yr = extractGateYear(q.year);
      if (yr === null) return false;
      if (yearPreset === "last5" && yr < 2022) return false;
      if (yearPreset === "last3" && yr < 2024) return false;
      if (yearPreset === "2026" && yr !== 2026) return false;
      if (yearPreset === "2025" && yr !== 2025) return false;
      if (yearPreset === "2024" && yr !== 2024) return false;
      if (yearPreset === "2023" && yr !== 2023) return false;
      if (yearPreset === "2022" && yr !== 2022) return false;
      if (yearPreset === "older" && yr >= 2022) return false;

      if (typeFilter !== "ALL" && getNormalizedType(q) !== typeFilter) return false;
      return true;
    });

    if (sortOrder === "newest") {
      return [...list].sort((a, b) => (extractGateYear(b.year) || 0) - (extractGateYear(a.year) || 0));
    }
    if (sortOrder === "oldest") {
      return [...list].sort((a, b) => (extractGateYear(a.year) || 0) - (extractGateYear(b.year) || 0));
    }
    return list;
  }, [baseChapterPyqs, yearPreset, typeFilter, sortOrder]);

  // Year-wise breakdown for filtered PYQs
  const yearBreakdown = useMemo(() => {
    const counts: Record<number, number> = {};
    for (const q of filteredPyqs) {
      const yr = extractGateYear(q.year);
      if (yr !== null) counts[yr] = (counts[yr] || 0) + 1;
    }
    return Object.entries(counts)
      .map(([y, c]) => ({ year: Number(y), count: c }))
      .sort((a, b) => b.year - a.year);
  }, [filteredPyqs]);

  if (!isOpen) return null;

  const selectedChapterName =
    effectiveChapterId === "all"
      ? "All Chapters"
      : activeSubject?.chapters.find((c) => c.id === effectiveChapterId)?.name || "Chapter";

  const yearLabelMap: Record<YearRangePreset, string> = {
    all: "All Years (10+ Yrs)",
    last5: "Last 5 Years (2022–2026)",
    last3: "Last 3 Years (2024–2026)",
    "2026": "GATE 2026",
    "2025": "GATE 2025",
    "2024": "GATE 2024",
    "2023": "GATE 2023",
    "2022": "GATE 2022",
    older: "2021 & Older",
  };

  const handleStart = () => {
    if (filteredPyqs.length === 0) return;
    let toLaunch = filteredPyqs;
    if (sortOrder === "shuffle") {
      toLaunch = [...filteredPyqs].sort(() => Math.random() - 0.5);
    }
    const title = `PYQ Revision: ${activeSubject?.name} → ${selectedChapterName} (${yearLabelMap[yearPreset]})`;
    onClose();
    onStartPyqQuiz(toLaunch, title);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-5 overflow-y-auto">
      <div className="w-full max-w-4xl bg-slate-900 border border-indigo-500/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-5 py-4 sm:px-6 sm:py-5 bg-gradient-to-r from-indigo-950/90 via-slate-900 to-cyan-950/70 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-2xl shadow-lg">
              📚
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-black text-white tracking-tight">
                Chapter-Wise PYQ Revision
              </h2>
              <p className="text-xs text-slate-400">
                Select any Subject &amp; Chapter to practice Last 5-Year / 10-Year GATE PYQs
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-bold flex items-center justify-center transition cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {/* Step 1: Subject */}
          <div>
            <label className="text-[11px] font-black uppercase tracking-wider text-indigo-400 mb-2 block">
              1. Select Subject
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {gateSubjects.map((subj) => {
                const isActive = subj.id === activeSubject?.id;
                return (
                  <button
                    key={subj.id}
                    onClick={() => {
                      setSelectedSubjectId(subj.id);
                      setSelectedChapterId("all");
                    }}
                    className={`text-left px-3 py-2.5 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center justify-between gap-2 ${
                      isActive
                        ? "bg-indigo-600/25 border-indigo-400 text-white shadow-md shadow-indigo-950/40"
                        : "bg-slate-800/70 border-slate-700/80 text-slate-300 hover:border-slate-500 hover:text-white"
                    }`}
                  >
                    <span className="truncate">{subj.name}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-md font-black shrink-0 ${
                        isActive ? "bg-indigo-500 text-white" : "bg-slate-900 text-slate-400"
                      }`}
                    >
                      {subj.totalPyqs}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Chapter */}
          {activeSubject && (
            <div>
              <label className="text-[11px] font-black uppercase tracking-wider text-cyan-400 mb-2 block">
                2. Select Chapter ({activeSubject.name})
              </label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedChapterId("all")}
                  className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
                    effectiveChapterId === "all"
                      ? "bg-cyan-600/25 border-cyan-400 text-white"
                      : "bg-slate-800/70 border-slate-700 text-slate-300 hover:border-slate-500"
                  }`}
                >
                  <span>All Chapters</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 text-cyan-300 font-black">
                    {activeSubject.totalPyqs}
                  </span>
                </button>
                {activeSubject.chapters.map((ch) => {
                  const isActive = effectiveChapterId === ch.id;
                  return (
                    <button
                      key={ch.id}
                      onClick={() => setSelectedChapterId(ch.id)}
                      className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
                        isActive
                          ? "bg-cyan-600/25 border-cyan-400 text-white shadow-md"
                          : "bg-slate-800/70 border-slate-700 text-slate-300 hover:border-slate-500"
                      }`}
                    >
                      <span>{ch.name}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded font-black ${
                          isActive ? "bg-cyan-500 text-slate-950" : "bg-slate-900 text-slate-400"
                        }`}
                      >
                        {ch.pyqs.length}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 3: Year Range + Type + Sort */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950/60 border border-slate-800 rounded-2xl p-4">
            <div>
              <label className="text-[11px] font-black uppercase tracking-wider text-amber-400 mb-2 block">
                3. Year Range Filter
              </label>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ["last5", "Last 5 Years (2022–2026)"],
                    ["all", "All Years (10+ Yrs)"],
                    ["last3", "Last 3 Years (2024–2026)"],
                    ["2026", "2026"],
                    ["2025", "2025"],
                    ["2024", "2024"],
                    ["2023", "2023"],
                    ["2022", "2022"],
                    ["older", "2021 & Older"],
                  ] as [YearRangePreset, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setYearPreset(key)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                      yearPreset === key
                        ? "bg-amber-500/20 border-amber-400 text-amber-300"
                        : "bg-slate-900 border-slate-700 text-slate-400 hover:text-white"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-black uppercase tracking-wider text-emerald-400 mb-1.5 block">
                  Question Type
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {(["ALL", "MCQ", "MSQ", "NAT"] as TypeFilter[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => setTypeFilter(t)}
                      className={`px-3 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                        typeFilter === t
                          ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                          : "bg-slate-900 border-slate-700 text-slate-400 hover:text-white"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-black uppercase tracking-wider text-purple-400 mb-1.5 block">
                  Order
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      ["newest", "Newest First"],
                      ["oldest", "Oldest First"],
                      ["shuffle", "Shuffle"],
                    ] as [SortOrder, string][]
                  ).map(([ord, label]) => (
                    <button
                      key={ord}
                      onClick={() => setSortOrder(ord)}
                      className={`px-3 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                        sortOrder === ord
                          ? "bg-purple-500/20 border-purple-400 text-purple-300"
                          : "bg-slate-900 border-slate-700 text-slate-400 hover:text-white"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Summary & Preview */}
          <div className="bg-slate-800/40 border border-slate-700/80 rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-sm font-black text-white">
                  {filteredPyqs.length} PYQs Ready to Practice
                </div>
                <div className="text-[11px] text-slate-400">
                  {activeSubject?.name} → {selectedChapterName} • {yearLabelMap[yearPreset]}
                </div>
              </div>
              {yearBreakdown.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {yearBreakdown.map(({ year, count }) => (
                    <span
                      key={year}
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-cyan-300"
                    >
                      {year}: {count}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {filteredPyqs.length === 0 ? (
              <div className="text-xs text-slate-400 py-4 text-center">
                No PYQs found for this filter combination. Try selecting &quot;All Years (10+ Yrs)&quot; or &quot;ALL&quot; question types.
              </div>
            ) : (
              <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
                {filteredPyqs.slice(0, 25).map((q, idx) => (
                  <div
                    key={q.id}
                    className="bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                        <span className="text-[10px] font-black text-slate-500">#{idx + 1}</span>
                        {q.year && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/20">
                            {q.year}
                          </span>
                        )}
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-300">
                          {getNormalizedType(q)}
                        </span>
                        {q.concept && (
                          <span className="text-[10px] text-slate-400 truncate max-w-[220px]">
                            {q.concept}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-200 line-clamp-2">
                        {renderQuestionText(q.text)}
                      </div>
                    </div>
                  </div>
                ))}
                {filteredPyqs.length > 25 && (
                  <div className="text-[11px] text-center text-slate-400 py-1">
                    + {filteredPyqs.length - 25} more PYQs included when you start
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 bg-slate-950/90 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleStart}
            disabled={filteredPyqs.length === 0}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-black shadow-lg shadow-indigo-950/50 transition cursor-pointer flex items-center gap-2"
          >
            <span>Start Chapter PYQ Practice ({filteredPyqs.length} Qs)</span>
            <span>🚀</span>
          </button>
        </div>
      </div>
    </div>
  );
}
