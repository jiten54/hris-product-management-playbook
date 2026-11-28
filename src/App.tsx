import React, { useState, useEffect, useMemo } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  Eye,
  EyeOff,
  Search,
  Menu,
  X
} from 'lucide-react';
import { HRIS_CURRICULUM, HrisModuleTopic } from './data/hrisCurriculum';
import { ModuleSimulation } from './components/ModuleSimulations';
import { InterviewDrillView } from './components/InterviewDrillView';

type StudySection = 'all' | 'explanation' | 'example' | 'prd' | 'story' | 'interview';
type TopView = 'curriculum' | 'drill';

const STORAGE_MASTERED_KEY = 'peoplecore_po_mastered_modules';
const STORAGE_CONFIDENT_KEY = 'peoplecore_po_confident_qas';

export default function App() {
  const [topView, setTopView] = useState<TopView>('curriculum');
  const [activeModuleId, setActiveModuleId] = useState<string>(HRIS_CURRICULUM[0].id);
  const [activeSection, setActiveSection] = useState<StudySection>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [masteredModules, setMasteredModules] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_MASTERED_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [confidentQaIds, setConfidentQaIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CONFIDENT_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [revealedQaMap, setRevealedQaMap] = useState<Record<string, boolean>>({});
  const [copiedStoryId, setCopiedStoryId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_MASTERED_KEY, JSON.stringify(masteredModules));
    } catch {
      // ignore storage quota errors
    }
  }, [masteredModules]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CONFIDENT_KEY, JSON.stringify(confidentQaIds));
    } catch {
      // ignore storage quota errors
    }
  }, [confidentQaIds]);

  const activeIndex = HRIS_CURRICULUM.findIndex((m) => m.id === activeModuleId);
  const activeModule: HrisModuleTopic = HRIS_CURRICULUM[activeIndex >= 0 ? activeIndex : 0];

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return HRIS_CURRICULUM;
    return HRIS_CURRICULUM.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        m.simpleExplanation.coreConcepts.some(
          (c) => c.term.toLowerCase().includes(q) || c.detail.toLowerCase().includes(q)
        )
    );
  }, [searchQuery]);

  const selectModule = (id: string) => {
    setActiveModuleId(id);
    setTopView('curriculum');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleMastered = (id: string) => {
    setMasteredModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleConfidentQa = (qaId: string) => {
    setConfidentQaIds((prev) =>
      prev.includes(qaId) ? prev.filter((item) => item !== qaId) : [...prev, qaId]
    );
  };

  const copyUserStory = (mod: HrisModuleTopic) => {
    const s = mod.userStory;
    const acText = s.acceptanceCriteria
      .map((ac) => `- **${ac.id} (${ac.scenario})**: Given ${ac.given}, when ${ac.when}, then ${ac.then}`)
      .join('\n');
    const markdown = `### ${s.storyId}: ${s.title}\n**As a** ${s.asA},\n**I want to** ${s.iWantTo},\n**So that** ${s.soThat}\n\n#### Acceptance Criteria\n${acText}`;
    navigator.clipboard?.writeText(markdown);
    setCopiedStoryId(s.storyId);
    setTimeout(() => setCopiedStoryId(null), 2000);
  };

  const masteryPct = Math.round((masteredModules.length / HRIS_CURRICULUM.length) * 100);
  const isMastered = masteredModules.includes(activeModule.id);

  const showSection = (sec: Exclude<StudySection, 'all'>) =>
    activeSection === 'all' || activeSection === sec;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Navigation Bar — 3-Zone Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => selectModule('employee-profiles')}
            className="text-lg font-display font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            PeopleCore PO
          </button>

          {/* Zone 2: 4 Single-line Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => {
                setTopView('curriculum');
              }}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                topView === 'curriculum' &&
                !['hris-modules', 'practical-scenarios', 'tools-and-examples'].includes(activeModuleId)
                  ? 'text-slate-900 underline'
                  : ''
              }`}
            >
              Curriculum
            </button>
            <button
              type="button"
              onClick={() => selectModule('hris-modules')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                topView === 'curriculum' && activeModuleId === 'hris-modules'
                  ? 'text-slate-900 underline'
                  : ''
              }`}
            >
              Architecture
            </button>
            <button
              type="button"
              onClick={() => selectModule('practical-scenarios')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                topView === 'curriculum' && activeModuleId === 'practical-scenarios'
                  ? 'text-slate-900 underline'
                  : ''
              }`}
            >
              Scenarios
            </button>
            <button
              type="button"
              onClick={() => selectModule('tools-and-examples')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                topView === 'curriculum' && activeModuleId === 'tools-and-examples'
                  ? 'text-slate-900 underline'
                  : ''
              }`}
            >
              Platforms
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action Button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setTopView((prev) => (prev === 'drill' ? 'curriculum' : 'drill'));
                setMobileMenuOpen(false);
              }}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                topView === 'drill'
                  ? 'bg-slate-900 text-white hover:bg-slate-800'
                  : 'bg-blue-700 text-white hover:bg-blue-800'
              }`}
            >
              {topView === 'drill' ? 'Back to Lessons' : 'Interview Drill'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Body */}
      {topView === 'drill' ? (
        <main className="flex-1">
          <InterviewDrillView
            confidentIds={confidentQaIds}
            onToggleConfident={toggleConfidentQa}
            onResetConfidence={() => setConfidentQaIds([])}
            onReturnToCurriculum={(modId) => selectModule(modId)}
          />
        </main>
      ) : (
        <div className="flex-1 max-w-[1440px] w-full mx-auto flex flex-col lg:flex-row">
          {/* Mobile Module Bar */}
          <div className="lg:hidden bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between gap-4">
            <div className="text-xs font-medium text-slate-600 truncate">
              {activeModule.number}. {activeModule.title}
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>Modules ({masteredModules.length}/8)</span>
            </button>
          </div>

          {/* Left Progressive Curriculum Sidebar */}
          <aside
            className={`${
              mobileMenuOpen ? 'block' : 'hidden'
            } lg:block w-full lg:w-[290px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 p-5`}
          >
            <div className="lg:sticky lg:top-[73px]">
              {/* Mastery Progress */}
              <div className="pb-4 border-b border-slate-200">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-900">Study Progress</span>
                  <span className="font-mono tabular-nums text-slate-600">
                    {masteredModules.length} / {HRIS_CURRICULUM.length} ({masteryPct}%)
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-700 transition-all duration-200"
                    style={{ width: `${masteryPct}%` }}
                  />
                </div>
              </div>

              {/* Search Filter */}
              <div className="mt-4 relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter topics or terms..."
                  aria-label="Filter curriculum topics"
                  className="w-full pl-8 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white"
                />
              </div>

              {/* Progressive Module List */}
              <nav className="mt-4 space-y-1" aria-label="HRIS Curriculum Modules">
                {filteredModules.length === 0 ? (
                  <div className="p-4 text-xs text-slate-500 text-center">
                    No modules match "{searchQuery}".
                  </div>
                ) : (
                  filteredModules.map((mod) => {
                    const isActive = mod.id === activeModule.id;
                    const done = masteredModules.includes(mod.id);
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => selectModule(mod.id)}
                        className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors flex items-start justify-between gap-2.5 cursor-pointer ${
                          isActive
                            ? 'bg-blue-50 text-blue-900'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold leading-snug">
                            <span className="font-mono tabular-nums mr-1.5 text-slate-500">
                              {mod.number}.
                            </span>
                            <span className={isActive ? 'text-blue-800' : 'text-slate-900'}>
                              {mod.shortTitle}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                            {mod.category} · {mod.estimatedMinutes}m
                          </div>
                        </div>

                        {done && (
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                            aria-label="Mastered"
                          />
                        )}
                      </button>
                    );
                  })
                )}
              </nav>
            </div>
          </aside>

          {/* Main Curriculum Content Area */}
          <main className="flex-1 min-w-0 px-6 py-8 lg:px-10">
            <div className="max-w-[1000px] mx-auto space-y-8">
              {/* Module Header */}
              <section className="pb-6 border-b border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono tabular-nums font-medium text-blue-700">
                      Module {activeModule.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeModule.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{activeModule.estimatedMinutes} min study</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleMastered(activeModule.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isMastered
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isMastered ? 'Module Mastered' : 'Mark as Mastered'}</span>
                  </button>
                </div>

                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mt-2.5 [text-wrap:balance]">
                  {activeModule.number}. {activeModule.title}
                </h1>
                <p className="text-base text-slate-600 mt-3 leading-relaxed max-w-[72ch]">
                  {activeModule.summary}
                </p>

                {/* Key Takeaways Strip */}
                <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
                  {activeModule.keyTakeaways.map((point, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-700 leading-relaxed"
                    >
                      <span className="font-mono font-semibold text-blue-700 mr-1.5">
                        0{idx + 1}.
                      </span>
                      {point}
                    </div>
                  ))}
                </div>
              </section>

              {/* Interactive Module Sandbox */}
              <section aria-label="Interactive Simulation">
                <ModuleSimulation moduleId={activeModule.id} />
              </section>

              {/* Progressive 5-Part Study Toolbar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <h2 className="text-lg font-semibold text-slate-900">
                  Product Owner Study Dossier
                </h2>
                <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
                  {[
                    { id: 'all', label: 'All 5 Parts' },
                    { id: 'explanation', label: '1. Concept' },
                    { id: 'example', label: '2. Example' },
                    { id: 'prd', label: '3. PRD Spec' },
                    { id: 'story', label: '4. User Story' },
                    { id: 'interview', label: '5. Interview Q&A' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveSection(tab.id as StudySection)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        activeSection === tab.id
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Part 1: Simple Explanation */}
              {showSection('explanation') && (
                <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7">
                  <div className="text-xs font-medium text-blue-700">Part 01 · Simple Explanation</div>
                  <h3 className="text-xl font-semibold text-slate-900 mt-1">
                    Core Mental Model
                  </h3>
                  <p className="text-[15px] text-slate-700 mt-3 leading-relaxed max-w-[75ch]">
                    {activeModule.simpleExplanation.overview}
                  </p>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeModule.simpleExplanation.coreConcepts.map((concept) => (
                      <div
                        key={concept.term}
                        className="p-4 rounded-lg bg-slate-50 border border-slate-200"
                      >
                        <h4 className="text-sm font-semibold text-slate-900">{concept.term}</h4>
                        <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                          {concept.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Part 2: Real-World Business Example */}
              {showSection('example') && (
                <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7">
                  <div className="text-xs font-medium text-blue-700">
                    Part 02 · Real-World Business Example
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mt-1">
                    {activeModule.businessExample.companyContext}
                  </h3>

                  <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="text-xs font-semibold text-rose-700">Operational Problem</div>
                      <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                        {activeModule.businessExample.challenge}
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="text-xs font-semibold text-blue-700">HRIS Product Solution</div>
                      <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                        {activeModule.businessExample.hrisSolution}
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="text-xs font-semibold text-emerald-700">Measurable Outcome</div>
                      <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                        {activeModule.businessExample.measurableOutcome}
                      </p>
                    </div>
                  </div>
                </section>
              )}

              {/* Part 3: Practical Product Requirement */}
              {showSection('prd') && (
                <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7">
                  <div className="text-xs font-medium text-blue-700">
                    Part 03 · Practical Product Requirement (PRD)
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mt-1">
                    Functional, Security & Edge-Case Specification
                  </h3>
                  <p className="text-sm text-slate-700 mt-2 leading-relaxed max-w-[75ch]">
                    <span className="font-semibold text-slate-900">Objective: </span>
                    {activeModule.productRequirement.objective}
                  </p>

                  <div className="mt-6 space-y-6">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">
                        Functional Requirements
                      </h4>
                      <ul className="mt-2.5 space-y-2 text-sm text-slate-700 list-disc pl-5">
                        {activeModule.productRequirement.functionalRules.map((rule, i) => (
                          <li key={i} className="leading-relaxed">
                            {rule}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-5 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-sm font-semibold text-slate-900">
                          Data Privacy, RBAC & Auditability
                        </h4>
                        <ul className="mt-2.5 space-y-2 text-sm text-slate-700 list-disc pl-5">
                          {activeModule.productRequirement.dataAndSecurity.map((sec, i) => (
                            <li key={i} className="leading-relaxed">
                              {sec}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-slate-900">
                          Critical Edge Cases to Specify
                        </h4>
                        <ul className="mt-2.5 space-y-2 text-sm text-slate-700 list-disc pl-5">
                          {activeModule.productRequirement.edgeCases.map((edge, i) => (
                            <li key={i} className="leading-relaxed">
                              {edge}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* Part 4: User Story & Acceptance Criteria */}
              {showSection('story') && (
                <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="text-xs font-medium text-blue-700">
                        Part 04 · User Story & Acceptance Criteria
                      </div>
                      <h3 className="text-xl font-semibold text-slate-900 mt-1">
                        <span className="font-mono text-base text-slate-500 mr-2">
                          {activeModule.userStory.storyId}
                        </span>
                        {activeModule.userStory.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => copyUserStory(activeModule)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedStoryId === activeModule.userStory.storyId ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">Copied Markdown</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Story + AC</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-4 p-4 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800 space-y-1.5">
                    <div>
                      <span className="font-semibold text-slate-900">As a </span>
                      {activeModule.userStory.asA},
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">I want to </span>
                      {activeModule.userStory.iWantTo},
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">So that </span>
                      {activeModule.userStory.soThat}
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    <h4 className="text-sm font-semibold text-slate-900">
                      Gherkin Acceptance Criteria
                    </h4>
                    {activeModule.userStory.acceptanceCriteria.map((ac) => (
                      <div
                        key={ac.id}
                        className="p-4 rounded-lg border border-slate-200 bg-white space-y-1.5 text-sm"
                      >
                        <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                          <span className="font-mono text-blue-700">{ac.id}</span>
                          <span aria-hidden="true">·</span>
                          <span>{ac.scenario}</span>
                        </div>
                        <p className="text-slate-700 leading-relaxed">
                          <span className="font-mono text-xs font-semibold text-slate-900">GIVEN </span>
                          {ac.given},{' '}
                          <span className="font-mono text-xs font-semibold text-slate-900">WHEN </span>
                          {ac.when},{' '}
                          <span className="font-mono text-xs font-semibold text-slate-900">THEN </span>
                          {ac.then}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Part 5: Interview Questions & Answers */}
              {showSection('interview') && (
                <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-medium text-blue-700">
                        Part 05 · Product Owner Interview Prep
                      </div>
                      <h3 className="text-xl font-semibold text-slate-900 mt-1">
                        Likely Interview Questions & Model Answers
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setTopView('drill')}
                      className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer whitespace-nowrap"
                    >
                      Open Full Flashcard Drill
                    </button>
                  </div>

                  <div className="mt-5 space-y-4">
                    {activeModule.interviewQA.map((qa, idx) => {
                      const revealed = Boolean(revealedQaMap[qa.id]);
                      const confident = confidentQaIds.includes(qa.id);
                      return (
                        <div
                          key={qa.id}
                          className="p-5 rounded-lg bg-slate-50 border border-slate-200"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                            <span>
                              Q{idx + 1} <span aria-hidden="true">·</span> Focus: {qa.focusArea}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleConfidentQa(qa.id)}
                              className={`inline-flex items-center gap-1 font-medium cursor-pointer ${
                                confident ? 'text-emerald-700' : 'text-slate-500 hover:text-slate-900'
                              }`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>{confident ? 'Confident' : 'Mark Confident'}</span>
                            </button>
                          </div>

                          <h4 className="text-base font-semibold text-slate-900 mt-2">
                            {qa.question}
                          </h4>

                          <div className="mt-3">
                            {revealed ? (
                              <div className="p-4 rounded-lg bg-white border border-slate-200">
                                <p className="text-sm text-slate-700 leading-relaxed">
                                  {qa.answer}
                                </p>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setRevealedQaMap((prev) => ({ ...prev, [qa.id]: false }))
                                  }
                                  className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                                >
                                  <EyeOff className="w-3.5 h-3.5" />
                                  <span>Hide Answer</span>
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  setRevealedQaMap((prev) => ({ ...prev, [qa.id]: true }))
                                }
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>Reveal Senior PO Answer</span>
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Bottom Progressive Lesson Navigation */}
              <div className="pt-4 pb-8 flex items-center justify-between gap-4 border-t border-slate-200">
                <button
                  type="button"
                  disabled={activeIndex <= 0}
                  onClick={() => {
                    if (activeIndex > 0) selectModule(HRIS_CURRICULUM[activeIndex - 1].id);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>
                    {activeIndex > 0
                      ? `Previous: ${HRIS_CURRICULUM[activeIndex - 1].shortTitle}`
                      : 'Start of Curriculum'}
                  </span>
                </button>

                {activeIndex < HRIS_CURRICULUM.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => selectModule(HRIS_CURRICULUM[activeIndex + 1].id)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 cursor-pointer whitespace-nowrap"
                  >
                    <span>
                      Next: {HRIS_CURRICULUM[activeIndex + 1].number}.{' '}
                      {HRIS_CURRICULUM[activeIndex + 1].shortTitle}
                    </span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setTopView('drill')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg bg-blue-700 text-white hover:bg-blue-800 cursor-pointer whitespace-nowrap"
                  >
                    <span>Launch Final Interview Drill</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </main>
        </div>
      )}
    </div>
  );
}
