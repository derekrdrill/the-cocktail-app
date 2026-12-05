'use client';

import { useState, useRef, useEffect } from 'react';

type TooltipProps = {
  children: React.ReactNode;
  title?: string;
  content: React.ReactNode;
};

export function Tooltip({ children, title, content }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  // Handle click outside to close tooltip
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        tooltipRef.current &&
        !tooltipRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setIsVisible(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className='inline-block sm:relative'>
      <div ref={triggerRef} onClick={() => setIsVisible(!isVisible)} className='cursor-pointer'>
        {children}
      </div>
      {isVisible && (
        <div
          ref={tooltipRef}
          className='absolute inset-x-0 z-50 bg-ink-800 border border-white/10 text-white px-3 py-2 rounded-xl shadow-2xl text-sm sm:inset-x-auto sm:left-1/2 sm:w-max sm:min-w-[200px] sm:max-w-[300px] sm:-translate-x-1/2'
          style={{ top: 'calc(100% + 8px)' }}
        >
          <div className='absolute -top-1 left-1/2 hidden w-2 h-2 -translate-x-1/2 rotate-45 bg-ink-800 border-l border-t border-white/10 sm:block' />
          {title && <div className='font-semibold mb-1'>{title}</div>}
          <div className='whitespace-normal'>{content}</div>
        </div>
      )}
    </div>
  );
}
