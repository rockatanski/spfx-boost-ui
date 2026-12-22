import { clamp } from "@fluentui/react-utilities"
import { TinyColor } from "@ctrl/tinycolor"

import { ColorStop } from "../components/GradientSlider/GradientSlider.types"

/**
 * Get the color at a specific position in a gradient defined by color stops.
 * @param position 0-100
 * @param stops
 * @returns
 */
export function getGradientColorAtHSV(position: number, stops: ColorStop[]): string {
  const pos = clamp(position, 0, 100);
  if (stops.length === 0) return "#000000";
  if (stops.length === 1) {
    return new TinyColor(stops[0].color).toHex8String();
  }

  // Make sure the stops are sorted
  const arr = [...stops].sort((a, b) => a.stop - b.stop);

  // Edge case: position is before the first stop
  if (pos <= arr[0].stop) {
    return new TinyColor(arr[0].color).toHex8String();
  }

  // Edge case: position is after the last stop
  if (pos >= arr[arr.length - 1].stop) {
    return new TinyColor(arr[arr.length - 1].color).toHex8String();
  }

  // Find the interval that contains the position
  let leftStop: ColorStop | null = null;
  let rightStop: ColorStop | null = null;

  for (let i = 0; i < arr.length - 1; i++) {
    if (pos >= arr[i].stop && pos <= arr[i + 1].stop) {
      leftStop = arr[i];
      rightStop = arr[i + 1];
      break;
    }
  }

  // Fallback, should not happen
  if (!leftStop || !rightStop) {
    return new TinyColor(arr[0].color).toHex8String();
  }

  // Interpolation factor
  const range = rightStop.stop - leftStop.stop;
  if (range === 0) {
    return new TinyColor(leftStop.color).toHex8String();
  }
  
  const t = (pos - leftStop.stop) / range;

  // IMPORTANT: use the same conversion as the CSS gradient
  // Convert to RGB with tinycolor (exactly like CSS)
  const leftRgb = new TinyColor(leftStop.color).toRgb();
  const rightRgb = new TinyColor(rightStop.color).toRgb();

  // Interpolate the RGB values
  const interpolatedRgb = {
    r: Math.round(lerp(leftRgb.r, rightRgb.r, t)),
    g: Math.round(lerp(leftRgb.g, rightRgb.g, t)),
    b: Math.round(lerp(leftRgb.b, rightRgb.b, t)),
    a: lerp(leftRgb.a !== undefined ? leftRgb.a : 1, 
           rightRgb.a !== undefined ? rightRgb.a : 1, t)
  };

  interpolatedRgb.a = clamp(interpolatedRgb.a, 0, 1);

  return new TinyColor(interpolatedRgb).toHex8String();
}

// Lineare Interpolation
function lerp(a: number, b: number, t: number): number { 
  return a + (b - a) * t; 
}