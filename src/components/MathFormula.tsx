import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import katex from 'katex';

interface MathFormulaProps {
  latex: string;
  block?: boolean;
  fit?: boolean;
  align?: 'center' | 'left' | 'right';
  className?: string;
}

const MIN_FIT_SCALE = 0.6;

/**
 * Renders LaTeX safely with KaTeX.
 * When `block` or `fit` is enabled, automatically scales wide formulas down cleanly
 * so they remain 100% readable inside narrow mobile containers without horizontal page scroll.
 */
export const MathFormula: React.FC<MathFormulaProps> = ({
  latex,
  block = false,
  fit = false,
  align = 'center',
  className = '',
}) => {
  const shouldFit = block || fit;
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);
  const [fitState, setFitState] = useState<{ scale: number; height: number | null; needsScroll: boolean }>({
    scale: 1,
    height: null,
    needsScroll: false,
  });

  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: block,
        throwOnError: false,
        strict: false,
        trust: false,
      });
    } catch {
      return '';
    }
  }, [latex, block]);

  useLayoutEffect(() => {
    if (!shouldFit || !html) return;
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner) return;

    const measure = () => {
      const availableWidth = container.clientWidth;
      // offsetWidth / offsetHeight reflect untransformed layout size
      const naturalWidth = inner.offsetWidth;
      const naturalHeight = inner.offsetHeight;

      if (!availableWidth || !naturalWidth || !naturalHeight) return;

      if (naturalWidth <= availableWidth) {
        setFitState((prev) =>
          prev.scale === 1 && prev.height === null && !prev.needsScroll
            ? prev
            : { scale: 1, height: null, needsScroll: false }
        );
        return;
      }

      const rawScale = availableWidth / naturalWidth;
      const clampedScale = Math.max(MIN_FIT_SCALE, rawScale);
      const nextHeight = Math.ceil(naturalHeight * clampedScale);
      const needsScroll = rawScale < MIN_FIT_SCALE;

      setFitState((prev) => {
        if (
          Math.abs(prev.scale - clampedScale) < 0.005 &&
          prev.height === nextHeight &&
          prev.needsScroll === needsScroll
        ) {
          return prev;
        }
        return {
          scale: clampedScale,
          height: nextHeight,
          needsScroll,
        };
      });
    };

    measure();

    let lastWidth = container.clientWidth;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.round(entry.contentRect.width);
        if (w !== lastWidth) {
          lastWidth = w;
          measure();
        }
      }
    });
    observer.observe(container);

    return () => observer.disconnect();
  }, [shouldFit, html]);

  if (!html) {
    return (
      <span className={`font-mono text-sm break-words ${className}`}>
        {latex}
      </span>
    );
  }

  if (!shouldFit) {
    return (
      <span
        className={className}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  const justifyClass =
    fitState.needsScroll
      ? 'justify-start overflow-x-auto'
      : align === 'left'
      ? 'justify-start overflow-hidden'
      : align === 'right'
      ? 'justify-end overflow-hidden'
      : 'justify-center overflow-hidden';

  const origin =
    fitState.needsScroll || align === 'left'
      ? 'left center'
      : align === 'right'
      ? 'right center'
      : 'center center';

  return (
    <div
      ref={containerRef}
      className={`w-full max-w-full min-w-0 flex items-center ${justifyClass} ${className}`}
      style={fitState.height !== null ? { height: `${fitState.height}px` } : undefined}
    >
      <span
        ref={innerRef}
        className="inline-block w-max max-w-none shrink-0"
        style={
          fitState.scale < 1
            ? {
                transform: `scale(${fitState.scale})`,
                transformOrigin: origin,
              }
            : undefined
        }
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
};

interface FormulaBoxProps {
  latex: string;
  variant?: 'card' | 'hero' | 'compact';
  onClick?: () => void;
  className?: string;
}

/**
 * Harmonized formula display container shared across Home, Categories, Search,
 * Favorites, Practice, Tools, Modal, and Admin previews.
 */
export const FormulaBox: React.FC<FormulaBoxProps> = ({
  latex,
  variant = 'card',
  onClick,
  className = '',
}) => {
  const variantClasses =
    variant === 'hero'
      ? 'katex-formula-hero rounded-2xl border border-[#138A45]/20 bg-[#F1F8F3] px-4 sm:px-6 py-5 sm:py-6'
      : variant === 'compact'
      ? 'katex-formula-card rounded-xl border border-[#138A45]/15 bg-[#F1F8F3] px-3 py-2.5'
      : 'katex-formula-card rounded-xl border border-[#138A45]/15 bg-[#F1F8F3] px-3.5 sm:px-4 py-3.5 sm:py-4';

  const interactiveClasses = onClick
    ? 'hover:border-[#138A45]/35 hover:bg-[#A5D6A7]/25 transition-colors cursor-pointer'
    : '';

  const content = (
    <MathFormula latex={latex} block className="text-[#172B20]" />
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`block w-full max-w-full min-w-0 text-center ${variantClasses} ${interactiveClasses} ${className}`}
      >
        {content}
      </button>
    );
  }

  return (
    <div
      className={`w-full max-w-full min-w-0 text-center ${variantClasses} ${className}`}
    >
      {content}
    </div>
  );
};

interface RichMathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders French prose containing inline `$...$` LaTeX fragments cleanly via KaTeX,
 * allowing natural line wrapping so expressions never overflow narrow viewports.
 */
export const RichMathText: React.FC<RichMathTextProps> = ({ text, className = '' }) => {
  const segments = useMemo(() => {
    const parts: Array<{ type: 'text' | 'math'; value: string }> = [];
    const regex = /\$([^$]+)\$/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push({ type: 'text', value: text.slice(lastIndex, match.index) });
      }
      parts.push({ type: 'math', value: match[1] });
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push({ type: 'text', value: text.slice(lastIndex) });
    }
    return parts;
  }, [text]);

  return (
    <span className={`katex-inline-prose break-words ${className}`}>
      {segments.map((seg, idx) =>
        seg.type === 'math' ? (
          <MathFormula key={idx} latex={seg.value} className="mx-0.5 inline align-baseline" />
        ) : (
          <React.Fragment key={idx}>{seg.value}</React.Fragment>
        )
      )}
    </span>
  );
};
