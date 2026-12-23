import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ElementType } from 'react';
import { baselineShift, forgetLetters, typeset, type Setting } from '../lib/typeset';

const FACE = '"Hedvig Letters Serif"';
/** The same list as --font-display in tokens.css: if the font never arrives, the letters that did are measured. */
const FAMILY = `${FACE}, Georgia, serif`;
const TRACKING = -0.028;
/** The size is measured, so the letters have to be here first. */
const fontReady = document.fonts.load(`100px ${FACE}`).then(
  (faces) => faces.length > 0,
  () => false,
);

interface QuestionProps {
  text: string;
  as?: ElementType;
  id?: string;
  className?: string;
  hidden?: boolean;
  /** Never larger than this many px. */
  max?: number;
}

/**
 * One question, set as large as its frame allows (src/lib/typeset.ts). The frame's CSS gives it a width and a
 * height; the text stays one readable sentence for screen readers and search engines.
 */
export function Question({ text, as: Tag = 'p', id, className = '', hidden, max }: QuestionProps) {
  const ref = useRef<HTMLElement>(null);
  /** 0 = wait for the font, 1 = it is late, set in the fallback for now, 2 = the font is here. */
  const [ready, setReady] = useState(0);
  const [box, setBox] = useState<{ width: number; height: number } | null>(null);

  useEffect(() => {
    let alive = true;
    const late = window.setTimeout(() => alive && setReady((was) => was || 1), 1500);
    void fontReady.then((came) => {
      if (came) forgetLetters();
      if (alive) setReady(came ? 2 : 1);
    });
    return () => {
      alive = false;
      window.clearTimeout(late);
    };
  }, []);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => setBox((was) => (was && Math.abs(was.width - el.clientWidth) < 1 && Math.abs(was.height - el.clientHeight) < 1 ? was : { width: el.clientWidth, height: el.clientHeight }));
    read();
    const watch = new ResizeObserver(read);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  const set: Setting | null = useMemo(() => (ready && box ? typeset(text, box, FAMILY, TRACKING, max) : null), [ready, box, text, max]);
  const shift = set ? baselineShift(FAMILY) : 0;
  return (
    <Tag ref={ref} id={id} className={`question ${className}`} data-set={set ? 'true' : 'false'} aria-hidden={hidden || undefined} style={set ? { fontSize: `${set.size.toFixed(2)}px`, letterSpacing: `${TRACKING}em` } : undefined}>
      {set
        ? set.lines.map((line, i) => (
            <span className="question__line" key={`${i}-${line.text}`} style={{ left: `${line.x.toFixed(4)}em`, top: `${(line.y - shift).toFixed(4)}em` }}>
              {line.text}{' '}
            </span>
          ))
        : text}
    </Tag>
  );
}
