"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [user, setUser] = useState("revisor_th");
  const [password, setPassword] = useState("********");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      if (user.trim().toLowerCase() === "error") {
        setLoading(false);
        setError("Credenciales invalidas. Verifique su usuario y contrasena.");
        return;
      }
      router.push("/portal-interno/solicitudes");
    }, 700);
  }

  return (
    <main className="proto-shell" style={{ display: "grid", placeItems: "center" }}>
      <section className="proto-center" style={{ maxWidth: 560, padding: "36px 0" }}>
        <div style={{ textAlign: "center", marginBottom: 22 }}>
          <div className="proto-brand" style={{ justifyContent: "center", marginBottom: 8 }}>
            <Image src="/design-system/assets/logos/sai-color.png" alt="SAI" width={64} height={30} />
            <span>SAI TECH</span>
          </div>
          <p style={{ margin: 0, color: "var(--fg-muted)", fontSize: 14 }}>Portal Interno - Talento Humano</p>
        </div>

        <form className="proto-card" style={{ padding: 28, display: "grid", gap: 14 }} onSubmit={onSubmit}>
          <h1 style={{ marginTop: 0, marginBottom: 4, fontFamily: "var(--font-display)", color: "var(--fg-strong)" }}>Iniciar sesion</h1>
          {error && <div className="sai-alert sai-alert--danger"><p className="sai-alert__body">{error}</p></div>}
          <label className="sai-field">
            <span className="sai-field__label">Usuario</span>
            <input className="sai-input" value={user} onChange={(e) => setUser(e.target.value)} />
          </label>
          <label className="sai-field">
            <span className="sai-field__label">Contrasena</span>
            <input className="sai-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
          <button className="sai-btn sai-btn--primary sai-btn--block" disabled={loading} type="submit">
            {loading ? "Ingresando..." : "Ingresar"}
          </button>
        </form>

        <p style={{ textAlign: "center", color: "var(--fg-subtle)", fontSize: 13, marginTop: 18 }}>
          Gobernacion de San Andres - Sistema de Certificados Laborales
        </p>
      </section>
    </main>
  );
}
