import React, { useEffect, useRef } from 'react';
import { CharState } from '../hooks/useTyping';

interface TypingBoxProps {
  text: string;
  charStates: CharState[];
  currentIndex: number;
}

export function TypingBox({ text, charStates, currentIndex }: TypingBoxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (cursorRef.current && containerRef.current) {
      const container = containerRef.current;
      const cursor = cursorRef.current;

      const cursorTop = cursor.offsetTop;
      const containerTop = container.scrollTop;
      const containerHeight = container.clientHeight;

      if (cursorTop < containerTop || cursorTop > containerTop + containerHeight - 60) {
        container.scrollTo({
          top: Math.max(0, cursorTop - containerHeight / 2),
          behavior: 'smooth'
        });
      }
    }
  }, [currentIndex]);

  return (
    <div
      ref={containerRef}
      className="cyber-card p-6 rounded-lg text-2xl leading-relaxed h-[300px] overflow-y-auto font-mono break-words"
      style={{ whiteSpace: 'pre-wrap' }}
    >
      {text.split('').map((char, i) => {
        let colorClass = 'text-gray-500 opacity-50'; // pending
        if (charStates[i] === 'correct') colorClass = 'text-green-400';
        else if (charStates[i] === 'incorrect') colorClass = 'text-red-500 underline decoration-red-500/50';

        const isCurrent = i === currentIndex;

        return (
          <span key={i} className="relative inline-block">
            {isCurrent && (
              <span
                ref={cursorRef}
                className="absolute left-0 -translate-x-1/2 w-[2px] h-[1.2em] bg-cyan-400 cursor-blink z-10"
                style={{ top: '0.1em', boxShadow: '0 0 8px #00d4ff' }}
              />
            )}
            <span className={colorClass}>{char}</span>
          </span>
        );
      })}
      {currentIndex === text.length && (
        <span
          ref={cursorRef}
          className="inline-block w-[2px] h-[1.2em] bg-cyan-400 cursor-blink ml-1 align-middle"
          style={{ boxShadow: '0 0 8px #00d4ff' }}
        />
      )}
    </div>
  );
}
