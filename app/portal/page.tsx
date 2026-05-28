"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LATEST_REQUEST_KEY, type PrototypeDraft } from "@/app/prototype-session";

type Step = 1 | 2;

export default function PortalWizardPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [docType, setDocType] = useState("Cedula de Ciudadania (CC)");
  const [docNumber, setDocNumber] = useState("");
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [verifyError, setVerifyError] = useState("");
  const [verified, setVerified] = useState(false);
  const [globalError, setGlobalError] = useState(false);

  const [certType, setCertType] = useState("Certificado Laboral Completo");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [obs, setObs] = useState("");
  const [submitLoading, setSubmitLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; phone?: string }>({});
  const [created, setCreated] = useState(false);

  function onVerify() {
    setVerifyError("");
    setVerifyLoading(true);
    setTimeout(() => {
      setVerifyLoading(false);
      if (docNumber.trim() === "1144176966") {
        setVerifyError("El documento no fue encontrado en la base de datos de funcionarios. Por favor comuniquese con el departamento de Talento Humano.");
        return;
      }
      if (docNumber.trim() === "0000") {
        setGlobalError(true);
        return;
      }
      setVerified(true);
      setStep(2);
      setEmail("manuelplaza719@gmail.com");
      setPhone("3226520483");
      setObs("Es urgente, es para un alquiler");
    }, 700);
  }

  function onCreate() {
    const nextErrors: { email?: string; phone?: string } = {};
    if (!email.trim()) nextErrors.email = "El correo electronico es obligatorio";
    if (!phone.trim()) nextErrors.phone = "El telefono de contacto es obligatorio";
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setSubmitLoading(true);
    setTimeout(() => {
      setSubmitLoading(false);
      setCreated(true);
      const now = new Date();
      const radicado = `TH-2026-${String(Math.floor(Math.random() * 9000) + 1000).padStart(6, "0")}`;
      const draft: PrototypeDraft = {
        radicado,
        solicitante: "Juan Carlos Perez Gonzalez",
        documento: `CC ${docNumber.trim() || "1234567890"}`,
        tipo: certType,
        estado: "Borrador",
        fecha: `${String(now.getDate()).padStart(2, "0")} may 2026`,
        email,
        telefono: phone,
        observaciones: obs,
      };
      localStorage.setItem(LATEST_REQUEST_KEY, JSON.stringify(draft));
      router.push("/portal-solicitante/mi-solicitud");
    }, 700);
  }

  if (globalError) {
    return (
      <main className="proto-shell">
        <TopNav />
        <section className="proto-center" style={{ maxWidth: 980, padding: "28px 0" }}>
          <div className="sai-alert sai-alert--danger">
            <p className="sai-alert__title" style={{ margin: 0 }}>No se pudo cargar la solicitud.</p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="proto-shell">
      <TopNav />
      <section className="proto-center" style={{ maxWidth: 980, padding: "28px 0", display: "grid", gap: 14 }}>
        <h1 style={{ margin: "0 0 4px", fontFamily: "var(--font-display)", color: "var(--fg-strong)" }}>Portal Solicitante</h1>
        <p style={{ margin: 0, color: "var(--fg-muted)" }}>
          Solicite su certificado laboral en pocos pasos. Primero verifique su identidad y luego seleccione el tipo de certificado.
        </p>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <StepBubble active done={step > 1}>1</StepBubble><strong style={{ color: "var(--sai-navy-800)" }}>Verificar identidad</strong>
          <span style={{ width: 62, height: 1, background: step > 1 ? "var(--sai-success)" : "var(--sai-gray-200)" }} />
          <StepBubble active={step === 2}>2</StepBubble><strong style={{ color: step === 2 ? "var(--sai-navy-800)" : "var(--fg-muted)" }}>Solicitar certificado</strong>
        </div>

        {step === 1 && (
          <article className="proto-card" style={{ padding: 28 }}>
            <h2 style={{ marginTop: 0, color: "var(--fg-strong)" }}>Verificar identidad</h2>
            <p style={{ color: "var(--fg-muted)", maxWidth: 620 }}>
              Ingrese su tipo y numero de documento para confirmar que esta registrado como funcionario de la Gobernacion.
            </p>
            {verifyError && <div className="sai-alert sai-alert--danger" style={{ marginBottom: 10 }}><p className="sai-alert__body">{verifyError}</p></div>}
            <label className="sai-field" style={{ marginBottom: 12 }}>
              <span className="sai-field__label">Tipo de documento</span>
              <select className="sai-select" value={docType} onChange={(e) => setDocType(e.target.value)}>
                <option>Cedula de Ciudadania (CC)</option>
                <option>Tarjeta de Identidad (TI)</option>
                <option>Pasaporte</option>
              </select>
            </label>
            <label className="sai-field">
              <span className="sai-field__label">Numero de documento</span>
              <input className="sai-input" value={docNumber} onChange={(e) => setDocNumber(e.target.value)} placeholder="Ej: 12345678" />
            </label>
            <button className="sai-btn sai-btn--primary" style={{ marginTop: 12 }} onClick={onVerify} disabled={verifyLoading}>
              {verifyLoading ? "Validando..." : "Verificar identidad"}
            </button>
          </article>
        )}

        {step === 2 && (
          <>
            {verified && (
              <div className="sai-alert sai-alert--success" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <p className="sai-alert__title" style={{ margin: 0 }}>Juan Carlos Perez Gonzalez · CC 1234567890 · activo</p>
                <button className="sai-btn sai-btn--ghost sai-btn--sm" onClick={() => { setStep(1); setVerified(false); }}>
                  Cambiar
                </button>
              </div>
            )}
            <article className="proto-card" style={{ padding: 28 }}>
              <h2 style={{ marginTop: 0, color: "var(--fg-strong)" }}>Solicitar certificado</h2>
              <label className="sai-field" style={{ marginBottom: 12 }}>
                <span className="sai-field__label">Tipo de certificado</span>
                <select className="sai-select" value={certType} onChange={(e) => setCertType(e.target.value)}>
                  <option>Certificado Laboral Completo</option>
                  <option>Certificado con Ingresos</option>
                </select>
              </label>
              <label className="sai-field" style={{ marginBottom: 8 }}>
                <span className="sai-field__label">Correo electronico</span>
                <input className="sai-input" value={email} onChange={(e) => setEmail(e.target.value)} />
                {fieldErrors.email && <span className="sai-field__error">{fieldErrors.email}</span>}
              </label>
              <label className="sai-field" style={{ marginBottom: 8 }}>
                <span className="sai-field__label">Telefono de contacto</span>
                <input className="sai-input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="3XX XXX XXXX" />
                {fieldErrors.phone && <span className="sai-field__error">{fieldErrors.phone}</span>}
              </label>
              <label className="sai-field">
                <span className="sai-field__label">Observaciones (opcional)</span>
                <textarea className="sai-textarea" value={obs} onChange={(e) => setObs(e.target.value)} />
              </label>
              <button className="sai-btn sai-btn--primary" style={{ marginTop: 12 }} onClick={onCreate} disabled={submitLoading}>
                {submitLoading ? "Creando solicitud..." : "Crear solicitud"}
              </button>
              {created && <div className="sai-alert sai-alert--success" style={{ marginTop: 14 }}><p className="sai-alert__title" style={{ margin: 0 }}>Solicitud creada correctamente</p></div>}
            </article>
          </>
        )}
      </section>
    </main>
  );
}

function TopNav() {
  return (
    <header style={{ borderBottom: "1px solid var(--sai-gray-200)", background: "var(--sai-white)", padding: "12px 20px" }}>
      <div className="proto-center" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Link href="/" className="proto-brand" aria-label="Ir al inicio">
          <Image src="/design-system/assets/logos/sai-color.png" alt="SAI" width={52} height={24} />
          <span>SAI TECH</span>
        </Link>
        <div style={{ display: "flex", gap: 8 }}>
          <span className="sai-btn sai-btn--ghost sai-btn--sm">Portal Solicitante</span>
          <Link href="/portal-solicitante/verificar" className="sai-btn sai-btn--outline sai-btn--sm">Verificar Certificado</Link>
        </div>
      </div>
    </header>
  );
}

function StepBubble({ children, active, done }: { children: React.ReactNode; active?: boolean; done?: boolean }) {
  return (
    <span
      style={{
        width: 36,
        height: 36,
        borderRadius: 999,
        display: "grid",
        placeItems: "center",
        fontWeight: 800,
        color: "white",
        background: done ? "var(--sai-success)" : active ? "var(--sai-aqua-600)" : "var(--sai-gray-300)",
      }}
    >
      {done ? "✓" : children}
    </span>
  );
}
