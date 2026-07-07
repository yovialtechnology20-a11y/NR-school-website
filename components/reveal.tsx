'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type RevealAnimation = 'fade-in-up' | 'slide-in-left' | 'slide-in-right' | 'scale-in';

type RevealTag = 'div' | 'section' | 'article' | 'li' | 'span';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  animation?: RevealAnimation;
  as?: RevealTag;
}

const animationClasses: Record<RevealAnimation, { hidden: string; visible: string }> = {
  'fade-in-up': {
    hidden: 'opacity-0 translate-y-8',
    visible: 'opacity-100 translate-y-0',
  },
  'slide-in-left': {
    hidden: 'opacity-0 -translate-x-8',
    visible: 'opacity-100 translate-x-0',
  },
  'slide-in-right': {
    hidden: 'opacity-0 translate-x-8',
    visible: 'opacity-100 translate-x-0',
  },
  'scale-in': {
    hidden: 'opacity-0 scale-95',
    visible: 'opacity-100 scale-100',
  },
};

export function Reveal({
  children,
  className,
  delay = 0,
  animation = 'fade-in-up',
  as: Tag = 'div',
}: RevealProps) {
  const nodeRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = nodeRef.current;
    if (!node) return;

    // Respect reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const anim = animationClasses[animation];

  const setRef = (node: HTMLElement | null) => {
    nodeRef.current = node;
  };

  return (
    <Tag
      ref={setRef}
      className={cn(
        'transition-all duration-700 ease-out will-change-transform',
        isVisible ? anim.visible : anim.hidden,
        className
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
