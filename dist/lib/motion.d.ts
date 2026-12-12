type FlipOptions = {
    duration: number;
    easing: string;
    scale?: boolean;
};
export declare function motionDuration(value: string, fallback: number): number;
export declare function rootMotionDuration(variable: string, fallback: number): number;
export declare function prefersReducedMotion(): boolean;
export declare function animateFlip(element: HTMLElement, previous: DOMRect, current: DOMRect, { duration, easing, scale }: FlipOptions): Animation | undefined;
export {};
