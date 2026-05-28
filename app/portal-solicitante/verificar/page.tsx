"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const steps = [
  { id: 1, label: "Radicada", done: true },
  { id: 2, label: "En revision", done: true },
  { id: 3, label: "Aprobada", done: true },
  { id: 4, label: "Cert. listo", done: true },
  { id: 5, label: "Disponible", done: false },
];

export default function PortalSolicitantePage() {
  const [radicado, setRadicado] = useState("TH-2026-000016");
  const [documento, setDocumento] = useState("1234567890");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [found, setFound] = useState(true);

  function onConsultar() {
    setLoading(true);
    setError("");
    setFound(false);
    setTimeout(() => {
      setLoading(false);
      if (documento.trim() === "0000") {
        setError("No se encontro una solicitud con los datos ingresados.");
        return;
      }
      setFound(true);
    }, 700);
  }

  return (
    <main className="proto-shell">
      <header style={{ borderBottom: "1px solid var(--sai-gray-200)", background: "var(--sai-white)", padding: "12px 20px" }}>
        <div className="proto-center" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Link href="/" className="proto-brand" aria-label="Ir al inicio">
            <Image src="/design-system/assets/logos/sai-color.png" alt="SAI" width={52} height={24} />
            <span>SAI TECH</span>
          </Link>
          <div style={{ display: "flex", gap: 8 }}>
            <Link href="/portal" className="sai-btn sai-btn--ghost sai-btn--sm">Portal Solicitante</Link>
            <span className="sai-btn sai-btn--outline sai-btn--sm">Verificar Certificado</span>
          </div>
        </div>
      </header>

      <section className="proto-center" style={{ display: "grid", gap: 16, maxWidth: 780, padding: "26px 0 44px" }}>
        <div className="proto-card" style={{ padding: 24 }}>
          <h1 style={{ marginTop: 0, marginBottom: 8, fontFamily: "var(--font-display)", color: "var(--fg-strong)" }}>Verificar Certificado</h1>
          <p style={{ marginTop: 0, color: "var(--fg-muted)" }}>Ingrese su numero de radicado y documento para consultar el estado de su solicitud.</p>
          {error && <div className="sai-alert sai-alert--danger" style={{ marginBottom: 10 }}><p className="sai-alert__body">{error}</p></div>}
          <div style={{ display: "grid", gap: 12 }}>
            <label className="sai-field">
              <span className="sai-field__label">Numero de radicado</span>
              <input className="sai-input" value={radicado} onChange={(e) => setRadicado(e.target.value)} />
            </label>
            <label className="sai-field">
              <span className="sai-field__label">Numero de documento</span>
              <input className="sai-input" value={documento} onChange={(e) => setDocumento(e.target.value)} />
            </label>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="sai-btn sai-btn--primary" onClick={onConsultar} disabled={loading}>{loading ? "Consultando..." : "Consultar"}</button>
              <button className="sai-btn sai-btn--ghost" onClick={() => { setRadicado(""); setDocumento(""); setError(""); setFound(false); }}>Nueva consulta</button>
            </div>
          </div>
        </div>

        {found && (
          <div className="proto-card" style={{ padding: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
              <div>
                <h2 style={{ margin: "0 0 4px", color: "var(--fg-strong)", fontSize: 28, fontFamily: "var(--font-display)" }}>Juan Carlos Perez Gonzalez</h2>
                <p style={{ margin: 0, color: "var(--fg-muted)" }}>Certificado Laboral Completo</p>
              </div>
              <span className="sai-badge" style={{ background: "#f0e9ff", color: "#6a42b8" }}>Certificado generado</span>
            </div>
            <div style={{ marginTop: 18, marginBottom: 12, color: "var(--fg-muted)", fontSize: 13 }}>
              Radicado: <strong style={{ color: "var(--fg-strong)", fontFamily: "var(--font-mono)" }}>TH-2026-000016</strong>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 8, marginTop: 10 }}>
              {steps.map((step) => (
                <div key={step.id} style={{ textAlign: "center" }}>
                  <div style={{ width: 30, height: 30, margin: "0 auto 6px", borderRadius: 999, display: "grid", placeItems: "center", fontSize: 12, fontWeight: 800, color: step.done ? "white" : "var(--fg-muted)", background: step.done ? "var(--sai-aqua-600)" : "var(--sai-gray-100)" }}>
                    {step.done ? "✓" : step.id}
                  </div>
                  <div style={{ fontSize: 12, color: step.done ? "var(--sai-aqua-700)" : "var(--fg-muted)" }}>{step.label}</div>
                </div>
              ))}
            </div>
            <div className="sai-alert sai-alert--success" style={{ marginTop: 18 }}>
              <p className="sai-alert__title" style={{ margin: 0 }}>Su certificado esta disponible para descarga</p>
            </div>
            <div style={{ marginTop: 14 }}>
              <button className="sai-btn sai-btn--primary">Descargar certificado</button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
