import type { Visual } from "@/lib/projects";

export function ProjectVisual({
  visual,
  className = "",
}: {
  visual: Visual;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-line bg-paper-2 text-accent ${className}`}
    >
      <div className="absolute inset-0 grid place-items-center p-8">
        {render(visual)}
      </div>
    </div>
  );
}

function render(visual: Visual) {
  switch (visual) {
    case "grid":
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" fill="none">
          {Array.from({ length: 5 }).map((_, r) =>
            Array.from({ length: 5 }).map((_, c) => {
              const filled = (r + c) % 4 === 0;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={6 + c * 22}
                  y={6 + r * 22}
                  width="16"
                  height="16"
                  rx="3"
                  fill={filled ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth="1.4"
                  opacity={filled ? 0.9 : 0.35}
                />
              );
            })
          )}
        </svg>
      );
    case "stack":
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" fill="none">
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={18 + i * 6}
              y={22 + i * 18}
              width="72"
              height="46"
              rx="6"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="currentColor"
              fillOpacity={0.06 + i * 0.06}
              opacity={0.5 + i * 0.2}
            />
          ))}
        </svg>
      );
    case "wave":
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" fill="none">
          {Array.from({ length: 17 }).map((_, i) => {
            const h = 14 + Math.abs(Math.sin(i * 0.9)) * 64;
            return (
              <rect
                key={i}
                x={8 + i * 6.4}
                y={60 - h / 2}
                width="3"
                height={h}
                rx="1.5"
                fill="currentColor"
                opacity={0.35 + (i % 3) * 0.22}
              />
            );
          })}
        </svg>
      );
    case "chain":
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" fill="none">
          <path d="M30 60 L60 40 L90 60 L60 80 Z" stroke="currentColor" strokeWidth="1.6" opacity="0.4" />
          {[
            [30, 60],
            [60, 40],
            [90, 60],
            [60, 80],
            [60, 60],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 4 ? 7 : 5} fill="currentColor" opacity={i === 4 ? 0.95 : 0.6} />
          ))}
        </svg>
      );
    case "leaf":
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" fill="none">
          {[34, 26, 18, 10].map((r, i) => (
            <path
              key={i}
              d={`M60 ${60 + r} A ${r} ${r} 0 0 1 ${60 - r} 60 A ${r} ${r} 0 0 1 60 ${60 - r}`}
              stroke="currentColor"
              strokeWidth="1.6"
              opacity={0.3 + i * 0.16}
              strokeLinecap="round"
            />
          ))}
          <line x1="60" y1="24" x2="60" y2="96" stroke="currentColor" strokeWidth="1.4" opacity="0.3" />
        </svg>
      );
  }
}
