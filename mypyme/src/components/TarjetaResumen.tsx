import React from "react";
import "../css/TarjetaResumen.css";
export interface TarjetaResumenProps {
  titulo: string;
  valor: string | number;
  subtexto?: string;
  tendencia?: string; 
  esPositivo?: boolean; 
  icono?: React.ReactNode;
}

export const TarjetaResumen: React.FC<TarjetaResumenProps> = ({
  titulo,
  valor,
  subtexto,
  tendencia,
  esPositivo = true,
  icono,
}) => {
  return (
    <div className="tarjeta-resumen">
      <div className="tarjeta-header">
        <span className="tarjeta-titulo">{titulo}</span>
        {icono && <div className="tarjeta-icono">{icono}</div>}
      </div>

      <div className="tarjeta-cuerpo">
        <h3 className="tarjeta-valor">{valor}</h3>
      </div>

      {(subtexto || tendencia) && (
        <div className="tarjeta-footer">
          {tendencia && (
            <span
              className={`tarjeta-tendencia ${esPositivo ? "positivo" : "negativo"}`}
            >
              {tendencia}
            </span>
          )}
          {subtexto && <span className="tarjeta-subtexto">{subtexto}</span>}
        </div>
      )}
    </div>
  );
};
export default TarjetaResumen;
