import React from "react";
import Image from "next/image";

interface SectionNotchProps {
  topColor?: string;
  bottomColor?: string;
}

export function SectionNotch({
  topColor = "#EBF3FC",
  bottomColor = "#FFFFFF",
}: SectionNotchProps) {
  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: bottomColor }}
      className="relative w-full h-14 sm:h-20 overflow-hidden select-none"
    >
      {/* Fixed-proportion center neck flanked by solid wings — consistent curve at every width, zero seams */}
      <div className="absolute inset-0 flex items-stretch">
        <div
          style={{ backgroundColor: topColor }}
          className="flex-1 h-0"
        />
      </div>

      {/* Top solid bar + smooth rounded neck dip */}
      <div className="relative flex w-full h-full items-start justify-center">
        <div
          style={{ backgroundColor: topColor }}
          className="h-2 sm:h-2.5 flex-1 -mr-px"
        />
        <svg
          viewBox="0 0 360 80"
          preserveAspectRatio="none"
          className="w-[240px] sm:w-[340px] h-14 sm:h-20 shrink-0 block"
        >
          <path
            d="M0,0 L360,0 L360,10 C295,10 278,76 180,76 C82,76 65,10 0,10 Z"
            fill={topColor}
          />
        </svg>
        <div
          style={{ backgroundColor: topColor }}
          className="h-2 sm:h-2.5 flex-1 -ml-px"
        />
      </div>

      {/* White circle holding cropped HDQ monogram from public/logo.png */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center pt-1 sm:pt-1.5">
        <div className="w-12 h-12 sm:w-15 sm:h-15 rounded-full bg-white shadow-soft border border-brand-200/80 flex items-center justify-center">
          <div className="w-[34px] sm:w-[42px] h-[22px] sm:h-[26px] overflow-hidden relative">
            <Image
              src="/logo.png"
              alt=""
              width={1646}
              height={389}
              className="h-[22px] sm:h-[26px] w-auto max-w-none object-left"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
