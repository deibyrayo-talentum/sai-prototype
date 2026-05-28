"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { LATEST_REQUEST_KEY, type PrototypeDraft } from "@/app/prototype-session";

export default function MiSolicitudPage() {
  const [draft, setDraft] = useState<PrototypeDraft | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem(LATEST_REQUEST_KEY);
    if (!raw) return;
    try {
      setDraft(JSON.parse(raw) as PrototypeDraft);
    } catch {
      // ignore malformed local demo data
    }
  }, []);

  return (
    <main className="proto-shell">
      <header style={{ borderBottom: "1px solid var(--sai-gray-200)", background: "var(--sai-white)", padding: "12px 20px" }}>
        <div className="proto-center" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Link href="/" className="proto-brand" aria-label="Ir al inicio">
            <Image src="/design-system/assets/logos/sai-color.png" alt="SAI" width={52} height={24} />
            <span>SAI TECH</span>
          </Link>
          <div style={{ display: "flex", gap: 8 }}>
            <Link href="/portal-solicitante/mi-solicitud" className="sai-btn sai-btn--ghost sai-btn--sm">Portal Solicitante</Link>
            <Link href="/portal-solicitante/verificar" className="sai-btn sai-btn--outline sai-btn--sm">Verificar Certificado</Link>
          </div>
        </div>
      </header>

      <section className="proto-center" style={{ maxWidth: 1000, padding: "34px 0 48px", display: "grid", gap: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <h1 style={{ margin: 0, fontFamily: "var(--font-display)", color: "var(--fg-strong)", fontSize: "var(--fs-display-md)" }}>Mi Solicitud</h1>
          <Link href="/portal-solicitante/verificar" className="sai-btn sai-btn--outline">Volver al portal</Link>
        </div>

        <article className="proto-card" style={{ padding: 26 }}>
          <h2 style={{ marginTop: 0, color: "var(--fg-strong)" }}>Datos de la solicitud</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, marginTop: 10 }}>
            <Dato label="Nombre" value={draft?.solicitante ?? "Juan Carlos Perez Gonzalez"} />
            <Dato label="Documento" value={draft?.documento ?? "CC 1234567890"} />
            <Dato label="Tipo de certificado" value={draft?.tipo ?? "Certificado Laboral Completo"} />
            <Dato label="Estado" value={<span className="sai-badge">{draft?.estado ?? "Borrador"}</span>} />
            <Dato label="Fecha creacion" value={draft?.fecha ?? "19/5/2026"} />
            <Dato label="Radicado" value={draft?.radicado ?? "TH-2026-000016"} />
          </div>
        </article>

        <article className="proto-card" style={{ padding: 26 }}>
          <h2 style={{ marginTop: 0, color: "var(--fg-strong)" }}>Soporte de pago</h2>
          <div style={{ border: "2px dashed var(--sai-gray-200)", borderRadius: "var(--r-lg)", padding: "46px 30px", textAlign: "center", color: "var(--fg-muted)" }}>
            Arrastra el archivo aqui o <a href="#">haz clic para seleccionar</a>
            <div style={{ fontSize: 12, marginTop: 4 }}>PDF, JPG o PNG - Maximo 10 MB por archivo</div>
          </div>
        </article>

        <article className="proto-card" style={{ padding: 26 }}>
          <h2 style={{ marginTop: 0, color: "var(--fg-strong)" }}>Observaciones</h2>
          <textarea className="sai-textarea" style={{ minHeight: 150 }} defaultValue={draft?.observaciones ?? "Es urgente, es para un alquiler"} />
          <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
            <button className="sai-btn sai-btn--primary">Guardar solicitud</button>
            <button className="sai-btn sai-btn--outline">Enviar para revision</button>
          </div>
        </article>
      </section>
    </main>
  );
}

function Dato({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <div style={{ fontSize: 13, color: "var(--fg-muted)" }}>{label}</div>
      <div style={{ fontSize: 14, fontWeight: 700, color: "var(--fg-strong)", marginTop: 3 }}>{value}</div>
    </div>
  );
}
