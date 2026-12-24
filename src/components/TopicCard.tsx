import React from 'react';
import { ChevronRight } from 'lucide-react';
import type { Topic, UIStrings } from '../types/course';
import { MathFormula, RichMathText } from './MathText';

interface TopicCardProps {
  topic: Topic;
  accentColor: string;
  strings: UIStrings;
  showSubtitle?: boolean;
  highlighted?: boolean;
  onSelect: (topic: Topic) => void;
}

export const TopicCard: React.FC<TopicCardProps> = React.memo(
  ({ topic, accentColor, strings, showSubtitle = true, highlighted = false, onSelect }) => {
    return (
      <button
        type="button"
        id={`node-${topic.id}`}
        className={`topic-card${highlighted ? ' topic-card--highlighted' : ''}`}
        style={{ '--branch-accent': accentColor } as React.CSSProperties}
        onClick={() => onSelect(topic)}
        aria-label={`${topic.title} — ${strings.cardOpenHint}`}
      >
        <div className="topic-card__header">
          <div className="topic-card__titles">
            <span className="topic-card__title">
              <RichMathText text={topic.title} />
            </span>
            {showSubtitle && topic.titleEn.toLowerCase() !== topic.title.toLowerCase() && (
              <span className="topic-card__subtitle">{topic.titleEn}</span>
            )}
          </div>
          <span className="topic-card__chevron" aria-hidden="true">
            <ChevronRight size={15} />
          </span>
        </div>

        <div className="topic-card__field topic-card__field--general">
          <span className="topic-card__label">{strings.cardGeneralForm}</span>
          <div className="topic-card__math">
            <MathFormula latex={topic.generalFormLatex} />
          </div>
        </div>

        <div className="topic-card__field topic-card__field--example">
          <span className="topic-card__label">{strings.cardExample}</span>
          <div className="topic-card__math">
            <MathFormula latex={topic.previewExampleLatex} />
          </div>
        </div>
      </button>
    );
  },
);

TopicCard.displayName = 'TopicCard';
