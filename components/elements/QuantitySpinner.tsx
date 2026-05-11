"use client";

import { ChangeEvent } from "react";

type QuantitySpinnerProps = {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
};

const QuantitySpinner = ({
  value,
  min = 1,
  max = 10,
  onChange,
}: QuantitySpinnerProps) => {
  const handleIncrement = () => {
    const newValue = Math.min(value + 1, max);
    onChange(newValue);
  };

  const handleDecrement = () => {
    const newValue = Math.max(value - 1, min);
    onChange(newValue);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);

    if (isNaN(val)) {
      onChange(min);
      return;
    }

    const clamped = Math.min(Math.max(val, min), max);
    onChange(clamped);
  };

  return (
    <div className="input-group">
      <button
        type="button"
        onClick={handleDecrement}
        disabled={value <= min}
        className="btn btn-outline-bottom"
      >
        -
      </button>

      <input
        type="number"
        className="form-control text-center"
        value={value}
        min={min}
        max={max}
        onChange={handleChange}
      />

      <button
        type="button"
        onClick={handleIncrement}
        disabled={value >= max}
        className="btn btn-outline-top"
      >
        +
      </button>
    </div>
  );
};

export default QuantitySpinner;