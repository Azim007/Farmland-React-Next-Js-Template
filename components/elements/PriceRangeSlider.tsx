"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import "rc-slider/assets/index.css";

// Disable SSR (safer for rc-slider)
const Slider = dynamic(() => import("rc-slider"), { ssr: false });

type PriceRange = [number, number];

type PriceRangeSliderProps = {
  min?: number;
  max?: number;
  onChange?: (range: PriceRange) => void;
};

const PriceRangeSlider: React.FC<PriceRangeSliderProps> = ({
  min = 1,
  max = 100,
  onChange,
}) => {
  const [range, setRange] = useState<PriceRange>([min, max]);

  const handleChange = (value: number | number[]) => {
    const newRange = value as PriceRange; // rc-slider returns number[]
    setRange(newRange);
    onChange?.(newRange);
  };

  return (
    <div className="price-ranger">
      <Slider
        range
        min={min}
        max={max}
        value={range}
        onChange={handleChange}
      />

      <div className="left">
        <span>${range[0]}</span>
        <span>${range[1]}</span>
      </div>
    </div>
  );
};

export default PriceRangeSlider;