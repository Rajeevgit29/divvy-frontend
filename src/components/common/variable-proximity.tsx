'use client';
import { useRef, useState, useEffect, type RefObject } from 'react';

type VariableProximityProps = {
  label: string;
  className?: string;
  fromFontVariationSettings: string;
  toFontVariationSettings: string;
  containerRef: RefObject<HTMLElement>;
  radius: number;
  falloff?: 'linear' | 'ease-in' | 'ease-out' | 'ease-in-out';
};

const VariableProximity = ({
  label,
  className,
  fromFontVariationSettings,
  toFontVariationSettings,
  containerRef,
  radius,
  falloff = 'ease-out',
}: VariableProximityProps) => {
  const [style, setStyle] = useState({ fontVariationSettings: fromFontVariationSettings });
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (!spanRef.current || !containerRef.current) return;

      const spanRect = spanRef.current.getBoundingClientRect();
      const containerRect = containerRef.current.getBoundingClientRect();

      const spanCenterX = spanRect.left - containerRect.left + spanRect.width / 2;
      const spanCenterY = spanRect.top - containerRect.top + spanRect.height / 2;

      const distance = Math.sqrt(
        Math.pow(event.clientX - containerRect.left - spanCenterX, 2) +
          Math.pow(event.clientY - containerRect.top - spanCenterY, 2)
      );

      let proximity = Math.max(0, 1 - distance / radius);

      switch (falloff) {
        case 'ease-in':
          proximity = proximity * proximity;
          break;
        case 'ease-out':
          proximity = proximity * (2 - proximity);
          break;
        case 'ease-in-out':
          proximity = proximity < 0.5 ? 2 * proximity * proximity : -1 + (4 - 2 * proximity) * proximity;
          break;
        case 'linear':
        default:
          break;
      }
      
      const fromSettings = parseFontVariationSettings(fromFontVariationSettings);
      const toSettings = parseFontVariationSettings(toFontVariationSettings);

      const interpolatedSettings = Object.keys(fromSettings)
        .map(key => {
          const from = fromSettings[key];
          const to = toSettings[key] || from;
          const value = from + (to - from) * proximity;
          return `'${key}' ${value}`;
        })
        .join(', ');

      setStyle({ fontVariationSettings: interpolatedSettings });
    };

    const container = containerRef.current;
    container?.addEventListener('mousemove', handleMouseMove);

    return () => {
      container?.removeEventListener('mousemove', handleMouseMove);
    };
  }, [containerRef, fromFontVariationSettings, toFontVariationSettings, radius, falloff, label]);

  const parseFontVariationSettings = (settings: string) => {
    const result: { [key: string]: number } = {};
    settings.split(',').forEach(part => {
      const match = part.trim().match(/'(.*?)'\s+(.*)/);
      if (match) {
        result[match[1]] = parseFloat(match[2]);
      }
    });
    return result;
  };

  return (
    <span ref={spanRef} className={className} style={style}>
      {label}
    </span>
  );
};

export default VariableProximity;
