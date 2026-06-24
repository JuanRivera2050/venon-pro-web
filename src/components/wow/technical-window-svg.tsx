"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export type TechnicalWindowHandle = {
  getElements: () => {
    frame: SVGRectElement | null;
    dimH: SVGLineElement | null;
    dimV: SVGLineElement | null;
    dimLabelW: SVGTextElement | null;
    dimLabelH: SVGTextElement | null;
    innerSplit: SVGLineElement | null;
    leftSash: SVGGElement | null;
    rightSash: SVGGElement | null;
    pvcBadge: SVGGElement | null;
    alBadge: SVGGElement | null;
    tagA: SVGGElement | null;
    tagB: SVGGElement | null;
  };
};

type TechnicalWindowSvgProps = {
  className?: string;
  idPrefix?: string;
};

export const TechnicalWindowSvg = forwardRef<TechnicalWindowHandle, TechnicalWindowSvgProps>(
  function TechnicalWindowSvg({ className, idPrefix = "tw" }, ref) {
    const frameRef = useRef<SVGRectElement>(null);
    const dimHRef = useRef<SVGLineElement>(null);
    const dimVRef = useRef<SVGLineElement>(null);
    const dimWRef = useRef<SVGTextElement>(null);
    const dimHLabelRef = useRef<SVGTextElement>(null);
    const innerSplitRef = useRef<SVGLineElement>(null);
    const leftSashRef = useRef<SVGGElement>(null);
    const rightSashRef = useRef<SVGGElement>(null);
    const pvcRef = useRef<SVGGElement>(null);
    const alRef = useRef<SVGGElement>(null);
    const tagARef = useRef<SVGGElement>(null);
    const tagBRef = useRef<SVGGElement>(null);

    useImperativeHandle(ref, () => ({
      getElements: () => ({
        frame: frameRef.current,
        dimH: dimHRef.current,
        dimV: dimVRef.current,
        dimLabelW: dimWRef.current,
        dimLabelH: dimHLabelRef.current,
        innerSplit: innerSplitRef.current,
        leftSash: leftSashRef.current,
        rightSash: rightSashRef.current,
        pvcBadge: pvcRef.current,
        alBadge: alRef.current,
        tagA: tagARef.current,
        tagB: tagBRef.current,
      }),
    }));

    const glassId = `${idPrefix}-glass`;

    return (
      <svg
        viewBox="0 0 320 380"
        className={cn("h-auto w-full max-w-[320px]", className)}
        role="img"
        aria-label="Representación técnica de ventana corredera con cotas"
      >
        <defs>
          <pattern id={glassId} width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M0 10 L10 0" stroke="rgba(30,58,95,0.07)" strokeWidth="0.5" />
          </pattern>
        </defs>

        {/* Grid background */}
        <g opacity="0.35" stroke="rgba(45,212,191,0.15)" strokeWidth="0.5">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`gh${i}`} x1={i * 40} y1={0} x2={i * 40} y2={380} />
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={`gv${i}`} x1={0} y1={i * 40} x2={320} y2={i * 40} />
          ))}
        </g>

        {/* Dimension lines */}
        <g fill="oklch(0.78 0.16 185)" fontSize="11" fontFamily="var(--font-geist-mono)">
          <line
            ref={dimHRef}
            x1="48" y1="28" x2="272" y2="28"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="280"
            strokeDashoffset="280"
            opacity="0"
          />
          <text ref={dimWRef} x="160" y="22" textAnchor="middle" opacity="0">1200 mm</text>
          <line
            ref={dimVRef}
            x1="28" y1="48" x2="28" y2="332"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="284"
            strokeDashoffset="284"
            opacity="0"
          />
          <text ref={dimHLabelRef} x="18" y="190" textAnchor="middle" opacity="0" transform="rotate(-90 18 190)">
            1500 mm
          </text>
        </g>

        {/* Technical tags */}
        <g ref={tagARef} opacity="0">
          <rect x="52" y="52" width="56" height="18" rx="3" fill="rgba(45,212,191,0.15)" stroke="rgba(45,212,191,0.4)" />
          <text x="80" y="64" textAnchor="middle" fill="oklch(0.78 0.16 185)" fontSize="9" fontFamily="monospace">MARCO</text>
        </g>
        <g ref={tagBRef} opacity="0">
          <rect x="210" y="52" width="56" height="18" rx="3" fill="rgba(45,212,191,0.15)" stroke="rgba(45,212,191,0.4)" />
          <text x="238" y="64" textAnchor="middle" fill="oklch(0.78 0.16 185)" fontSize="9" fontFamily="monospace">HOJA</text>
        </g>

        {/* Frame */}
        <rect
          ref={frameRef}
          x="48" y="48" width="224" height="284" rx="3"
          fill="rgba(16,185,129,0.06)"
          stroke="#059669"
          strokeWidth="4"
          strokeDasharray="1040"
          strokeDashoffset="1040"
        />

        {/* Sashes */}
        <g ref={leftSashRef} opacity="0">
          <rect x="56" y="56" width="100" height="268" fill={`url(#${glassId})`} stroke="#059669" strokeWidth="2" />
          <line x1="106" y1="190" x2="110" y2="190" stroke="#059669" strokeWidth="2" />
        </g>
        <g ref={rightSashRef} opacity="0">
          <rect x="164" y="56" width="100" height="268" fill={`url(#${glassId})`} stroke="#059669" strokeWidth="2" />
          <line x1="214" y1="190" x2="218" y2="190" stroke="#059669" strokeWidth="2" />
        </g>

        <line
          ref={innerSplitRef}
          x1="160" y1="56" x2="160" y2="324"
          stroke="#059669"
          strokeWidth="2"
          opacity="0"
        />

        {/* Material badges */}
        <g ref={pvcRef} opacity="0">
          <rect x="230" y="340" width="42" height="20" rx="4" fill="rgba(16,185,129,0.2)" stroke="#059669" />
          <text x="251" y="354" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="bold">PVC</text>
        </g>
        <g ref={alRef} opacity="0">
          <rect x="230" y="340" width="42" height="20" rx="4" fill="rgba(100,116,139,0.2)" stroke="#64748b" />
          <text x="251" y="354" textAnchor="middle" fill="#64748b" fontSize="10" fontWeight="bold">Al</text>
        </g>

        {/* Corner marks */}
        <g stroke="#059669" strokeWidth="1" opacity="0.4" fill="none">
          <path d="M40 48 L48 48 L48 40" />
          <path d="M280 48 L272 48 L272 40" />
          <path d="M40 332 L48 332 L48 340" />
          <path d="M280 332 L272 332 L272 340" />
        </g>
      </svg>
    );
  }
);
