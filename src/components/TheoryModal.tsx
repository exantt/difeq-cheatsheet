import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  FileText,
  Lightbulb,
  ListOrdered,
  X,
} from 'lucide-react';
import type { Branch, Locale, Topic, UIStrings } from '../types/course';
import { LOCALES } from '../i18n';
import { MathFormula, RichMathText } from './MathText';

interface TheoryModalProps {
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  topic: Topic | null;
  branch?: Branch;
  prevTopic?: Topic;
  nextTopic?: Topic;
  strings: UIStrings;
  onClose: () => void;
  onNavigate: (topic: Topic) => void;
}

export const TheoryModal: React.FC<TheoryModalProps> = ({
  locale,
  onChangeLocale,
  topic,
  branch,
  prevTopic,
  nextTopic,
  strings,
  onClose,
  onNavigate,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(() => new Set());

  // Scroll to top, reset collapsed solutions, and manage focus only when switching topic ID
  const topicId = topic?.id ?? null;
  useEffect(() => {
    if (!topicId) return;
    setCollapsedIds(new Set());
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    closeBtnRef.current?.focus();
  }, [topicId]);

  const toggleExample = (id: string) => {
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const allCollapsed =
    topic !== null &&
    topic.examples.length > 0 &&
    topic.examples.every((ex) => collapsedIds.has(ex.id));

  const handleToggleAll = () => {
    if (!topic) return;
    if (allCollapsed) {
      setCollapsedIds(new Set());
    } else {
      setCollapsedIds(new Set(topic.examples.map((ex) => ex.id)));
    }
  };

  // Close on Escape
  useEffect(() => {
    if (!topic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [topic, onClose]);

  if (!topic) return null;

  const shownCount = topic.examples.length;
  const remainingCount = Math.max(0, topic.totalLectureExamples - shownCount);
  const accentColor = branch?.accentColor ?? '#0F766E';

  const scrollToSection = (sectionId: string) => {
    const container = scrollRef.current;
    const target = document.getElementById(sectionId);
    if (!container || !target) return;
    const containerTop = container.getBoundingClientRect().top;
    const targetTop = target.getBoundingClientRect().top;
    const offset = targetTop - containerTop + container.scrollTop - 18;
    container.scrollTo({ top: Math.max(0, offset), behavior: 'smooth' });
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-topic-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-sheet"
        style={{ '--branch-accent': accentColor } as React.CSSProperties}
      >
        {/* Header */}
        <header className="modal-header">
          <div className="modal-header__left">
            <div className="modal-badges">
              <span className="modal-badge modal-badge--branch">
                <span className="modal-badge__dot" aria-hidden="true" />
                {branch?.title}
              </span>
              <span className="modal-badge modal-badge--source">
                <FileText size={12} aria-hidden="true" />
                {topic.sourcePdf}
              </span>
            </div>
            <h2 id="modal-topic-title" className="modal-title">
              <RichMathText text={topic.title} />
            </h2>
            {locale !== 'en' && topic.titleEn.toLowerCase() !== topic.title.toLowerCase() && (
              <p className="modal-subtitle">{topic.titleEn}</p>
            )}
          </div>

          <div className="modal-header__actions">
            <div
              className="lang-segmented lang-segmented--compact"
              role="radiogroup"
              aria-label={strings.languageLabel}
            >
              {LOCALES.map((loc) => {
                const isActive = loc.code === locale;
                return (
                  <button
                    key={loc.code}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    aria-label={loc.nativeName}
                    title={loc.nativeName}
                    className={`lang-segmented__btn${
                      isActive ? ' lang-segmented__btn--active' : ''
                    }`}
                    onClick={() => {
                      if (!isActive) onChangeLocale(loc.code);
                    }}
                  >
                    {loc.shortLabel}
                  </button>
                );
              })}
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label={strings.modalClose}
              title={strings.modalClose}
            >
              <X size={20} />
            </button>
          </div>
        </header>

        {/* Scrollable body */}
        <div ref={scrollRef} className="modal-body">
          {/* Quick-jump navigation bar */}
          <nav className="modal-toc" aria-label={strings.modalTocAria}>
            <button
              type="button"
              className="modal-toc__btn"
              onClick={() => scrollToSection('section-algo')}
            >
              <ListOrdered size={14} aria-hidden="true" />
              {strings.modalAlgorithmTitle}
            </button>
            <button
              type="button"
              className="modal-toc__btn"
              onClick={() => scrollToSection('section-theory')}
            >
              <BookOpen size={14} aria-hidden="true" />
              {strings.modalTheoryTitle}
            </button>
            <button
              type="button"
              className="modal-toc__btn"
              onClick={() => scrollToSection('section-examples')}
            >
              <FileText size={14} aria-hidden="true" />
              {strings.modalExamplesQuickJump(shownCount)}
            </button>
          </nav>

          {/* General form banner */}
          <div className="modal-general-card">
            <span className="modal-general-card__label">{strings.cardGeneralForm}</span>
            <div className="modal-general-card__math">
              <MathFormula latex={topic.generalFormLatex} displayMode />
            </div>
          </div>

          {/* 1. Concise Solving Algorithm */}
          <section className="modal-section" aria-labelledby="section-algo">
            <h3 id="section-algo" className="modal-section__title">
              <ListOrdered size={18} className="modal-section__icon" aria-hidden="true" />
              {strings.modalAlgorithmTitle}
            </h3>
            <ol className="algo-list">
              {topic.algorithm.map((step, index) => (
                <li key={index} className="algo-list__item">
                  <span className="algo-list__num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div className="algo-list__text">
                    <RichMathText text={step} />
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* 2. Full Theory */}
          <section className="modal-section" aria-labelledby="section-theory">
            <h3 id="section-theory" className="modal-section__title">
              <BookOpen size={18} className="modal-section__icon" aria-hidden="true" />
              {strings.modalTheoryTitle}
            </h3>

            <div className="theory-blocks">
              {topic.theory.map((block, idx) => (
                <article key={idx} className="theory-block">
                  <h4 className="theory-block__heading">
                    <RichMathText text={block.heading} />
                  </h4>
                  {block.body.split('\n\n').map((para, pIdx) => (
                    <p key={pIdx} className="theory-block__body">
                      <RichMathText text={para} />
                    </p>
                  ))}

                  {block.formula && (
                    <div className="formula-well">
                      <MathFormula latex={block.formula} displayMode />
                    </div>
                  )}

                  {block.bullets && (
                    <ul className="theory-bullets">
                      {block.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>
                          <RichMathText text={bullet} />
                        </li>
                      ))}
                    </ul>
                  )}

                  {block.table && (
                    <div className="theory-table-wrap">
                      <table className="theory-table">
                        <thead>
                          <tr>
                            {block.table.headers.map((h, hIdx) => (
                              <th key={hIdx}>
                                <RichMathText text={h} />
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {block.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx}>
                                  <RichMathText text={cell} />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {block.callout && (
                    <div className={`callout callout--${block.callout.kind}`}>
                      <span className="callout__icon" aria-hidden="true">
                        {block.callout.kind === 'warning' ? (
                          <AlertTriangle size={16} />
                        ) : (
                          <Lightbulb size={16} />
                        )}
                      </span>
                      <div className="callout__content">
                        <strong>
                          {block.callout.kind === 'warning'
                            ? strings.modalWarningLabel
                            : strings.modalTipLabel}
                          :{' '}
                        </strong>
                        <RichMathText text={block.callout.text} />
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          {/* 3. Worked Examples */}
          <section className="modal-section" aria-labelledby="section-examples">
            <div className="modal-section__head">
              <h3 id="section-examples" className="modal-section__title">
                <FileText size={18} className="modal-section__icon" aria-hidden="true" />
                {strings.modalExamplesTitle}
              </h3>
              <div className="examples-head-actions">
                <span className="examples-count-pill">
                  {strings.modalExampleOf(shownCount, topic.totalLectureExamples)}
                </span>
                {topic.examples.length >= 4 && (
                  <button
                    type="button"
                    className="examples-toggle-all"
                    onClick={handleToggleAll}
                  >
                    {allCollapsed ? strings.modalExpandAll : strings.modalCollapseAll}
                  </button>
                )}
              </div>
            </div>

            <div className="examples-list">
              {topic.examples.map((ex, exIdx) => {
                const isCollapsed = collapsedIds.has(ex.id);
                return (
                  <article key={ex.id} className="example-card">
                    <div className="example-card__header">
                      <span className="example-card__badge">
                        {strings.modalExampleLabel} {exIdx + 1}
                      </span>
                      <div className="example-card__meta">
                        <span className="example-card__source">
                          {strings.modalSourceLabel}: {ex.source}
                        </span>
                        <button
                          type="button"
                          className="example-toggle-btn"
                          aria-expanded={!isCollapsed}
                          onClick={() => toggleExample(ex.id)}
                        >
                          <span>
                            {isCollapsed
                              ? strings.modalShowSolution
                              : strings.modalHideSolution}
                          </span>
                          <ChevronDown
                            size={14}
                            className={`example-toggle-btn__icon${
                              isCollapsed ? ' example-toggle-btn__icon--collapsed' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>

                    <p className="example-card__problem">
                      <RichMathText text={ex.problem} />
                    </p>

                    <div className="formula-well formula-well--problem">
                      <MathFormula latex={ex.problemMath} displayMode />
                    </div>

                    {!isCollapsed && (
                      <>
                        <div className="example-steps">
                          {ex.steps.map((step, sIdx) => (
                            <div key={sIdx} className="example-step">
                              <div className="example-step__header">
                                <span className="example-step__num">{sIdx + 1}</span>
                                <span className="example-step__title">
                                  <RichMathText text={step.title} />
                                </span>
                              </div>
                              <p className="example-step__explanation">
                                <RichMathText text={step.explanation} />
                              </p>
                              {step.math && (
                                <div className="example-step__math">
                                  <MathFormula latex={step.math} displayMode />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>

                        <div className="example-answer">
                          <span className="example-answer__label">{strings.modalAnswerLabel}</span>
                          <div className="example-answer__math">
                            <MathFormula latex={ex.answerMath} displayMode />
                          </div>
                        </div>

                        {ex.note && (
                          <p className="example-card__note">
                            <RichMathText text={ex.note} />
                          </p>
                        )}
                      </>
                    )}
                  </article>
                );
              })}
            </div>

            <p className="examples-footer-note">
              {strings.modalMoreExamplesNote(remainingCount)}
            </p>
          </section>
        </div>

        {/* Footer navigation */}
        <footer className="modal-footer">
          <button
            type="button"
            className="modal-nav-btn"
            disabled={!prevTopic}
            onClick={() => prevTopic && onNavigate(prevTopic)}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span className="modal-nav-btn__text">
              <span className="modal-nav-btn__label">{strings.modalPrevTopic}</span>
              {prevTopic && (
                <span className="modal-nav-btn__title">
                  <RichMathText text={prevTopic.title} />
                </span>
              )}
            </span>
          </button>

          <button
            type="button"
            className="modal-back-btn"
            onClick={onClose}
          >
            {strings.modalBackToMap}
          </button>

          <button
            type="button"
            className="modal-nav-btn modal-nav-btn--next"
            disabled={!nextTopic}
            onClick={() => nextTopic && onNavigate(nextTopic)}
          >
            <span className="modal-nav-btn__text">
              <span className="modal-nav-btn__label">{strings.modalNextTopic}</span>
              {nextTopic && (
                <span className="modal-nav-btn__title">
                  <RichMathText text={nextTopic.title} />
                </span>
              )}
            </span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </footer>
      </div>
    </div>
  );
};
