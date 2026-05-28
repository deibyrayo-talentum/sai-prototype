"use client";

import { useState } from "react";
import Link from "next/link";
import { EstadoSolicitud } from "@/app/prototype-data";

export function DetalleClientActions({
  estado,
  radicado,
}: {
  estado: EstadoSolicitud;
  radicado: string;
}) {
  const [openCert, setOpenCert] = useState(false);

  return (
    <>
      <article className="proto-card" style={{ padding: 16 }}>
        <h2 style={{ margin: "0 0 10px", color: "var(--fg-strong)", fontSize: 20 }}>Soporte de pago</h2>
        <div style={{ display: "flex", gap: 10 }}>
          <Link className="sai-btn sai-btn--outline" href={`/soportes/pago?radicado=${encodeURIComponent(radicado)}`}>
            Ver soporte
          </Link>
          <button className="sai-btn sai-btn--primary">Descargar soporte</button>
        </div>
      </article>

      <article className="proto-card" style={{ padding: 16 }}>
        <h2 style={{ margin: "0 0 10px", color: "var(--fg-strong)", fontSize: 20 }}>Acciones disponibles</h2>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {estado === "Certificado generado" && (
            <>
              <button className="sai-btn sai-btn--outline" onClick={() => setOpenCert(true)}>
                Ver certificado
              </button>
              <button className="sai-btn sai-btn--primary">Descargar certificado</button>
              <button className="sai-btn sai-btn--ghost">Marcar como entregado</button>
            </>
          )}
          {estado === "Aprobada" && (
            <>
              <button className="sai-btn sai-btn--primary">Generar certificado</button>
              <button className="sai-btn sai-btn--outline">Solicitar ajuste</button>
            </>
          )}
          {estado === "En revision" && (
            <>
              <button className="sai-btn sai-btn--primary">Aprobar</button>
              <button className="sai-btn sai-btn--outline">Devolver para ajuste</button>
            </>
          )}
          {estado === "Devuelta para ajuste" && (
            <>
              <button className="sai-btn sai-btn--aqua">Notificar al solicitante</button>
              <button className="sai-btn sai-btn--outline">Editar observaciones</button>
            </>
          )}
          {estado === "Borrador" && <button className="sai-btn sai-btn--primary">Enviar a revision</button>}
        </div>
      </article>

      {openCert && (
        <div className="sai-modal__scrim">
          <div className="sai-modal" style={{ maxWidth: 860, maxHeight: "92vh", display: "grid", gridTemplateRows: "auto 1fr auto" }}>
            <div className="sai-modal__wave" style={{ color: "var(--sai-aqua-600)" }} />
            <div className="sai-modal__header">
              <h3 className="sai-modal__title">Certificado {radicado}</h3>
              <button className="sai-modal__close" onClick={() => setOpenCert(false)}>
                x
              </button>
            </div>
            <div className="sai-modal__body" style={{ overflow: "auto" }}>
              <div
                style={{
                  border: "1px solid var(--sai-gray-200)",
                  borderRadius: 12,
                  padding: 18,
                  background: "white",
                }}
              >
                <h4 style={{ textAlign: "center", margin: "2px 0 12px", fontSize: 28 }}>CERTIFICADO LABORAL CON INGRESOS</h4>
                <p style={{ lineHeight: 1.7, marginTop: 0 }}>
                  Documento preliminar para verificacion de contenido. Revise los datos clave antes de la descarga oficial.
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 10 }}>
                  <Cell label="Radicado" value={radicado} />
                  <Cell label="Fecha" value="19/5/2026" />
                  <Cell label="Solicitante" value="Juan Carlos Perez Gonzalez" />
                  <Cell label="Documento" value="CC 1234567890" />
                  <Cell label="Cargo" value="Profesional Universitario Grado 11" />
                  <Cell label="Ingreso" value="14 de marzo de 2018" />
                </div>
                <div style={{ marginTop: 14, border: "1px solid var(--sai-gray-200)", borderRadius: 10, overflow: "hidden" }}>
                  <div style={{ background: "var(--sai-gray-50)", padding: "8px 10px", fontWeight: 700, fontSize: 13 }}>Detalle de ingresos mensuales</div>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                    <tbody>
                      <tr>
                        <td style={cell}>Salario base</td>
                        <td style={cell}>$ 3.500.000</td>
                      </tr>
                      <tr>
                        <td style={cell}>Bonificaciones</td>
                        <td style={cell}>$ 700.000</td>
                      </tr>
                      <tr>
                        <td style={{ ...cell, fontWeight: 700 }}>Total ingresos mensuales</td>
                        <td style={{ ...cell, fontWeight: 700 }}>$ 4.200.000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className="sai-modal__footer">
              <button className="sai-btn sai-btn--ghost" onClick={() => setOpenCert(false)}>
                Cerrar
              </button>
              <button className="sai-btn sai-btn--primary">Descargar certificado</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ border: "1px solid var(--sai-gray-200)", borderRadius: 8, padding: "8px 10px" }}>
      <div style={{ fontSize: 11, color: "var(--fg-muted)", marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: 13, fontWeight: 700, color: "var(--fg-strong)" }}>{value}</div>
    </div>
  );
}

const cell: React.CSSProperties = {
  borderTop: "1px solid var(--sai-gray-200)",
  padding: "8px 10px",
};
