import { Link } from "react-router-dom";
import "../../css/NoEncontrada.css";

const numeroWhatsApp = import.meta.env.VITE_WHATSAPP_NUMERO as string;

export default function NoEncontrada() {
  return (
    <section className="nf-seccion">
      <div className="container text-center">
        <div className="nf-icono" aria-hidden="true">
          🏝️
        </div>
        <h1 className="nf-codigo">404</h1>
        <h2 className="nf-titulo">Esta página se la llevó la marea</h2>
        <p className="nf-texto">
          La dirección que buscas no existe o fue movida. Vuelve al inicio para
          seguir explorando Playa Aescondidas.
        </p>
        <div className="nf-acciones">
          <Link to="/" className="btn nf-btn-primario">
            Volver al inicio
          </Link>
          <a
            href={`https://wa.me/${numeroWhatsApp}`}
            target="_blank"
            rel="noreferrer"
            className="btn nf-btn-secundario"
          >
            Escríbenos por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}