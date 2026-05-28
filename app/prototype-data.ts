export type EstadoSolicitud =
  | "Borrador"
  | "En revision"
  | "Devuelta para ajuste"
  | "Aprobada"
  | "Certificado generado";

export type Solicitud = {
  radicado: string;
  solicitante: string;
  documento: string;
  tipo: string;
  estado: EstadoSolicitud;
  fecha: string;
};

export const solicitudes: Solicitud[] = [
  {
    radicado: "TH-2026-000016",
    solicitante: "Juan Carlos Perez Gonzalez",
    documento: "CC 1234567890",
    tipo: "Certificado Laboral Completo",
    estado: "Certificado generado",
    fecha: "19 may 2026",
  },
  {
    radicado: "TH-2026-000015",
    solicitante: "Maria Alejandra Ruiz",
    documento: "CC 1000123456",
    tipo: "Certificado Laboral Completo",
    estado: "Devuelta para ajuste",
    fecha: "18 may 2026",
  },
  {
    radicado: "TH-2026-000014",
    solicitante: "Lina Martinez Polo",
    documento: "CC 1000987654",
    tipo: "Certificado con Ingresos",
    estado: "En revision",
    fecha: "18 may 2026",
  },
  {
    radicado: "TH-2026-000013",
    solicitante: "Carlos Navarro",
    documento: "CC 887766554",
    tipo: "Certificado Laboral Completo",
    estado: "Aprobada",
    fecha: "17 may 2026",
  },
];

export function getEstadoBadgeTone(estado: EstadoSolicitud): "purple" | "warning" | "aqua" | "success" | "default" {
  if (estado === "Certificado generado") return "purple";
  if (estado === "Devuelta para ajuste") return "warning";
  if (estado === "En revision") return "aqua";
  if (estado === "Aprobada") return "success";
  return "default";
}
