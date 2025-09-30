import React, { useState, useEffect } from "react";
import "../Styles/grupo.css";

function GrupoPriv(props) {
  const [equipo1] = useState(props.equipo1.nombre_equipo);
  const [equipo2] = useState(props.equipo2.nombre_equipo);
  const [equipo3] = useState(props.equipo3.nombre_equipo);
  const [equipo4] = useState(props.equipo4.nombre_equipo);
  const [equipo5] = useState(props.equipo5.nombre_equipo);

  const [puntos1] = useState(props.equipo1.puntaje);
  const [puntos2] = useState(props.equipo2.puntaje);
  const [puntos3] = useState(props.equipo3.puntaje);
  const [puntos4] = useState(props.equipo4.puntaje);
  const [puntos5] = useState(props.equipo5.puntaje);

  const [equipos, setEquipos] = useState([
    { nombre: equipo1, puntos: puntos1 },
    { nombre: equipo2, puntos: puntos2 },
    { nombre: equipo3, puntos: puntos3 },
    { nombre: equipo4, puntos: puntos4 },
    { nombre: equipo5, puntos: puntos5 },
  ]);

  const [grupo] = useState(props.grupo);

  useEffect(() => {
    // Ordena el arreglo de equipos por puntajes de forma descendente
    equipos.sort((a, b) => b.puntos - a.puntos);
    setEquipos([...equipos]); // Actualiza el estado con el arreglo ordenado
  }, []);

  const fase = localStorage.getItem("fase");

  return (
    <div id="grupo" className={grupo == "B" ? "espejo" : ""}>
      {equipos.map((equipo, index) => (
        <div key={index} id="equipo-puntaje">
          <div
            id="equipo"
            style={{
              backgroundColor: (index == 4 && fase > 1) ? "red" : "",
              borderRadius: "0px 0px 0px 20px", 
              // borderRightColor:''
            }}
          >
            <p>{equipo.nombre}</p>
          </div>
          <div id="puntos">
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

export default GrupoPriv;
