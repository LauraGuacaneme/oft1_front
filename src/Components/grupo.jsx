import React, { useState, useEffect } from 'react';
import '../Styles/grupo.css';

function Grupo(props) {
  const [equipos, setEquipos] = useState([
    { nombre: props.equipo1.nombre_equipo, puntos: props.equipo1.puntaje, color: props.equipo1.color_equipo },
    { nombre: props.equipo2.nombre_equipo, puntos: props.equipo2.puntaje, color: props.equipo2.color_equipo },
    { nombre: props.equipo3.nombre_equipo, puntos: props.equipo3.puntaje, color: props.equipo3.color_equipo },
    { nombre: props.equipo4.nombre_equipo, puntos: props.equipo4.puntaje, color: props.equipo4.color_equipo },
    { nombre: props.equipo5.nombre_equipo, puntos: props.equipo5.puntaje, color: props.equipo5.color_equipo },
  ]);

  const [grupo, setGrupo] = useState(props.grupo);

  useEffect(() => {
    // Ordena el arreglo de equipos por puntajes de forma descendente
    equipos.sort((a, b) => b.puntos - a.puntos);
    setEquipos([...equipos]); // Actualiza el estado con el arreglo ordenado
  }, []);

  const fase = localStorage.getItem("fase");

  return (
    <div id='grupo' className={grupo === 'B' ? 'espejo' : ''}>
      {equipos.map((equipo, index) => (
        <div key={index} id='equipo-puntaje'>
          {/* <div id='equipo' style={{borderRight: `5px solid ${equipo.color}`}}> */}
          <div
            id="equipo"
            style={{
              backgroundColor: (index == 4 && fase > 1) ? "#ce4747ce" : "",
              borderRadius: "0px 0px 0px 20px", 
              borderRight: `5px solid ${equipo.color}`
            }}
          >
            <p>{equipo.nombre}</p>
          </div>
          <div id='puntos'>
            <h2>{equipo.puntos}</h2>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Grupo;
