import React, { useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathFormulaProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export const MathFormula: React.FC<MathFormulaProps> = ({
  latex,
  displayMode = false,
  className = '',
}) => {
  const html = useMemo(
    () =>
      katex.renderToString(latex, {
        displayMode,
        throwOnError: false,
        strict: false,
      }),
    [latex, displayMode],
  );

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

interface Segment {
  kind: 'text' | 'inline-math' | 'display-math';
  value: string;
  bold?: boolean;
  italic?: boolean;
}

/**
 * Parses prose containing **bold**, *italic*, $$display math$$, and $inline math$.
 * Tracks bold/italic flags while scanning so math can live inside **...** or *...*.
 */
function parseRichMath(input: string): Segment[] {
  const segments: Segment[] = [];
  let i = 0;
  let buffer = '';
  let bold = false;
  let italic = false;

  const flushText = () => {
    if (buffer.length > 0) {
      segments.push({ kind: 'text', value: buffer, bold, italic });
      buffer = '';
    }
  };

  while (i < input.length) {
    // Handle escaped dollar or asterisk
    if (input[i] === '\\' && (input[i + 1] === '$' || input[i + 1] === '*')) {
      buffer += input[i + 1];
      i += 2;
      continue;
    }

    // Handle display math $$...$$
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        flushText();
        segments.push({
          kind: 'display-math',
          value: input.slice(i + 2, end).trim(),
          bold,
          italic,
        });
        i = end + 2;
        continue;
      }
    }

    // Handle inline math $...$
    if (input[i] === '$') {
      const end = input.indexOf('$', i + 1);
      if (end !== -1) {
        flushText();
        segments.push({
          kind: 'inline-math',
          value: input.slice(i + 1, end).trim(),
          bold,
          italic,
        });
        i = end + 1;
        continue;
      }
    }

    // Toggle **bold** only when closing delimiter exists ahead (or when closing)
    if (input[i] === '*' && input[i + 1] === '*') {
      if (bold || input.indexOf('**', i + 2) !== -1) {
        flushText();
        bold = !bold;
        i += 2;
        continue;
      }
    }

    // Toggle *italic* only when closing single * exists ahead (or when closing)
    if (input[i] === '*') {
      if (italic || input.indexOf('*', i + 1) !== -1) {
        flushText();
        italic = !italic;
        i += 1;
        continue;
      }
    }

    buffer += input[i];
    i += 1;
  }

  flushText();
  return segments;
}

interface RichMathTextProps {
  text: string;
  className?: string;
}

export const RichMathText: React.FC<RichMathTextProps> = ({ text, className = '' }) => {
  const segments = useMemo(() => parseRichMath(text), [text]);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        let content: React.ReactNode =
          seg.kind === 'display-math' ? (
            <span className="rich-display-math">
              <MathFormula latex={seg.value} displayMode />
            </span>
          ) : seg.kind === 'inline-math' ? (
            <MathFormula latex={seg.value} />
          ) : (
            seg.value
          );

        if (seg.italic && seg.kind !== 'display-math') {
          content = <em>{content}</em>;
        }
        if (seg.bold && seg.kind !== 'display-math') {
          content = <strong>{content}</strong>;
        }
        return <React.Fragment key={idx}>{content}</React.Fragment>;
      })}
    </span>
  );
};
