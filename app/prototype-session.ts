import type { EstadoSolicitud, Solicitud } from "@/app/prototype-data";

export type PrototypeDraft = {
  radicado: string;
  solicitante: string;
  documento: string;
  tipo: string;
  estado: EstadoSolicitud;
  fecha: string;
  email: string;
  telefono: string;
  observaciones: string;
};

export const LATEST_REQUEST_KEY = "saiPrototypeLatestRequest";

export function toSolicitudRow(draft: PrototypeDraft): Solicitud {
  return {
    radicado: draft.radicado,
    solicitante: draft.solicitante,
    documento: draft.documento,
    tipo: draft.tipo,
    estado: draft.estado,
    fecha: draft.fecha,
  };
}
