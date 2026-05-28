"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getEstadoBadgeTone, solicitudes } from "@/app/prototype-data";
import { InternalAccountMenu } from "@/app/components/internal-account-menu";
import { LATEST_REQUEST_KEY, toSolicitudRow, type PrototypeDraft } from "@/app/prototype-session";

function EstadoBadge({ estado }: { estado: (typeof solicitudes)[number]["estado"] }) {
  const tone = getEstadoBadgeTone(estado);
  if (tone === "success") return <span className="sai-badge sai-badge--success">{estado}</span>;
  if (estado === "Certificado generado") {
    return <span className="sai-badge" style={{ background: "#f0e9ff", color: "#6a42b8" }}>{estado}</span>;
  }
  if (estado === "Devuelta para ajuste") {
    return <span className="sai-badge sai-badge--warning">{estado}</span>;
  }
  return <span className="sai-badge sai-badge--aqua">{estado}</span>;
}

export default function SolicitudesPage() {
  const [extraRow, setExtraRow] = useState<(typeof solicitudes)[number] | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem(LATEST_REQUEST_KEY);
    if (!raw) return;
    try {
      const draft = JSON.parse(raw) as PrototypeDraft;
      setExtraRow(toSolicitudRow(draft));
    } catch {
      // ignore malformed local demo data
    }
  }, []);

  const rows = useMemo(() => {
    if (!extraRow) return solicitudes;
    const withoutDup = solicitudes.filter((item) => item.radicado !== extraRow.radicado);
    return [extraRow, ...withoutDup];
  }, [extraRow]);

  return (
    <main className="proto-layout-internal">
      <aside className="proto-sidebar">
        <Link href="/" className="proto-brand" style={{ marginBottom: 22 }} aria-label="Ir al inicio">
          <Image src="/design-system/assets/logos/sai-color.png" alt="SAI" width={54} height={24} />
          <div>
            <div>SAI TECH</div>
            <div style={{ fontSize: 12, letterSpacing: "normal", fontWeight: 600, textTransform: "none", color: "var(--fg-muted)" }}>
              Talento Humano
            </div>
          </div>
        </Link>
        <div style={{ marginBottom: 14, fontSize: 11, fontWeight: 800, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--fg-muted)" }}>
          Menu principal
        </div>
        <nav style={{ display: "grid", gap: 8 }}>
          <span className="sai-btn sai-btn--aqua" style={{ justifyContent: "flex-start" }}>Solicitudes</span>
          <Link href="/portal-interno/historial" className="sai-btn sai-btn--ghost" style={{ justifyContent: "flex-start" }}>
            Historial de Certificados
          </Link>
        </nav>
        <InternalAccountMenu />
      </aside>

      <section className="proto-main">
        <header className="proto-card" style={{ padding: "10px 18px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
            <div>
              <p style={{ margin: 0, color: "var(--fg-muted)", fontSize: 12, fontWeight: 700 }}>Portal Interno</p>
              <h1 style={{ margin: "2px 0 0", fontFamily: "var(--font-display)", color: "var(--fg-strong)", fontSize: "var(--fs-display-md)" }}>Solicitudes</h1>
              <p style={{ margin: "1px 0 0", color: "var(--fg-muted)", fontSize: 13 }}>Gestion y seguimiento de tramites de certificados laborales</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontWeight: 800, color: "var(--sai-navy-800)" }}>Revisor Talento Humano</div>
              <div style={{ fontSize: 12, color: "var(--fg-muted)" }}>{rows.length} registros</div>
            </div>
          </div>
        </header>

        <div className="proto-card" style={{ padding: 16 }}>
          <div style={{ fontSize: 12, letterSpacing: ".14em", fontWeight: 800, color: "var(--fg-muted)", marginBottom: 12 }}>FILTROS</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: 8 }}>
            <label className="sai-field">
              <span className="sai-field__label">Radicado</span>
              <input className="sai-input" placeholder="RAD-2024-001" />
            </label>
            <label className="sai-field">
              <span className="sai-field__label">Nombre del solicitante</span>
              <input className="sai-input" placeholder="Ej. Juan Garcia" />
            </label>
            <label className="sai-field">
              <span className="sai-field__label">Numero de documento</span>
              <input className="sai-input" placeholder="Ej. 1000123456" />
            </label>
            <label className="sai-field">
              <span className="sai-field__label">Estado</span>
              <select className="sai-select">
                <option>Todos los estados</option>
              </select>
            </label>
            <label className="sai-field">
              <span className="sai-field__label">Fecha desde</span>
              <input className="sai-input" placeholder="dd / mm / aaaa" />
            </label>
            <label className="sai-field">
              <span className="sai-field__label">Fecha hasta</span>
              <input className="sai-input" placeholder="dd / mm / aaaa" />
            </label>
          </div>
          <div style={{ marginTop: 10 }}>
            <button className="sai-btn sai-btn--primary">Buscar</button>
          </div>
        </div>

        <div className="proto-card" style={{ overflow: "hidden" }}>
          <table className="proto-table">
            <thead>
              <tr>
                <th>Radicado</th>
                <th>Solicitante</th>
                <th>Documento</th>
                <th>Tipo Certificado</th>
                <th>Estado</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.radicado}>
                  <td style={{ fontFamily: "var(--font-mono)", color: "var(--sai-navy-800)", fontWeight: 700 }}>
                    <Link href={`/portal-interno/solicitudes/${row.radicado}`}>{row.radicado}</Link>
                  </td>
                  <td>{row.solicitante}</td>
                  <td>{row.documento}</td>
                  <td>{row.tipo}</td>
                  <td><EstadoBadge estado={row.estado} /></td>
                  <td>{row.fecha}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
