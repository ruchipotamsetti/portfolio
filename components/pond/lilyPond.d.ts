export interface PondScene {
  readonly w: number;
  readonly h: number;
  readonly pads: readonly (readonly number[])[];
  readonly lilies: readonly (readonly number[])[];
  readonly koi: readonly (readonly number[])[];
  /** Seconds before the pond starts to move on its own. */
  readonly lt?: number;
  readonly [key: string]: unknown;
}

export type PondLight = "day" | "night";

export interface PondOptions extends PondScene {
  readonly light: PondLight;
  /** Element that listens for the pointer. Defaults to the canvas. */
  readonly host?: HTMLElement;
  readonly dpr?: number;
  /** The lily under the pointer, or -1. */
  readonly onNear?: (lily: number) => void;
  /** The visitor is moving over the pond or pressing it. Called again and again while they do. */
  readonly onTouch?: () => void;
  /** The browser took the drawing context away. */
  readonly onLost?: () => void;
}

export interface PondLily {
  readonly lily?: boolean;
  readonly x: number;
  readonly y: number;
  /** How far the lily has drifted from its place. */
  readonly ox: number;
  readonly oy: number;
  readonly r: number;
  /** How open the flower is heading: 0 is a bud, 1 is full bloom. */
  readonly to: number;
}

export interface Pond {
  light(light: PondLight): void;
  ripple(x: number, y: number, strength: number, pace?: number): void;
  bloom(lily: number, open: number): void;
  /** Runs the pond ahead by some seconds. Used for still pictures. */
  run(seconds: number): void;
  destroy(): void;
  readonly groups: readonly PondLily[];
}

export function mount(canvas: HTMLCanvasElement, options: PondOptions): Pond | null;
export const POOL: PondScene;
export const SMALL: PondScene;
export function STAGE(open: number, scale?: number): PondScene;
