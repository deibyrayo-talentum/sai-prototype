import { DetalleClientActions } from "./detalle-client";
import { getEstadoBadgeTone, solicitudes, type EstadoSolicitud } from "@/app/prototype-data";
import { InternalSidebar } from "@/app/components/internal-sidebar";
import { InternalSectionHeader } from "@/app/components/internal-section-header";

function EstadoBadge({ estado }: { estado: EstadoSolicitud }) {
  const tone = getEstadoBadgeTone(estado);
  if (tone === "purple") {
    return <span className="sai-badge" style={{ background: "#f0e9ff", color: "#6a42b8" }}>{estado}</span>;
  }
  if (tone === "warning") return <span className="sai-badge sai-badge--warning">{estado}</span>;
  if (tone === "aqua") return <span className="sai-badge sai-badge--aqua">{estado}</span>;
  if (tone === "success") return <span className="sai-badge sai-badge--success">{estado}</span>;
  return <span className="sai-badge">{estado}</span>;
}

export default async function DetalleSolicitudInternaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const row = solicitudes.find((item) => item.radicado === id) ?? solicitudes[0];

  return (
    <main className="proto-layout-internal">
      <InternalSidebar active="solicitudes" />

      <section className="proto-main">
        <InternalSectionHeader title="Detalle de solicitud" right={<EstadoBadge estado={row.estado} />} />

        <article className="proto-card" style={{ padding: 20 }}>
          <h2 style={{ margin: 0, color: "var(--fg-strong)", fontSize: 21 }}>Datos de la solicitud</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 10 }}>
            <Dato label="Radicado" value={row.radicado} />
            <Dato label="Nombre" value={row.solicitante} />
            <Dato label="Documento" value={row.documento} />
            <Dato label="Tipo de certificado" value={row.tipo} />
            <Dato label="Estado" value={<EstadoBadge estado={row.estado} />} />
            <Dato label="Fecha radicacion" value="19/5/2026" />
            <Dato label="Email" value="manuelplaza719@gmail.com" />
            <Dato label="Telefono" value="3226520483" />
          </div>
        </article>
        <DetalleClientActions estado={row.estado} radicado={row.radicado} />
      </section>
    </main>
  );
}

function Dato({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <div style={{ fontSize: 13, color: "var(--fg-muted)" }}>{label}</div>
      <div style={{ fontSize: 15, fontWeight: 700, color: "var(--fg-strong)", marginTop: 2 }}>{value}</div>
    </div>
  );
}
