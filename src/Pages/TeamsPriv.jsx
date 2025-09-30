import React, { useState, useEffect } from "react";
import Banner from "../Components/banner";
import Tarjeta from "../Components/tarjetas/tarjetas";
import "../Styles/teams.css";
import axios from "axios";

const equipoUrl = "http://127.0.0.1:8000/api/equipos";

function TeamsPriv() {
  const [equipos, setEquipos] = useState([]);
  const [equipoEditado, setEquipoEditado] = useState(Array(10).fill(false));

  const getAllEquipos = async () => {
    axios
      .get(equipoUrl)
      .then((response) => {
        setEquipos(response.data.data);
        equipos.sort((a, b) => a.id_equipo - b.id_equipo);
      })
      .catch((error) => {
        // Handle error
        if (error.response) {
          // The request was made, but the server responded with an error status code
          console.error("Response error:", error.response.data);
        } else if (error.request) {
          // The request was made, but no response was received
          console.error("No response");
        } else {
          console.log(error);
        }
      });
  };

  useEffect(() => {
    getAllEquipos();
  }, []);

  const [textoBoton, setTextoBoton] = useState("Editar");
  const [enableInput, setEnableInput] = useState(true);

  const cambiarTextoDelBoton = () => {
    if (textoBoton == "Editar") {
      setTextoBoton("Listo");
      setEnableInput(false);
    } else {
      setTextoBoton("Editar");
      setEnableInput(true);
      // Guardar los datos editados cuando se vuelve a "Editar"
      if (equipoEditado) {
        guardarDatosEditados();
      }
    }
  };

  const guardarDatosEditados = () => {
    // Recorre el estado equipoEditado y actualiza los datos en la base de datos
    equipos.forEach((equipo) => {
      if (equipoEditado[equipo.id_equipo]) {
        axios
          .post(`${equipoUrl}/update/${equipo.id_equipo}`, equipo)
          .then((response) => {
            // Manejar la respuesta si es necesario
          })
          .catch((error) => {
            // Manejar errores
          });
      }
    });
    // Restablece el estado equipoEditado
    setEquipoEditado(Array(10).fill(false));
  };

  const handleEquipoUpdate = (updatedEquipo) => {
    // Actualiza los datos del equipo en el estado de TeamsPriv
    const updatedEquipos = equipos.map((eq) => {
      if (eq.id_equipo == updatedEquipo.id_equipo) {
        const updatedEquipoEditado = [...equipoEditado];
        updatedEquipoEditado[eq.id_equipo] = true; // El tercer valor se establece en true
        setEquipoEditado(updatedEquipoEditado);
        return updatedEquipo;
      }
      return eq;
    });

    setEquipos(updatedEquipos);
  };

  return (
    <div>
      <Banner></Banner>
      <div id="teams-container">
        <button id="sortTeams-button" onClick={cambiarTextoDelBoton}>
          <h2>{textoBoton}</h2>
        </button>
        <div className="gridTeam-container">
          {equipos.map((eq) => (
            <Tarjeta
              key={eq.id_equipo}
              equipo={eq}
              inputState={enableInput}
              onEquipoUpdate={handleEquipoUpdate} // Pasa la función de actualización
            ></Tarjeta>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TeamsPriv;
