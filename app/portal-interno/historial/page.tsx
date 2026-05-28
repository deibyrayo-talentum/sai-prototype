import { solicitudes } from "@/app/prototype-data";
import { InternalSidebar } from "@/app/components/internal-sidebar";
import { InternalSectionHeader } from "@/app/components/internal-section-header";

export default function HistorialPage() {
  return (
    <main className="proto-layout-internal">
      <InternalSidebar active="historial" />

      <section className="proto-main">
        <InternalSectionHeader
          title="Historial de Certificados"
          right={<div style={{ fontSize: 12, color: "var(--fg-muted)" }}>{solicitudes.length} registros</div>}
        />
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
            <tfoot>
              <tr>
                <td colSpan={3}>Mostrando {solicitudes.length} registros</td>
                <td colSpan={2} style={{ textAlign: "right" }}>Historial tabulado al pie de la tabla</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    </main>
  );
}
