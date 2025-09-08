import React, { useState } from "react";

function ButtonForm(){
    const [showForm, setShowForm] = useState(false);

    const manageClick = () => {
        setShowForm(true);
    };

    return (
        <div>
            {!showForm && (
                <button onClick={manageClick}>Mostrar Formulario</button>
            )}
            {showForm && (
                
                <form>
                <label>
                    Nombre:
                    <input type="text" name="nombre" />
                </label>
                <br />
                <label>
                    Email:
                    <input type="email" name="email" />
                </label>
                <br />
                <button type="submit">Enviar</button>
                </form>
            )}
        </div>
    );
}

export default ButtonForm;

