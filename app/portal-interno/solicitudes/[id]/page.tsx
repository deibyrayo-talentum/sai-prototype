import Image from "next/image";
import Link from "next/link";
import { DetalleClientActions } from "./detalle-client";
import { getEstadoBadgeTone, solicitudes, type EstadoSolicitud } from "@/app/prototype-data";
import { InternalAccountMenu } from "@/app/components/internal-account-menu";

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
          <Link className="sai-btn sai-btn--aqua" href="/portal-interno/solicitudes" style={{ justifyContent: "flex-start" }}>
            Solicitudes
          </Link>
          <Link href="/portal-interno/historial" className="sai-btn sai-btn--ghost" style={{ justifyContent: "flex-start" }}>
            Historial de Certificados
          </Link>
        </nav>
        <InternalAccountMenu />
      </aside>

      <section className="proto-main">
        <header className="proto-card" style={{ padding: "12px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: "var(--fs-display-md)", color: "var(--fg-strong)" }}>Detalle de solicitud</h1>
          <EstadoBadge estado={row.estado} />
        </header>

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
