import React, { useState, useMemo } from 'react';
import { Eye, EyeOff, CheckCircle2, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import { HRIS_CURRICULUM } from '../data/hrisCurriculum';

interface InterviewDrillViewProps {
  confidentIds: string[];
  onToggleConfident: (qaId: string) => void;
  onResetConfidence: () => void;
  onReturnToCurriculum: (moduleId: string) => void;
}

export function InterviewDrillView({
  confidentIds,
  onToggleConfident,
  onResetConfidence,
  onReturnToCurriculum
}: InterviewDrillViewProps) {
  const [selectedModuleFilter, setSelectedModuleFilter] = useState<string>('all');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [drillMode, setDrillMode] = useState<'list' | 'flashcard'>('flashcard');
  const [cardIndex, setCardIndex] = useState(0);

  const allQuestions = useMemo(() => {
    return HRIS_CURRICULUM.flatMap((mod) =>
      mod.interviewQA.map((qa) => ({
        ...qa,
        moduleId: mod.id,
        moduleNumber: mod.number,
        moduleTitle: mod.shortTitle
      }))
    );
  }, []);

  const filteredQuestions = useMemo(() => {
    if (selectedModuleFilter === 'all') return allQuestions;
    return allQuestions.filter((q) => q.moduleId === selectedModuleFilter);
  }, [allQuestions, selectedModuleFilter]);

  const safeIndex = Math.min(cardIndex, Math.max(0, filteredQuestions.length - 1));
  const currentCard = filteredQuestions[safeIndex];

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleFilterChange = (modId: string) => {
    setSelectedModuleFilter(modId);
    setCardIndex(0);
  };

  const confidentCount = allQuestions.filter((q) => confidentIds.includes(q.id)).length;

  return (
    <div className="max-w-[1060px] mx-auto px-6 py-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="text-xs font-medium text-slate-500">
            Interview Preparation <span aria-hidden="true">·</span>{' '}
            <span className="font-mono tabular-nums">
              {confidentCount} / {allQuestions.length} Marked Confident
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1.5">
            HRIS Product Owner Interview Drill
          </h1>
          <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
            Practice answering out loud before revealing the Senior PO model response. Focus on data modeling, edge cases, compliance, and cross-module trade-offs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setDrillMode('flashcard')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                drillMode === 'flashcard' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Flashcard Drill
            </button>
            <button
              type="button"
              onClick={() => setDrillMode('list')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                drillMode === 'list' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Questions ({filteredQuestions.length})
            </button>
          </div>

          {confidentCount > 0 && (
            <button
              type="button"
              onClick={onResetConfidence}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg bg-white cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Mastery</span>
            </button>
          )}
        </div>
      </div>

      {/* Topic Filter Bar */}
      <div className="mt-5 flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => handleFilterChange('all')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
            selectedModuleFilter === 'all'
              ? 'bg-slate-900 border-slate-900 text-white'
              : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
          }`}
        >
          All Topics ({allQuestions.length})
        </button>
        {HRIS_CURRICULUM.map((mod) => (
          <button
            key={mod.id}
            type="button"
            onClick={() => handleFilterChange(mod.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
              selectedModuleFilter === mod.id
                ? 'bg-blue-700 border-blue-700 text-white'
                : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
          >
            {mod.number}. {mod.shortTitle}
          </button>
        ))}
      </div>

      {drillMode === 'flashcard' && currentCard ? (
        <div className="mt-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <span className="font-mono tabular-nums font-medium text-slate-900">
                Question {safeIndex + 1} of {filteredQuestions.length}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {currentCard.moduleNumber}. {currentCard.moduleTitle}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentCard.focusArea}</span>
            </div>

            <button
              type="button"
              onClick={() => onReturnToCurriculum(currentCard.moduleId)}
              className="text-xs font-medium text-blue-700 hover:underline cursor-pointer"
            >
              Review Module Lesson
            </button>
          </div>

          <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mt-4 leading-snug max-w-3xl">
            {currentCard.question}
          </h2>

          <div className="mt-6">
            {revealedIds[currentCard.id] ? (
              <div className="p-5 rounded-lg bg-slate-50 border border-slate-200">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold text-blue-700">Senior PO Model Answer</span>
                  <button
                    type="button"
                    onClick={() => toggleReveal(currentCard.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Hide Answer</span>
                  </button>
                </div>
                <p className="mt-3 text-base text-slate-800 leading-relaxed max-w-[72ch]">
                  {currentCard.answer}
                </p>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => toggleReveal(currentCard.id)}
                className="w-full py-10 px-6 rounded-lg border border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100/80 transition-colors flex flex-col items-center justify-center gap-2 text-slate-700 cursor-pointer"
              >
                <Eye className="w-5 h-5 text-blue-700" />
                <span className="text-sm font-medium">Reveal Senior PO Answer</span>
                <span className="text-xs text-slate-500">Speak your answer aloud first for active recall</span>
              </button>
            )}
          </div>

          <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onToggleConfident(currentCard.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                confidentIds.includes(currentCard.id)
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{confidentIds.includes(currentCard.id) ? 'Marked Confident' : 'Mark as Confident'}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={() => setCardIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                disabled={safeIndex >= filteredQuestions.length - 1}
                onClick={() => setCardIndex((i) => Math.min(filteredQuestions.length - 1, i + 1))}
                className="inline-flex items-center gap-1 px-4 py-2 text-xs font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <span>Next Question</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {filteredQuestions.map((q) => {
            const isRevealed = Boolean(revealedIds[q.id]);
            const isConfident = confidentIds.includes(q.id);
            return (
              <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <div>
                    <span className="font-medium text-slate-800">
                      {q.moduleNumber}. {q.moduleTitle}
                    </span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{q.focusArea}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleConfident(q.id)}
                    className={`inline-flex items-center gap-1.5 font-medium cursor-pointer ${
                      isConfident ? 'text-emerald-700' : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isConfident ? 'Confident' : 'Mark Confident'}</span>
                  </button>
                </div>

                <h3 className="text-base font-semibold text-slate-900 mt-2">{q.question}</h3>

                <div className="mt-3">
                  {isRevealed ? (
                    <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                      <p className="text-sm text-slate-700 leading-relaxed">{q.answer}</p>
                      <button
                        type="button"
                        onClick={() => toggleReveal(q.id)}
                        className="mt-2.5 text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                      >
                        Hide Answer
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toggleReveal(q.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Reveal Model Answer</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
