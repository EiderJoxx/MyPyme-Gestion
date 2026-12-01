import React, { useMemo } from "react";
import { TarjetaResumen } from "../../components/TarjetaResumen";
import { useGastos } from "../../hooks/useGastos";
import { useInventario } from "../../hooks/useInventario";
import { useRestauranteBar } from "../../hooks/useRestauranteBar";
import { useReservas } from "../../hooks/useReservas";
import { useAuth } from "../../auth/useAuth";
import { dinero } from "../../utils/formato";
import { esDeHoy, totalOrden } from "../../utils/ordenes"; 
import { ocupa } from "../../utils/reservas"; 

export const Inicio: React.FC = () => {
  const { gastos } = useGastos();
  const { insumos } = useInventario();
  const { ordenes } = useRestauranteBar();
  const { reservas } = useReservas();
  const { usuarios } = useAuth();

  const ventasHoy = useMemo(() => {
    return ordenes
      .filter((o) => o.estado === "Cerrada" && esDeHoy(o.fecha))
      .reduce((suma, o) => suma + totalOrden(o), 0);
  }, [ordenes]);

  
  const insumosBajos = useMemo(() => {
    return insumos.filter((i) => i.stock <= i.stockMinimo).length;
  }, [insumos]);

  const gastosMes = useMemo(() => {
    return gastos.reduce((acc, g) => acc + g.monto, 0);
  }, [gastos]);

  const reservasActivas = useMemo(() => {
    return reservas.filter(ocupa).length;
  }, [reservas]);

  return (
    <div className="dashboard-inicio">
      <div className="mb-4">
        <h2 className="mb-1">Resumen de Gestión</h2>
        <p className="text-secondary mb-0">Vista rápida del estado de tu negocio hoy.</p>
      </div>

      <div className="row g-4 mt-2">
        <div className="col-md-6 col-xl-3">
          <TarjetaResumen
            titulo="Ventas de Hoy"
            valor={dinero(ventasHoy)}
            subtexto="Restaurante y Bar"
          />
        </div>

        <div className="col-md-6 col-xl-3">
          <TarjetaResumen
            titulo="Reservas Activas"
            valor={reservasActivas.toString()}
            subtexto={`de ${reservas.length} en total`}
          />
        </div>

        <div className="col-md-6 col-xl-3">
          <TarjetaResumen
            titulo="Insumos en Stock"
            valor={insumos.length.toString()}
            tendencia={insumosBajos > 0 ? `${insumosBajos} por agotarse` : "Todo en orden"}
            esPositivo={insumosBajos === 0}
          />
        </div>

        <div className="col-md-6 col-xl-3">
          <TarjetaResumen
            titulo="Gastos del Mes"
            valor={dinero(gastosMes)}
            subtexto={`${usuarios.length} usuarios registrados`}
          />
        </div>
      </div>
    </div>
  );
};

export default Inicio;