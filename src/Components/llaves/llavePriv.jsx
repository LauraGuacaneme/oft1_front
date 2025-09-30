import '../../Styles/llaves.css';
import React, { useState } from 'react';

function LlavePriv(props) {
  const [equipo1] = useState(props.equipo1.nombre_equipo);
  const [equipo2] = useState(props.equipo2.nombre_equipo);
  const [puntos1] = useState(props.equipo1.puntaje || 0);
  const [puntos2] = useState(props.equipo2.puntaje || 0);
  const orientacion = props.orientacion;

  // const equipos = props.opciones; // Lista de equipos [{}
  const [equipos, setEquipos] = useState([
    { nombre: equipo1, puntos: puntos1 },
    { nombre: equipo2, puntos: puntos2 },
  ]);

  const fase = localStorage.getItem('fase');

  return (
    <div id="llave" className={orientacion === "right" ? 'espejo' : ''}>
      {equipos.map((equipo, index) => (
        <div key={index} className="equipo-puntaje-llave">
          <div
            id="equipo"
            style={{
              backgroundColor: 
              (fase > 1) ? ( (index === 0 ) ? ((equipos[0].puntos < equipos[1].puntos) ? "red" : "") : ((equipos[1].puntos < equipos[0].puntos) ? "red" : "")) : '',
              borderRadius: (index === 0 ) ? "20px 0px 0px 0px" : "0px 0px 0px 20px" 
            }}
          >
            <p>{equipo.nombre}</p>
          </div>
          <div className="puntos-llave">
            <input
              type="number"
              step="1"
              value={equipo.puntos}
              onChange={(e) => {
                equipo.puntos = e.target.value;
                setEquipos([...equipos]);
                props.updatePuntaje(equipo);
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default LlavePriv;
