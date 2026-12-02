type PackArtProps = {
  kind: "pouch" | "bottle";
  tone: string;
  accent: string;
  title: string;
  subtitle: string;
  className?: string;
};

export function PackArt({ kind, tone, accent, title, subtitle, className = "" }: PackArtProps) {
  if (kind === "bottle") {
    return (
      <div className={`relative h-44 w-[4.5rem] ${className}`} aria-hidden="true">
        <div className="absolute inset-x-3 top-0 h-5 rounded-t-md" style={{ background: accent }} />
        <div className="absolute inset-x-4 top-5 h-2" style={{ background: "#c99a48" }} />
        <div
          className="absolute inset-x-0 top-7 bottom-0 overflow-hidden rounded-b-[1.4rem] rounded-t-md border border-white/50 shadow-lg"
          style={{
            background: `linear-gradient(90deg, #e7dcc4 0%, ${tone} 42%, #fffdf8 50%, ${tone} 62%, #e7dcc4 100%)`,
          }}
        >
          <div
            className="absolute inset-x-1.5 top-8 rounded-md px-1 py-2 text-center text-cream"
            style={{ background: accent }}
          >
            <p className="text-[8px] uppercase tracking-[0.14em] text-gold">Parthana</p>
            <p className="mt-0.5 text-[10px] font-semibold leading-tight">{title}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative h-44 w-32 ${className}`} aria-hidden="true">
      <div className="absolute inset-x-3 top-0 h-4 rounded-b-md" style={{ background: accent }} />
      <div
        className="absolute inset-x-0 top-3 bottom-0 rounded-[1.3rem] shadow-lg"
        style={{ background: `linear-gradient(165deg, ${tone}, ${accent})` }}
      >
        <div className="absolute inset-x-3 top-7 rounded-xl bg-paper px-2 py-3 text-center shadow-sm">
          <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-gold">Parthana</p>
          <p className="mt-1 text-xs font-semibold leading-tight text-ink">{title}</p>
          <p className="mt-1 text-[10px] leading-snug text-ink/70" lang="si">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}
