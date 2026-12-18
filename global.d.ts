
interface Window {
    iFrameResize?: (
        options: {
            heightCalculationMethod: string;
            onScroll: (position: { x: number; y: number }) => boolean;
        },
        target: HTMLIFrameElement
    ) => void;
}
