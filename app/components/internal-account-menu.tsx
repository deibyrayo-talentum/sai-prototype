"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function InternalAccountMenu() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDocClick(event: MouseEvent) {
      if (!wrapRef.current) return;
      if (!wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  return (
    <div ref={wrapRef} style={{ marginTop: "auto", paddingTop: 18, borderTop: "1px solid var(--sai-gray-200)", position: "relative" }}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 10,
          background: "transparent",
          border: "0",
          padding: 0,
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 999,
            background: "var(--sai-navy-800)",
            color: "white",
            display: "grid",
            placeItems: "center",
            fontWeight: 700,
          }}
        >
          RT
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--fg-strong)" }}>Revisor Talento Humano</div>
          <div style={{ fontSize: 12, color: "var(--fg-muted)" }}>Revisor TH</div>
        </div>
        <span
          aria-hidden="true"
          style={{
            marginLeft: "auto",
            display: "grid",
            gap: 3,
            padding: "0 4px",
          }}
        >
          <span style={{ width: 4, height: 4, borderRadius: 999, background: "var(--fg-muted)", display: "block" }} />
          <span style={{ width: 4, height: 4, borderRadius: 999, background: "var(--fg-muted)", display: "block" }} />
          <span style={{ width: 4, height: 4, borderRadius: 999, background: "var(--fg-muted)", display: "block" }} />
        </span>
      </button>

      {open && (
        <div
          className="proto-card"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: "calc(100% + 8px)",
            padding: 8,
            display: "grid",
            gap: 4,
            zIndex: 20,
          }}
        >
          <button type="button" className="sai-btn sai-btn--ghost" style={{ justifyContent: "flex-start" }}>
            Mi perfil
          </button>
          <Link href="/" className="sai-btn sai-btn--outline" style={{ justifyContent: "flex-start" }}>
            Cerrar sesión
          </Link>
        </div>
      )}
    </div>
  );
}
