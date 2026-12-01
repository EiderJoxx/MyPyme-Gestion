import { api, qs } from "../utils/api";
import type {
  MovimientoInventario,
  MovimientoInventarioCreate,
  TipoMovimiento,
} from "../types";

export interface FiltroMovimientos {
  insumoId?: number;
  tipo?: TipoMovimiento;
  desde?: string; 
  hasta?: string;
}

export const movimientosService = {
  listar: (f: FiltroMovimientos = {}) =>
    api<MovimientoInventario[]>(`/MovimientosInventario${qs({ ...f })}`),
  registrar: (m: MovimientoInventarioCreate) =>
    api<MovimientoInventario>("/MovimientosInventario", {
      method: "POST",
      body: JSON.stringify(m),
    }),
};