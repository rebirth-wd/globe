export interface Point {
  x: number;
  y: number;
}

export interface DartboardWedge {
  sector: number;
  label: string;
  path: string;
  /** Degrees clockwise from 12 o'clock. */
  midAngle: number;
  outerPoint: Point;
}

export const imageWidth = 1200;
export const imageHeight = 877;
export const viewBox = `0 0 ${imageWidth} ${imageHeight}`;

// Image coordinates use +x right and +y down. Angles are degrees clockwise
// from 12 o'clock; wedge paths include the single, triple, and double areas.
export const center: Point = { x: 596, y: 505 };
export const innerRadius = 20;
export const outerRadius = 184;

export const lightWedges: DartboardWedge[] = [
  {
    sector: 1,
    label: '1',
    path: 'M 624.784 323.265 A 184 184 0 0 1 679.534 341.055 L 605.08 487.18 A 20 20 0 0 0 599.129 485.246 Z',
    midAngle: 18,
    outerPoint: { x: 652.859, y: 330.006 },
  },
  {
    sector: 4,
    label: '4',
    path: 'M 726.108 374.892 A 184 184 0 0 1 759.945 421.466 L 613.82 495.92 A 20 20 0 0 0 610.142 490.858 Z',
    midAngle: 54,
    outerPoint: { x: 744.859, y: 396.848 },
  },
  {
    sector: 6,
    label: '6',
    path: 'M 777.735 476.216 A 184 184 0 0 1 777.735 533.784 L 615.754 508.129 A 20 20 0 0 0 615.754 501.871 Z',
    midAngle: 90,
    outerPoint: { x: 780, y: 505 },
  },
  {
    sector: 15,
    label: '15',
    path: 'M 759.945 588.534 A 184 184 0 0 1 726.108 635.108 L 610.142 519.142 A 20 20 0 0 0 613.82 514.08 Z',
    midAngle: 126,
    outerPoint: { x: 744.859, y: 613.152 },
  },
  {
    sector: 17,
    label: '17',
    path: 'M 679.534 668.945 A 184 184 0 0 1 624.784 686.735 L 599.129 524.754 A 20 20 0 0 0 605.08 522.82 Z',
    midAngle: 162,
    outerPoint: { x: 652.859, y: 679.994 },
  },
  {
    sector: 19,
    label: '19',
    path: 'M 567.216 686.735 A 184 184 0 0 1 512.466 668.945 L 586.92 522.82 A 20 20 0 0 0 592.871 524.754 Z',
    midAngle: 198,
    outerPoint: { x: 539.141, y: 679.994 },
  },
  {
    sector: 16,
    label: '16',
    path: 'M 465.892 635.108 A 184 184 0 0 1 432.055 588.534 L 578.18 514.08 A 20 20 0 0 0 581.858 519.142 Z',
    midAngle: 234,
    outerPoint: { x: 447.141, y: 613.152 },
  },
  {
    sector: 11,
    label: '11',
    path: 'M 414.265 533.784 A 184 184 0 0 1 414.265 476.216 L 576.246 501.871 A 20 20 0 0 0 576.246 508.129 Z',
    midAngle: 270,
    outerPoint: { x: 412, y: 505 },
  },
  {
    sector: 9,
    label: '9',
    path: 'M 432.055 421.466 A 184 184 0 0 1 465.892 374.892 L 581.858 490.858 A 20 20 0 0 0 578.18 495.92 Z',
    midAngle: 306,
    outerPoint: { x: 447.141, y: 396.848 },
  },
  {
    sector: 5,
    label: '5',
    path: 'M 512.466 341.055 A 184 184 0 0 1 567.216 323.265 L 592.871 485.246 A 20 20 0 0 0 586.92 487.18 Z',
    midAngle: 342,
    outerPoint: { x: 539.141, y: 330.006 },
  },
];

const markerSize = 56;
const triangleHeight = markerSize * 0.72;
const triangleHalfWidth = triangleHeight * 0.55;

/**
 * Hover marker styling in SVG user units, shared with the pool table's click hint.
 * The triangle's tip is the local origin and its body runs along negative Y.
 */
export const marker = {
  size: markerSize,
  color: '#5AB2ED',
  fontFamily: 'Inter, Arial, sans-serif',
  fontWeight: '900',
  letterSpacing: markerSize * -0.08,
  triangleHeight,
  trianglePath: `M 0 0 L ${-triangleHalfWidth} ${-triangleHeight} L ${triangleHalfWidth} ${-triangleHeight} Z`,
  textGap: markerSize * 0.14,
};

export interface DateTagOptions {
  /** Distance in image pixels from the arrow tip to the tag body. */
  gap?: number;
}

/**
 * Positions a tag's local origin (its arrow tip) at the wedge's outerPoint.
 * Draw the tag body along local negative Y so it extends radially outward.
 */
export function dateTagTransform(wedge: DartboardWedge, options: DateTagOptions = {}) {
  const gap = options.gap ?? 12;
  const angle = (wedge.midAngle * Math.PI) / 180;
  const bodyOrigin = {
    x: wedge.outerPoint.x + Math.sin(angle) * gap,
    y: wedge.outerPoint.y - Math.cos(angle) * gap,
  };

  return {
    x: wedge.outerPoint.x,
    y: wedge.outerPoint.y,
    rotation: wedge.midAngle,
    arrowTip: wedge.outerPoint,
    bodyOrigin,
    transform: `translate(${wedge.outerPoint.x} ${wedge.outerPoint.y}) rotate(${wedge.midAngle})`,
  };
}
