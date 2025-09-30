import React, { useState } from "react";
import '../../Styles/tarjetas.css';

function Tarjeta(props) {
    const [equipo, setEquipo] = useState(props.equipo);

    const handleInputChange = (event) => {
        const updatedEquipo = {
            ...equipo,
            nombre_equipo: event.target.value,
        };
        setEquipo(updatedEquipo);

        // Llama a la función proporcionada por TeamsPriv para pasar los datos actualizados
        props.onEquipoUpdate(updatedEquipo);
    };

    return (
        <div id='tarjeta-container' style={{ borderTopColor: equipo.color_hex }}>
            <input
                type="text"
                value={equipo.nombre_equipo}
                onChange={handleInputChange}
                disabled={props.inputState}
            />
        </div>
    )
}

export default Tarjeta;