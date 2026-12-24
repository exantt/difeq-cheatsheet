import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { Branch, Locale, Topic, UIStrings } from '../types/course';
import { LOCALES } from '../i18n';
import { RichMathText } from './MathText';

interface TopBarProps {
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  strings: UIStrings;
  topics: Topic[];
  branches: Branch[];
  onSelectTopic: (topic: Topic) => void;
  searchInputRef: React.RefObject<HTMLInputElement>;
}

export const TopBar: React.FC<TopBarProps> = ({
  locale,
  onChangeLocale,
  strings,
  topics,
  branches,
  onSelectTopic,
  searchInputRef,
}) => {
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  const searchWrapRef = useRef<HTMLDivElement>(null);

  const branchMap = useMemo(
    () => new Map(branches.map((b) => [b.id, b])),
    [branches],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return topics;
    return topics.filter((t) => {
      const branch = branchMap.get(t.branchId);
      return (
        t.title.toLowerCase().includes(q) ||
        t.titleEn.toLowerCase().includes(q) ||
        t.shortHint.toLowerCase().includes(q) ||
        (branch?.title.toLowerCase().includes(q) ?? false) ||
        (branch?.subtitleEn.toLowerCase().includes(q) ?? false)
      );
    });
  }, [query, topics, branchMap]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handlePick = (topic: Topic) => {
    onSelectTopic(topic);
    setSearchOpen(false);
    setQuery('');
    searchInputRef.current?.blur();
  };

  return (
    <header className="topbar" role="banner">
      <div className="topbar__brand">
        <div className="topbar__brand-mark" aria-hidden="true">
          ∫
        </div>
        <div className="topbar__brand-text">
          <span className="topbar__title">{strings.appTitle}</span>
          <span className="topbar__hint">{strings.navHint}</span>
        </div>
      </div>

      <div className="topbar__actions">
        <div className="search-box" ref={searchWrapRef}>
          <Search size={15} className="search-box__icon" aria-hidden="true" />
          <input
            ref={searchInputRef}
            type="text"
            className="search-box__input"
            value={query}
            placeholder={strings.searchPlaceholder}
            aria-label={strings.searchPlaceholder}
            onFocus={() => setSearchOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setSearchOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setSearchOpen(false);
                searchInputRef.current?.blur();
              }
              if (e.key === 'Enter' && filtered.length > 0) {
                handlePick(filtered[0]);
              }
            }}
          />
          {query && (
            <button
              type="button"
              className="search-box__clear"
              aria-label={strings.searchClearAria}
              onClick={() => {
                setQuery('');
                searchInputRef.current?.focus();
              }}
            >
              <X size={14} />
            </button>
          )}

          {searchOpen && (
            <div className="search-dropdown" role="listbox" aria-label={strings.searchPlaceholder}>
              {filtered.length === 0 ? (
                <div className="search-dropdown__empty">{strings.searchEmpty}</div>
              ) : (
                filtered.slice(0, 10).map((topic) => {
                  const branch = branchMap.get(topic.branchId);
                  const showSubtitle =
                    locale !== 'en' &&
                    topic.titleEn.toLowerCase() !== topic.title.toLowerCase();
                  const meta = showSubtitle
                    ? `${topic.titleEn} · ${branch?.lectureRange ?? ''}`
                    : (branch?.lectureRange ?? '');
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      className="search-dropdown__item"
                      role="option"
                      aria-selected={false}
                      onClick={() => handlePick(topic)}
                    >
                      <span
                        className="search-dropdown__dot"
                        style={{ backgroundColor: branch?.accentColor ?? '#0F766E' }}
                        aria-hidden="true"
                      />
                      <span className="search-dropdown__item-text">
                        <span className="search-dropdown__item-title">
                          <RichMathText text={topic.title} />
                        </span>
                        <span className="search-dropdown__item-meta">{meta}</span>
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          )}
        </div>

        <div
          className="lang-segmented"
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
                className={`lang-segmented__btn${isActive ? ' lang-segmented__btn--active' : ''}`}
                onClick={() => {
                  if (!isActive) onChangeLocale(loc.code);
                }}
              >
                {loc.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
