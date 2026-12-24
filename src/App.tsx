import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { enCourseData, loadCourseData, VALID_TOPIC_IDS } from './data';
import { getInitialLocale, getStrings, saveLocale } from './i18n';
import type { CourseData, Locale, Topic } from './types/course';
import { FlowchartCanvas, type FlowchartCanvasHandle } from './components/FlowchartCanvas';
import { TopBar } from './components/TopBar';
import { TheoryModal } from './components/TheoryModal';

const HASH_PREFIX = '#topic/';

function readTopicIdFromHash(): string | null {
  const hash = window.location.hash;
  if (hash.startsWith(HASH_PREFIX)) {
    const id = decodeURIComponent(hash.slice(HASH_PREFIX.length));
    return VALID_TOPIC_IDS.has(id) ? id : null;
  }
  return null;
}

export const App: React.FC = () => {
  const [locale, setLocale] = useState<Locale>(() => getInitialLocale());
  const [courseData, setCourseData] = useState<CourseData>(enCourseData);
  const strings = useMemo(() => getStrings(locale), [locale]);

  const canvasRef = useRef<FlowchartCanvasHandle>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [activeTopicId, setActiveTopicId] = useState<string | null>(() => readTopicIdFromHash());

  // Persist locale, update document metadata, and lazy-load localized course data
  useEffect(() => {
    saveLocale(locale);
    document.documentElement.lang = locale;
    document.title = strings.pageTitle;

    let cancelled = false;
    loadCourseData(locale).then((data) => {
      if (!cancelled) {
        setCourseData(data);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [locale, strings.pageTitle]);

  const activeTopic = useMemo(
    () => (activeTopicId ? courseData.topics.find((t) => t.id === activeTopicId) ?? null : null),
    [activeTopicId, courseData.topics],
  );

  const activeBranch = useMemo(
    () => (activeTopic ? courseData.branches.find((b) => b.id === activeTopic.branchId) : undefined),
    [activeTopic, courseData.branches],
  );

  const { prevTopic, nextTopic } = useMemo(() => {
    if (!activeTopic) return { prevTopic: undefined, nextTopic: undefined };
    const idx = courseData.topics.findIndex((t) => t.id === activeTopic.id);
    return {
      prevTopic: idx > 0 ? courseData.topics[idx - 1] : undefined,
      nextTopic: idx >= 0 && idx < courseData.topics.length - 1 ? courseData.topics[idx + 1] : undefined,
    };
  }, [activeTopic, courseData.topics]);

  // Sync URL hash <-> modal state for deep links and browser Back button
  useEffect(() => {
    const onHashChange = () => {
      setActiveTopicId(readTopicIdFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openTopic = useCallback((topic: Topic) => {
    setActiveTopicId(topic.id);
    const nextHash = `${HASH_PREFIX}${encodeURIComponent(topic.id)}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  }, []);

  const closeTopic = useCallback(() => {
    setActiveTopicId(null);
    if (window.location.hash.startsWith(HASH_PREFIX)) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  const handleSearchSelect = useCallback(
    (topic: Topic) => {
      canvasRef.current?.focusTopic(topic.id);
      openTopic(topic);
    },
    [openTopic],
  );

  return (
    <div className="app-shell">
      <TopBar
        locale={locale}
        onChangeLocale={setLocale}
        strings={strings}
        topics={courseData.topics}
        branches={courseData.branches}
        onSelectTopic={handleSearchSelect}
        searchInputRef={searchInputRef}
      />

      <FlowchartCanvas
        ref={canvasRef}
        locale={locale}
        branches={courseData.branches}
        topicsByBranch={courseData.topicsByBranch}
        strings={strings}
        activeTopicId={activeTopicId}
        modalOpen={Boolean(activeTopic)}
        onSelectTopic={openTopic}
      />

      <TheoryModal
        locale={locale}
        onChangeLocale={setLocale}
        topic={activeTopic}
        branch={activeBranch}
        prevTopic={prevTopic}
        nextTopic={nextTopic}
        strings={strings}
        onClose={closeTopic}
        onNavigate={openTopic}
      />
    </div>
  );
};

export default App;
