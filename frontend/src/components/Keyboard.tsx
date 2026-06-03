import React from 'react';

const ROW1 = ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'Backspace'];
const ROW2 = ['Tab', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'];
const ROW3 = ['Caps', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'", 'Enter'];
const ROW4 = ['Shift', 'z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/', 'ShiftRight'];
const ROW5 = ['Space'];

interface KeyboardProps {
  nextKey: string | null;
  errorMap?: Record<string, number>;
}

export function Keyboard({ nextKey, errorMap = {} }: KeyboardProps) {

  const getFingerColor = (key: string) => {
    const k = key.toLowerCase();
    if (['1','q','a','z','0','p',';','/','-','[',"'",'=',']',"\\"].includes(k)) return 'border-pink-500/30';
    if (['2','w','s','x','9','o','l','.'].includes(k)) return 'border-orange-500/30';
    if (['3','e','d','c','8','i','k',','].includes(k)) return 'border-yellow-500/30';
    if (['4','r','f','v','5','t','g','b','6','y','h','n','7','u','j','m'].includes(k)) return 'border-cyan-500/30';
    return 'border-gray-700'; // Default/thumbs
  };

  const renderKey = (keyLabel: string, actualKey: string, flex: string = 'flex-1') => {
    const k = actualKey.toLowerCase();
    const target = nextKey?.toLowerCase();

    // Normalize target mapping for space and special keys
    let normTarget = target;
    if (target === ' ') normTarget = 'space';

    const isTarget = k === normTarget;

    const errors = errorMap[actualKey] || 0;
    const maxErrors = Math.max(1, ...Object.values(errorMap));
    const errorRatio = Math.min(1, errors / maxErrors);

    const baseClass = `flex justify-center items-center h-10 md:h-12 border rounded text-xs md:text-sm transition-all duration-150 uppercase bg-[#1a1a2e]`;
    const fingerClass = getFingerColor(k);

    let activeClass = isTarget
      ? `border-cyan-400 text-cyan-400 shadow-[0_0_15px_rgba(0,212,255,0.6)] scale-105 z-10 font-bold`
      : `text-gray-400 ${fingerClass}`;

    // Apply red tint if errors exist
    let style = {};
    if (!isTarget && errors > 0) {
      style = { backgroundColor: `rgba(255, 45, 85, ${errorRatio * 0.5})`, borderColor: `rgba(255, 45, 85, ${0.3 + errorRatio * 0.7})` };
    }

    return (
      <div key={actualKey} className={`${baseClass} ${activeClass} ${flex} mx-[2px]`} style={style}>
        {keyLabel}
      </div>
    );
  };

  return (
    <div className="cyber-card p-4 rounded-xl flex flex-col gap-[4px] w-full max-w-4xl mx-auto overflow-x-auto min-w-[600px]">
      <div className="flex w-full">
        {ROW1.map(k => renderKey(k === 'Backspace' ? 'Backspace' : k, k, k === 'Backspace' ? 'flex-[1.5]' : 'flex-1'))}
      </div>
      <div className="flex w-full">
        {ROW2.map(k => renderKey(k === 'Tab' ? 'Tab' : k, k, k === 'Tab' ? 'flex-[1.5]' : k === '\\' ? 'flex-[1.2]' : 'flex-1'))}
      </div>
      <div className="flex w-full">
        {ROW3.map(k => renderKey(k === 'Caps' ? 'Caps' : k === 'Enter' ? 'Enter' : k, k, k === 'Caps' ? 'flex-[1.8]' : k === 'Enter' ? 'flex-[1.8]' : 'flex-1'))}
      </div>
      <div className="flex w-full">
        {ROW4.map(k => renderKey(k === 'Shift' || k === 'ShiftRight' ? 'Shift' : k, k === 'ShiftRight' ? 'Shift' : k, k.includes('Shift') ? 'flex-[2.2]' : 'flex-1'))}
      </div>
      <div className="flex w-full justify-center">
        {renderKey('SPACE', 'space', 'w-1/2 flex-none')}
      </div>
    </div>
  );
}
