import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="proto-shell" style={{ display: "grid", placeItems: "center" }}>
      <section className="proto-center" style={{ padding: "40px 0" }}>
        <div className="proto-card" style={{ padding: 44, textAlign: "center" }}>
          <div className="proto-brand" style={{ justifyContent: "center", marginBottom: 20 }}>
            <Image
              src="/design-system/assets/logos/sai-color.png"
              alt="SAI"
              width={72}
              height={34}
            />
            <span>SAI TECH</span>
          </div>

          <h1
            style={{
              margin: "0 0 8px",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem,4vw,3.2rem)",
              color: "var(--sai-navy-900)",
              letterSpacing: "-0.015em",
            }}
          >
            Sistema de gestion de certificados laborales
          </h1>
          <p style={{ margin: "0 0 30px", color: "var(--fg-muted)", fontSize: 15 }}>
            Seleccione el tipo de acceso para continuar.
          </p>

          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link className="sai-btn sai-btn--primary sai-btn--lg" href="/portal">
              Soy solicitante
            </Link>
            <Link className="sai-btn sai-btn--outline sai-btn--lg" href="/login">
              Portal Interno TH
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
