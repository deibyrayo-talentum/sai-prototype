import Image from "next/image";
import Link from "next/link";

type PublicTopNavProps = {
  active: "portal" | "verificar" | "mi-solicitud";
};

export function PublicTopNav({ active }: PublicTopNavProps) {
  return (
    <header style={{ borderBottom: "1px solid var(--sai-gray-200)", background: "var(--sai-white)", padding: "12px 20px" }}>
      <div className="proto-center" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link href="/" className="proto-brand" aria-label="Ir al inicio">
          <Image src="/design-system/assets/logos/sai-color.png" alt="SAI" width={52} height={24} />
          <span>SAI TECH</span>
        </Link>
        <div style={{ display: "flex", gap: 8 }}>
          {active === "portal" || active === "mi-solicitud" ? (
            <span className="sai-btn sai-btn--ghost sai-btn--sm">Portal Solicitante</span>
          ) : (
            <Link href="/portal" className="sai-btn sai-btn--ghost sai-btn--sm">Portal Solicitante</Link>
          )}
          {active === "verificar" ? (
            <span className="sai-btn sai-btn--outline sai-btn--sm">Verificar Certificado</span>
          ) : (
            <Link href="/portal-solicitante/verificar" className="sai-btn sai-btn--outline sai-btn--sm">Verificar Certificado</Link>
          )}
        </div>
      </div>
    </header>
  );
}
