import { useRef, useCallback, ReactNode } from "react";
import { useMousePosition } from "../../../hooks/useMousePosition";

interface CursorTrackerProps {
  children: ReactNode;
}

export default function CursorTracker({ children }: CursorTrackerProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  const update = useCallback(({ x, y }: { x: number; y: number }) => {
    const offsetX = (infoRef.current?.offsetWidth || 0) / 2;
    const offsetY = (infoRef.current?.offsetHeight || 0) / 2;

    if (infoRef.current) {
      infoRef.current.style.setProperty("--x", `${x - offsetX}px`);
      infoRef.current.style.setProperty("--y", `${y - offsetY}px`);
    }
  }, []);

  useMousePosition(divRef, update);

  return (
    <div
      ref={divRef}
      className="group relative w-full h-full min-h-screen cursor-none"
    >
      {children}

      <div
        ref={infoRef}
        style={{ transform: "translate(var(--x), var(--y))" }}
        className="pointer-events-none absolute left-0 top-0 z-[9999] rounded-full bg-blue-800/80 px-4 py-2 text-sm font-bold text-white opacity-0 duration-200 group-hover:opacity-100"
      >
        Read more &rarr;
      </div>
    </div>
  );
}
