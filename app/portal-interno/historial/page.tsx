import Image from "next/image";
import Link from "next/link";
import { solicitudes } from "@/app/prototype-data";
import { InternalAccountMenu } from "@/app/components/internal-account-menu";

export default function HistorialPage() {
  return (
    <main className="proto-layout-internal">
      <aside className="proto-sidebar">
        <Link href="/" className="proto-brand" style={{ marginBottom: 20 }} aria-label="Ir al inicio">
          <Image src="/design-system/assets/logos/sai-color.png" alt="SAI" width={54} height={24} />
          <span>SAI TECH</span>
        </Link>
        <div style={{ marginBottom: 14, fontSize: 11, fontWeight: 800, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--fg-muted)" }}>
          Menu principal
        </div>
        <nav style={{ display: "grid", gap: 8 }}>
          <Link href="/portal-interno/solicitudes" className="sai-btn sai-btn--ghost" style={{ justifyContent: "flex-start" }}>
            Solicitudes
          </Link>
          <span className="sai-btn sai-btn--aqua" style={{ justifyContent: "flex-start" }}>Historial de Certificados</span>
        </nav>
        <InternalAccountMenu />
      </aside>

      <section className="proto-main">
        <header className="proto-card" style={{ padding: "14px 20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <h1 style={{ margin: 0, fontFamily: "var(--font-display)", color: "var(--fg-strong)", fontSize: "var(--fs-display-md)" }}>Historial de Certificados</h1>
            <div style={{ fontSize: 12, color: "var(--fg-muted)" }}>{solicitudes.length} registros</div>
          </div>
        </header>
        <div className="proto-card" style={{ overflow: "hidden" }}>
          <table className="proto-table">
            <thead>
              <tr>
                <th>Radicado</th>
                <th>Solicitante</th>
                <th>Tipo</th>
                <th>Estado</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {solicitudes.map((row) => (
                <tr key={row.radicado}>
                  <td style={{ fontFamily: "var(--font-mono)", color: "var(--sai-navy-800)", fontWeight: 700 }}>{row.radicado}</td>
                  <td>{row.solicitante}</td>
                  <td>{row.tipo}</td>
                  <td>{row.estado}</td>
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
