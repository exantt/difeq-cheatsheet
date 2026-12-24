import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { Maximize2, Minus, Plus } from 'lucide-react';
import type { Branch, BranchId, Locale, Topic, UIStrings } from '../types/course';
import { TopicCard } from './TopicCard';

export interface FlowchartCanvasHandle {
  focusTopic: (topicId: string) => void;
  fitToView: () => void;
}

interface FlowchartCanvasProps {
  locale: Locale;
  branches: Branch[];
  topicsByBranch: Record<BranchId, Topic[]>;
  strings: UIStrings;
  activeTopicId: string | null;
  modalOpen: boolean;
  onSelectTopic: (topic: Topic) => void;
}

interface Transform {
  x: number;
  y: number;
  scale: number;
}

const MIN_SCALE = 0.22;
const MAX_SCALE = 2.2;
const DRAG_THRESHOLD_PX = 6;
const SMOOTHING_RATE = 20;
const COMMIT_DEBOUNCE_MS = 110;
const SCALE_EPS = 0.0005;
const POS_EPS = 0.2;

const SUPPORTS_CSS_ZOOM =
  typeof window !== 'undefined' &&
  typeof CSS !== 'undefined' &&
  typeof CSS.supports === 'function' &&
  CSS.supports('zoom', '1.5');

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export const FlowchartCanvas = forwardRef<FlowchartCanvasHandle, FlowchartCanvasProps>(
  ({ locale, branches, topicsByBranch, strings, activeTopicId, modalOpen, onSelectTopic }, ref) => {
    const stageRef = useRef<HTMLDivElement>(null);
    const viewportRef = useRef<HTMLDivElement>(null);
    const treeRef = useRef<HTMLDivElement>(null);
    const zoomReadoutRef = useRef<HTMLButtonElement>(null);

    // Keep all camera state in refs so pan/zoom triggers zero React re-renders
    const currentRef = useRef<Transform>({ x: 0, y: 80, scale: 0.8 });
    const targetRef = useRef<Transform>({ x: 0, y: 80, scale: 0.8 });
    const committedScaleRef = useRef<number>(SUPPORTS_CSS_ZOOM ? 0.8 : 1);

    const [isDragging, setIsDragging] = useState(false);
    const [highlightedId, setHighlightedId] = useState<string | null>(null);

    // Track active pointers for mouse drag, 1-finger pan, and 2-finger pinch zoom
    const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
    const dragOriginRef = useRef<{ x: number; y: number; moved: boolean } | null>(null);
    const suppressClickRef = useRef(false);
    const lastPinchRef = useRef<{ dist: number; midX: number; midY: number } | null>(null);

    const rafRef = useRef<number | null>(null);
    const lastFrameTimeRef = useRef<number>(0);
    const commitTimerRef = useRef<number | null>(null);
    const highlightTimerRef = useRef<number | null>(null);

    const updateReadout = useCallback((scale: number) => {
      if (zoomReadoutRef.current) {
        zoomReadoutRef.current.textContent = `${Math.round(scale * 100)}%`;
      }
    }, []);

    const clearCommitTimer = useCallback(() => {
      if (commitTimerRef.current !== null) {
        window.clearTimeout(commitTimerRef.current);
        commitTimerRef.current = null;
      }
    }, []);

    const stopAnimLoop = useCallback(() => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    }, []);

    // Fast GPU-composited transform: keeps CSS zoom frozen (zero layout reflows during motion)
    const applyLiveDomTransform = useCallback(
      (t: Transform) => {
        const viewport = viewportRef.current;
        if (!viewport) return;
        const baseScale = SUPPORTS_CSS_ZOOM ? committedScaleRef.current : 1;
        const gpuScale = t.scale / baseScale;
        viewport.style.transform = `translate3d(${t.x}px, ${t.y}px, 0) scale(${gpuScale})`;
        updateReadout(t.scale);
      },
      [updateReadout],
    );

    // Vector commit at rest: swaps GPU scale factor into native CSS zoom for crisp fonts & KaTeX
    const commitVectorZoom = useCallback(() => {
      clearCommitTimer();
      const viewport = viewportRef.current;
      const tree = treeRef.current;
      if (!viewport || !tree) return;

      const t = currentRef.current;
      if (SUPPORTS_CSS_ZOOM) {
        committedScaleRef.current = t.scale;
        tree.style.zoom = String(t.scale);
        viewport.style.transform = `translate(${Math.round(t.x)}px, ${Math.round(t.y)}px)`;
      } else {
        viewport.style.transform = `translate(${t.x}px, ${t.y}px) scale(${t.scale})`;
      }
      updateReadout(t.scale);
    }, [clearCommitTimer, updateReadout]);

    const scheduleVectorCommit = useCallback(() => {
      clearCommitTimer();
      commitTimerRef.current = window.setTimeout(() => {
        commitTimerRef.current = null;
        commitVectorZoom();
      }, COMMIT_DEBOUNCE_MS);
    }, [clearCommitTimer, commitVectorZoom]);

    const startAnimLoop = useCallback(() => {
      clearCommitTimer();
      if (rafRef.current !== null) return;
      lastFrameTimeRef.current = performance.now();

      const tick = (now: number) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTimeRef.current) / 1000));
        lastFrameTimeRef.current = now;

        const alpha = 1 - Math.exp(-SMOOTHING_RATE * dt);
        const curr = currentRef.current;
        const targ = targetRef.current;

        const nextX = curr.x + (targ.x - curr.x) * alpha;
        const nextY = curr.y + (targ.y - curr.y) * alpha;
        const nextScale = curr.scale + (targ.scale - curr.scale) * alpha;

        const converged =
          Math.abs(targ.scale - nextScale) < SCALE_EPS &&
          Math.abs(targ.x - nextX) < POS_EPS &&
          Math.abs(targ.y - nextY) < POS_EPS;

        if (converged) {
          currentRef.current = { x: targ.x, y: targ.y, scale: targ.scale };
          rafRef.current = null;
          commitVectorZoom();
          return;
        }

        currentRef.current = { x: nextX, y: nextY, scale: nextScale };
        applyLiveDomTransform(currentRef.current);
        rafRef.current = window.requestAnimationFrame(tick);
      };

      rafRef.current = window.requestAnimationFrame(tick);
    }, [applyLiveDomTransform, clearCommitTimer, commitVectorZoom]);

    const applyTransform = useCallback(
      (next: Transform, animate = false) => {
        const clamped: Transform = {
          x: next.x,
          y: next.y,
          scale: clamp(next.scale, MIN_SCALE, MAX_SCALE),
        };
        targetRef.current = clamped;

        if (!animate) {
          stopAnimLoop();
          currentRef.current = clamped;
          commitVectorZoom();
          return;
        }

        startAnimLoop();
      },
      [commitVectorZoom, startAnimLoop, stopAnimLoop],
    );

    const getUnscaledTreeSize = useCallback(() => {
      const tree = treeRef.current;
      if (!tree) return null;
      const rect = tree.getBoundingClientRect();
      const currScale = currentRef.current.scale || 1;
      const tw = rect.width / currScale;
      const th = rect.height / currScale;
      if (!tw || !th) return null;
      return { tw, th };
    }, []);

    const fitToView = useCallback(
      (animate = true) => {
        const stage = stageRef.current;
        const size = getUnscaledTreeSize();
        if (!stage || !size) return;

        const vw = stage.clientWidth;
        const { tw } = size;

        const topPadding = vw < 640 ? 122 : vw < 768 ? 84 : 88;
        const sidePadding = vw < 768 ? 20 : 48;

        if (vw < 768) {
          // On narrow mobile screens, start at a legible scale centered near the root node
          const scale = 0.62;
          const x = vw / 2 - (tw * scale) / 2;
          applyTransform({ x, y: topPadding, scale }, animate);
          return;
        }

        // Fit desktop width across all 5 columns anchored near the top for legible browsing
        const scaleX = (vw - sidePadding * 2) / tw;
        const scale = clamp(scaleX, 0.45, 0.85);

        const x = (vw - tw * scale) / 2;
        const y = topPadding;

        applyTransform({ x, y, scale }, animate);
      },
      [applyTransform, getUnscaledTreeSize],
    );

    const fitAllExact = useCallback(() => {
      const stage = stageRef.current;
      const size = getUnscaledTreeSize();
      if (!stage || !size) return;

      const vw = stage.clientWidth;
      const vh = stage.clientHeight;
      const { tw, th } = size;

      const topPadding = vw < 640 ? 122 : vw < 768 ? 80 : 92;
      const bottomPadding = 72;
      const sidePadding = vw < 768 ? 16 : 36;

      const scaleX = (vw - sidePadding * 2) / tw;
      const scaleY = (vh - topPadding - bottomPadding) / th;
      const scale = clamp(Math.min(scaleX, scaleY, 1), MIN_SCALE, 1);

      const x = (vw - tw * scale) / 2;
      const y = topPadding + Math.max(0, (vh - topPadding - bottomPadding - th * scale) / 2);
      applyTransform({ x, y, scale }, true);
    }, [applyTransform, getUnscaledTreeSize]);

    // Zoom targetRef around a screen point and smoothly animate toward it
    const zoomTargetAtPoint = useCallback(
      (factor: number, clientX: number, clientY: number) => {
        const stage = stageRef.current;
        if (!stage) return;
        const rect = stage.getBoundingClientRect();
        const px = clientX - rect.left;
        const py = clientY - rect.top;

        const base = targetRef.current;
        const nextScale = clamp(base.scale * factor, MIN_SCALE, MAX_SCALE);
        const ratio = nextScale / base.scale;

        targetRef.current = {
          x: px - (px - base.x) * ratio,
          y: py - (py - base.y) * ratio,
          scale: nextScale,
        };
        startAnimLoop();
      },
      [startAnimLoop],
    );

    const zoomCenter = useCallback(
      (factor: number) => {
        const stage = stageRef.current;
        if (!stage) return;
        const rect = stage.getBoundingClientRect();
        zoomTargetAtPoint(factor, rect.left + rect.width / 2, rect.top + rect.height / 2);
      },
      [zoomTargetAtPoint],
    );

    const resetZoom100 = useCallback(() => {
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      zoomTargetAtPoint(
        1 / targetRef.current.scale,
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
      );
    }, [zoomTargetAtPoint]);

    const focusTopic = useCallback(
      (topicId: string) => {
        const stage = stageRef.current;
        const tree = treeRef.current;
        const el = document.getElementById(`node-${topicId}`);
        if (!stage || !tree || !el) return;

        const treeRect = tree.getBoundingClientRect();
        const elRect = el.getBoundingClientRect();
        const currScale = currentRef.current.scale || 1;

        // Node center in unscaled tree coordinates
        const nodeCx = (elRect.left - treeRect.left + elRect.width / 2) / currScale;
        const nodeCy = (elRect.top - treeRect.top + elRect.height / 2) / currScale;

        const targetScale = stage.clientWidth < 768 ? 0.9 : 1;
        const nextX = stage.clientWidth / 2 - nodeCx * targetScale;
        const nextY = stage.clientHeight / 2 - nodeCy * targetScale;

        applyTransform({ x: nextX, y: nextY, scale: targetScale }, true);

        setHighlightedId(topicId);
        if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
        highlightTimerRef.current = window.setTimeout(() => setHighlightedId(null), 1600);
      },
      [applyTransform],
    );

    useImperativeHandle(
      ref,
      () => ({
        focusTopic,
        fitToView: fitAllExact,
      }),
      [focusTopic, fitAllExact],
    );

    // Initial fit once layout & fonts are ready
    useEffect(() => {
      const id = window.requestAnimationFrame(() => fitToView(false));
      const fontsPromise = document.fonts?.ready;
      if (fontsPromise) {
        fontsPromise.then(() => fitToView(false)).catch(() => {});
      }
      return () => window.cancelAnimationFrame(id);
    }, [fitToView]);

    // Cleanup timers & animations
    useEffect(() => {
      return () => {
        stopAnimLoop();
        clearCommitTimer();
        if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
      };
    }, [clearCommitTimer, stopAnimLoop]);

    // Desktop wheel & trackpad pinch zoom (non-passive so browser page doesn't scroll/zoom)
    useEffect(() => {
      const stage = stageRef.current;
      if (!stage) return;

      const handleWheel = (e: WheelEvent) => {
        e.preventDefault();
        // Normalize line-mode wheel deltas (Firefox) to pixel scale
        let dy = e.deltaY;
        if (e.deltaMode === 1) dy *= 16;
        else if (e.deltaMode === 2) dy *= window.innerHeight;

        const intensity = e.ctrlKey ? 0.01 : 0.0018;
        const factor = Math.exp(-dy * intensity);
        zoomTargetAtPoint(factor, e.clientX, e.clientY);
      };

      stage.addEventListener('wheel', handleWheel, { passive: false });
      return () => stage.removeEventListener('wheel', handleWheel);
    }, [zoomTargetAtPoint]);

    // Keyboard shortcuts when modal is closed and no input is focused
    useEffect(() => {
      const onKeyDown = (e: KeyboardEvent) => {
        if (modalOpen) return;
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;

        if (e.key === '+' || e.key === '=') {
          e.preventDefault();
          zoomCenter(1.22);
        } else if (e.key === '-' || e.key === '_') {
          e.preventDefault();
          zoomCenter(1 / 1.22);
        } else if (e.key === '0') {
          e.preventDefault();
          fitAllExact();
        }
      };

      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    }, [modalOpen, zoomCenter, fitAllExact]);

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;

      stopAnimLoop();
      clearCommitTimer();
      // Sync target to current live position so dragging grabs exactly where the user sees the canvas
      targetRef.current = { ...currentRef.current };

      pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointersRef.current.size === 1) {
        dragOriginRef.current = { x: e.clientX, y: e.clientY, moved: false };
        suppressClickRef.current = false;
        lastPinchRef.current = null;
      } else if (pointersRef.current.size === 2) {
        const pts = Array.from(pointersRef.current.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        const midX = (pts[0].x + pts[1].x) / 2;
        const midY = (pts[0].y + pts[1].y) / 2;
        lastPinchRef.current = { dist, midX, midY };
        suppressClickRef.current = true;
        setIsDragging(true);
      }
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!pointersRef.current.has(e.pointerId)) return;

      const prev = pointersRef.current.get(e.pointerId)!;
      pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointersRef.current.size === 2) {
        const pts = Array.from(pointersRef.current.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        const midX = (pts[0].x + pts[1].x) / 2;
        const midY = (pts[0].y + pts[1].y) / 2;

        if (lastPinchRef.current && lastPinchRef.current.dist > 0) {
          const factor = dist / lastPinchRef.current.dist;
          const dMidX = midX - lastPinchRef.current.midX;
          const dMidY = midY - lastPinchRef.current.midY;

          const stage = stageRef.current;
          if (stage) {
            const rect = stage.getBoundingClientRect();
            const px = midX - rect.left;
            const py = midY - rect.top;
            const curr = currentRef.current;
            const nextScale = clamp(curr.scale * factor, MIN_SCALE, MAX_SCALE);
            const ratio = nextScale / curr.scale;

            const next: Transform = {
              x: px - (px - (curr.x + dMidX)) * ratio,
              y: py - (py - (curr.y + dMidY)) * ratio,
              scale: nextScale,
            };
            currentRef.current = next;
            targetRef.current = next;
            applyLiveDomTransform(next);
          }
        }
        lastPinchRef.current = { dist, midX, midY };
        suppressClickRef.current = true;
        return;
      }

      if (pointersRef.current.size === 1 && dragOriginRef.current) {
        const dx = e.clientX - prev.x;
        const dy = e.clientY - prev.y;

        if (!dragOriginRef.current.moved) {
          const totalMoved = Math.hypot(
            e.clientX - dragOriginRef.current.x,
            e.clientY - dragOriginRef.current.y,
          );
          if (totalMoved > DRAG_THRESHOLD_PX) {
            dragOriginRef.current.moved = true;
            suppressClickRef.current = true;
            setIsDragging(true);
            stageRef.current?.setPointerCapture(e.pointerId);
          }
        }

        if (dragOriginRef.current.moved) {
          const curr = currentRef.current;
          const next: Transform = { x: curr.x + dx, y: curr.y + dy, scale: curr.scale };
          currentRef.current = next;
          targetRef.current = next;
          applyLiveDomTransform(next);
        }
      }
    };

    const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
      const wasPinching = pointersRef.current.size >= 2;
      pointersRef.current.delete(e.pointerId);

      if (pointersRef.current.size < 2) {
        lastPinchRef.current = null;
      }

      if (pointersRef.current.size === 0) {
        setIsDragging(false);
        const didMove = dragOriginRef.current?.moved ?? false;
        dragOriginRef.current = null;

        if (wasPinching) {
          scheduleVectorCommit();
        } else if (didMove) {
          commitVectorZoom();
        }

        if (suppressClickRef.current) {
          window.setTimeout(() => {
            suppressClickRef.current = false;
          }, 0);
        }
      }
    };

    const handleCardSelect = useCallback(
      (topic: Topic) => {
        if (suppressClickRef.current) return;
        onSelectTopic(topic);
      },
      [onSelectTopic],
    );

    return (
      <div
        ref={stageRef}
        className={`canvas-stage${isDragging ? ' canvas-stage--dragging' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUpOrCancel}
        onPointerCancel={handlePointerUpOrCancel}
        role="region"
        aria-label={strings.rootNodeTitle}
      >
        <div
          ref={viewportRef}
          className="canvas-viewport"
          style={{
            transform: SUPPORTS_CSS_ZOOM
              ? `translate(${Math.round(currentRef.current.x)}px, ${Math.round(currentRef.current.y)}px)`
              : `translate(${currentRef.current.x}px, ${currentRef.current.y}px) scale(${currentRef.current.scale})`,
          }}
        >
          <div
            ref={treeRef}
            className="flowchart-tree"
            style={SUPPORTS_CSS_ZOOM ? { zoom: currentRef.current.scale } : undefined}
          >
            {/* Root node matching the user's sketch */}
            <div className="flowchart-root">
              <div className="root-node">
                <h1 className="root-node__title">{strings.rootNodeTitle}</h1>
                <p className="root-node__subtitle">{strings.rootNodeSubtitle}</p>
              </div>
              <div className="root-stem" aria-hidden="true" />
            </div>

            {/* Orthogonal branch columns */}
            <div className="flowchart-branches">
              {branches.map((branch) => {
                const branchTopics = topicsByBranch[branch.id] ?? [];
                return (
                  <section
                    key={branch.id}
                    className="branch-col"
                    style={{ '--branch-accent': branch.accentColor } as React.CSSProperties}
                    aria-label={branch.title}
                  >
                    <div className="branch-connector-top" aria-hidden="true" />
                    <div className="branch-header">
                      <span className="branch-header__bar" aria-hidden="true" />
                      <div className="branch-header__body">
                        <div className="branch-header__meta">
                          <span>{branch.lectureRange}</span>
                          <span>·</span>
                          <span>{strings.branchTopicsCount(branchTopics.length)}</span>
                        </div>
                        <h2 className="branch-header__title">{branch.title}</h2>
                        {locale !== 'en' &&
                          branch.subtitleEn.toLowerCase() !== branch.title.toLowerCase() && (
                            <span className="branch-header__subtitle">{branch.subtitleEn}</span>
                          )}
                      </div>
                    </div>

                    <div className="branch-spine">
                      {branchTopics.map((topic) => (
                        <div key={topic.id} className="branch-item">
                          <TopicCard
                            topic={topic}
                            accentColor={branch.accentColor}
                            strings={strings}
                            showSubtitle={locale !== 'en'}
                            highlighted={activeTopicId === topic.id || highlightedId === topic.id}
                            onSelect={handleCardSelect}
                          />
                        </div>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </div>

        {/* Floating zoom controls */}
        <div className="zoom-controls" role="toolbar" aria-label={strings.zoomControlsAria}>
          <button
            type="button"
            className="zoom-btn"
            aria-label={strings.zoomOut}
            title={strings.zoomOut}
            onClick={() => zoomCenter(1 / 1.22)}
          >
            <Minus size={16} />
          </button>

          <button
            ref={zoomReadoutRef}
            type="button"
            className="zoom-readout"
            aria-label={strings.zoomReset}
            title={strings.zoomReset}
            onClick={resetZoom100}
          >
            {Math.round(currentRef.current.scale * 100)}%
          </button>

          <button
            type="button"
            className="zoom-btn"
            aria-label={strings.zoomIn}
            title={strings.zoomIn}
            onClick={() => zoomCenter(1.22)}
          >
            <Plus size={16} />
          </button>

          <span className="zoom-divider" aria-hidden="true" />

          <button
            type="button"
            className="zoom-btn zoom-btn--fit"
            aria-label={strings.fitToView}
            title={strings.fitToView}
            onClick={fitAllExact}
          >
            <Maximize2 size={14} />
            <span className="zoom-btn__text">{strings.fitToView}</span>
          </button>
        </div>
      </div>
    );
  },
);

FlowchartCanvas.displayName = 'FlowchartCanvas';
