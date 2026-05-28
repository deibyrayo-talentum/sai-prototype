import Link from "next/link";

export default async function SoportePagoPage({
  searchParams,
}: {
  searchParams: Promise<{ radicado?: string }>;
}) {
  const { radicado = "TH-2026-000016" } = await searchParams;

  return (
    <main style={{ minHeight: "100vh", background: "#121417", color: "#f4f6fa", padding: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <strong>Certificado Laboral con Ingresos</strong>
        <Link className="sai-btn sai-btn--outline sai-btn--sm" href={`/portal-interno/solicitudes/${radicado}`}>
          Cerrar visor
        </Link>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: 12, minHeight: "calc(100vh - 80px)" }}>
        <aside style={{ background: "#1b2027", borderRadius: 12, padding: 10 }}>
          <div style={{ fontSize: 12, marginBottom: 10, color: "#a8b1c2" }}>Paginas</div>
          <div style={{ display: "grid", gap: 8 }}>
            <div style={{ background: "#2b3442", border: "1px solid #3b4760", borderRadius: 8, height: 140 }} />
            <div style={{ background: "#2b3442", border: "1px solid #3b4760", borderRadius: 8, height: 140 }} />
          </div>
        </aside>
        <section style={{ background: "#1b2027", borderRadius: 12, padding: 20, display: "grid", placeItems: "center" }}>
          <div style={{ width: "min(760px,90%)", background: "white", minHeight: "92%", borderRadius: 8, color: "#202734", padding: 26 }}>
            <h1 style={{ textAlign: "center", fontFamily: "serif", marginTop: 4 }}>CERTIFICADO LABORAL CON INGRESOS</h1>
            <p style={{ lineHeight: 1.8 }}>
              El Departamento de Talento Humano de la Gobernacion del Departamento Archipielago de San Andres,
              Providencia y Santa Catalina certifica que Juan Carlos Perez Gonzalez se encuentra vinculado a esta
              entidad en el cargo de Profesional Universitario Grado 11.
            </p>
            <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 20 }}>
              <tbody>
                <tr><td style={cell}>Cargo actual</td><td style={cell}>Profesional Universitario Grado 11</td></tr>
                <tr><td style={cell}>Fecha de ingreso</td><td style={cell}>14 de marzo de 2018</td></tr>
                <tr><td style={cell}>Total ingresos mensuales</td><td style={cell}>$ 4.590.000</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}

const cell: React.CSSProperties = {
  border: "1px solid #d8deea",
  padding: "8px 10px",
  fontSize: 13,
};
