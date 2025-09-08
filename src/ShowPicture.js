import React, { useState } from "react";
import logo from "./logo.svg"; // Importa la imagen

function ShowPicture() {
  const [mostrarImagen, setMostrarImagen] = useState(false);

  const manejarClick = () => {
    setMostrarImagen(true);
  };

  const OffManejarClick = () => {
  setMostrarImagen(false);
  };

  return (
    <div>
        <div>
        <button onClick={manejarClick}>Mostrar imagen</button> 
        <button onClick={OffManejarClick}>Resetear</button>
      </div>

      {mostrarImagen && (
        <img
          src={logo}
          alt="Logo"
          style={{ marginTop: "20px", width: "200px" }}
        />
      )}
    </div>
  );
}

export default ShowPicture;
