// Reusable vertical section label component.
// Used by: About section (page.tsx), Skills section (skills.tsx)
// Consistent with the architectural editorial layout style across the portfolio.

interface VerticalLabelProps {
  text: string;
}

export function VerticalLabel({ text }: VerticalLabelProps) {
  return (
    <div
      className="absolute top-0 left-0 bottom-0 pointer-events-none select-none z-0"
      style={{ transform: "translateX(-25%)" }}
    >
      <span
        className="font-black text-black uppercase block h-full select-none"
        style={{
          fontSize: "clamp(7rem, 16vw, 15rem)",
          writingMode: "vertical-rl",
          letterSpacing: "-0.04em",
          lineHeight: 1,
          userSelect: "none",
        }}
      >
        {text}
      </span>
    </div>
  );
}

export function DotGrid() {
  return (
    <div
      className="absolute inset-0 pointer-events-none hidden md:block"
      style={{
        backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    />
  );
}
