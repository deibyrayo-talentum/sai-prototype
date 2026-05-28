import type { ReactNode } from "react";

type InternalSectionHeaderProps = {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  compact?: boolean;
};

export function InternalSectionHeader({ title, subtitle, right, compact }: InternalSectionHeaderProps) {
  return (
    <header className="proto-card" style={{ padding: compact ? "10px 18px" : "12px 20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
        <div>
          <h1 style={{ margin: 0, fontFamily: "var(--font-display)", color: "var(--fg-strong)", fontSize: "var(--fs-display-md)" }}>{title}</h1>
          {subtitle ? <p style={{ margin: "2px 0 0", color: "var(--fg-muted)", fontSize: 13 }}>{subtitle}</p> : null}
        </div>
        {right}
      </div>
    </header>
  );
}
