import { useEffect, useRef, useState, type ReactNode } from 'react';

export type RevealVariant = 'up' | 'left' | 'right' | 'scale' | 'fade' | 'rule';

interface RevealProps {
  children?: ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'li' | 'p' | 'h2' | 'h3';
}

export function Reveal({
  children,
  variant = 'up',
  delayMs = 0,
  className = '',
  as = 'div',
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Immediately show if user prefers reduced motion
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    // Also show immediately if already intersecting or above fold on mount
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const revealIfPastOrVisible = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.98) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfPastOrVisible()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setVisible(true);
            observer.disconnect();
            window.removeEventListener('scroll', onScroll);
          }
        }
      },
      {
        rootMargin: '0px 0px -32px 0px',
        threshold: 0.04,
      }
    );

    const onScroll = () => {
      if (revealIfPastOrVisible()) {
        observer.disconnect();
        window.removeEventListener('scroll', onScroll);
      }
    };

    observer.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const Tag = as as unknown as React.ElementType;

  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      data-visible={visible ? 'true' : 'false'}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`pi-reveal ${className}`}
    >
      {children}
    </Tag>
  );
}
