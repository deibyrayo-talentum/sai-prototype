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
          <div className="sai-modal" style={{ maxWidth: 900 }}>
            <div className="sai-modal__wave" style={{ color: "var(--sai-aqua-600)" }} />
            <div className="sai-modal__header">
              <h3 className="sai-modal__title">Certificado {radicado}</h3>
              <button className="sai-modal__close" onClick={() => setOpenCert(false)}>
                x
              </button>
            </div>
            <div className="sai-modal__body">
              <div
                style={{
                  border: "1px solid var(--sai-gray-200)",
                  borderRadius: 12,
                  padding: 16,
                  background: "white",
                  minHeight: 420,
                }}
              >
                <h4 style={{ textAlign: "center", marginTop: 6 }}>CERTIFICADO LABORAL CON INGRESOS</h4>
                <p style={{ lineHeight: 1.8 }}>
                  Documento preliminar para verificacion de contenido. Desde este modal se valida la
                  informacion principal antes de descarga oficial.
                </p>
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
