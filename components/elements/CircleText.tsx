"use client";

import { useEffect } from "react";
import CircleType from "circletype";

export default function RoundTextScript() {
  useEffect(() => {
    const applyCircle = (selector: string, radius: number, dir = 1) => {
      document.querySelectorAll(selector).forEach((el) => {
        const circle = new CircleType(el as HTMLElement);
        circle.radius(radius).dir(dir);
      });
    };

    /*--------------------------------------------------------------
      fact counter style1 content-round-text
    --------------------------------------------------------------*/
    applyCircle(".fact-counter-style1__content-round-text", 71, 1);

    /*--------------------------------------------------------------
      Mmain-slider-style2__curved-bottom
    --------------------------------------------------------------*/
    applyCircle(".main-slider-style2__curved-top", 270, 1);

    /*--------------------------------------------------------------
      Main Slider Style4 Round Text Bottom Curved Circle Script
    --------------------------------------------------------------*/
    applyCircle(".main-slider-style2__curved-bottom", 270, 1);

    /*--------------------------------------------------------------
      features-style1__content-two-round-text
    --------------------------------------------------------------*/
    applyCircle(".features-style1__content-two-round-text", 71, 1);

  }, []);

  return null; // no DOM output; just runs the effect
}
