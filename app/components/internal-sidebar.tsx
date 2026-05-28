import Image from "next/image";
import Link from "next/link";
import { InternalAccountMenu } from "@/app/components/internal-account-menu";

type InternalSidebarProps = {
  active: "solicitudes" | "historial";
};

export function InternalSidebar({ active }: InternalSidebarProps) {
  return (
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
        {active === "solicitudes" ? (
          <span className="sai-btn sai-btn--aqua" style={{ justifyContent: "flex-start" }}>Solicitudes</span>
        ) : (
          <Link className="sai-btn sai-btn--ghost" href="/portal-interno/solicitudes" style={{ justifyContent: "flex-start" }}>
            Solicitudes
          </Link>
        )}
        {active === "historial" ? (
          <span className="sai-btn sai-btn--aqua" style={{ justifyContent: "flex-start" }}>Historial de Certificados</span>
        ) : (
          <Link href="/portal-interno/historial" className="sai-btn sai-btn--ghost" style={{ justifyContent: "flex-start" }}>
            Historial de Certificados
          </Link>
        )}
      </nav>
      <InternalAccountMenu />
    </aside>
  );
}
