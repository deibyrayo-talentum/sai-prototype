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
    radicado: "TH-2026-000020",
    solicitante: "Paula Andrea Ramos",
    documento: "CC 1144778899",
    tipo: "Certificado con Ingresos",
    estado: "En revision",
    fecha: "22 may 2026",
  },
  {
    radicado: "TH-2026-000019",
    solicitante: "Miguel Esteban Ortiz",
    documento: "CC 1033445566",
    tipo: "Certificado Laboral Completo",
    estado: "Aprobada",
    fecha: "21 may 2026",
  },
  {
    radicado: "TH-2026-000018",
    solicitante: "Diana Milena Contreras",
    documento: "CC 1099887766",
    tipo: "Certificado Laboral Completo",
    estado: "Devuelta para ajuste",
    fecha: "20 may 2026",
  },
  {
    radicado: "TH-2026-000017",
    solicitante: "Jorge Eliecer Acosta",
    documento: "CC 1122334455",
    tipo: "Certificado con Ingresos",
    estado: "Certificado generado",
    fecha: "20 may 2026",
  },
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
  {
    radicado: "TH-2026-000012",
    solicitante: "Sandra Patricia Mena",
    documento: "CC 1055667788",
    tipo: "Certificado Laboral Completo",
    estado: "En revision",
    fecha: "16 may 2026",
  },
  {
    radicado: "TH-2026-000011",
    solicitante: "Ricardo Alonso Tejada",
    documento: "CC 991122334",
    tipo: "Certificado con Ingresos",
    estado: "Aprobada",
    fecha: "15 may 2026",
  },
  {
    radicado: "TH-2026-000010",
    solicitante: "Karen Julieth Cardenas",
    documento: "CC 1088776655",
    tipo: "Certificado Laboral Completo",
    estado: "Certificado generado",
    fecha: "14 may 2026",
  },
  {
    radicado: "TH-2026-000009",
    solicitante: "Felipe Andres Mosquera",
    documento: "CC 1003344556",
    tipo: "Certificado con Ingresos",
    estado: "Devuelta para ajuste",
    fecha: "13 may 2026",
  },
];

export function getEstadoBadgeTone(estado: EstadoSolicitud): "purple" | "warning" | "aqua" | "success" | "default" {
  if (estado === "Certificado generado") return "purple";
  if (estado === "Devuelta para ajuste") return "warning";
  if (estado === "En revision") return "aqua";
  if (estado === "Aprobada") return "success";
  return "default";
}
