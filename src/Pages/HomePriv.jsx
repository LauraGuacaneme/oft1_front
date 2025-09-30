import Banner from "../Components/banner";
import Grupo from "../Components/grupoPriv";
import Llave from "../Components/llaves/llavePriv";
import Final from "../Components/llaves/finalPriv";
import React, { useState, useEffect } from "react";
import "../Styles/home.css";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function HomePriv() {
  const [equipos, setEquipos] = useState([]);
  const [equiposEditados, setEquiposEditados] = useState(Array(22).fill(false)); // Arreglo de booleanos para saber si se editó un equipo

  const [datosCargados, setDatosCargados] = useState(false);
  const [equipoDuelo, setEquipoDuelo] = useState([{}]); // Lista de equipos [{}

  const [opciones, setOpciones] = useState([]); // Lista de equipos [{}

  const fase = localStorage.getItem("fase"); // 0: fase de grupos, 1: fase de llaves, 2: fase final

  const [textoBoton, setTextoBoton] = useState(
    fase == 0 ? "Sortear equipos" : fase == 1 ? "Avanzar y sortear" : "Avanzar"
  );

  function recargarPagina() {
    //ESPERA 1 SEGUNDO Y RECARGA LA PAGINA
    setTimeout(function () {
      window.location.reload();
    }, 500);
  }

  useEffect(() => {
    // Realiza una solicitud GET a tu API
    axios
      .get("http://127.0.0.1:8000/api/duelos/equipos")
      .then((response) => {
        // Procesa la respuesta de la API
        const data = response.data;

        setDatosCargados(data.data);
        setEquipos(data.data);
        setEquipoDuelo(data.data);
        setDatosCargados(true);
      })
      .catch((error) => {
        console.error("Error al cargar datos desde la API", error);
      });

    axios
      .get("http://127.0.0.1:8000/api/equipos")
      .then((response) => {
        // Mapea la respuesta de la API para obtener las opciones de equipos
        const options = response.data.data.map((equipo, index) => ({
          label: equipo.nombre_equipo,
          value: equipo.nombre_equipo,
        }));
        // agregar una primera opcion donde se pueda seleccionar que no hay equipo osea null
        options.unshift({ label: null, value: null });

        setOpciones(options);
      })
      .catch((error) => {
        console.error("Error al cargar datos desde la API", error);
      });
  }, []);

  const sortear = () => {
    if (fase == 0) {
      axios
        .get("http://127.0.0.1:8000/api/duelosSorteo1")
        .then((response) => {
          // Procesa la respuesta de la API
        })
        .catch((error) => {
          console.error("Error al cargar datos desde la API", error);
        });
      localStorage.setItem("fase", 1);
      recargarPagina();
    } else if (fase == 1) {
      axios
        .get("http://127.0.0.1:8000/api/duelosSorteo2")
        .then((response) => {
          // Procesa la respuesta de la API
        })
        .catch((error) => {
          console.error("Error al cargar datos desde la API", error);
        });
      localStorage.setItem("fase", 2);
      recargarPagina();
    } else if (fase == 2) {
      axios
        .get("http://127.0.0.1:8000/api/fase3")
        .then((response) => {
          // Procesa la respuesta de la API
        })
        .catch((error) => {
          console.error("Error al cargar datos desde la API", error);
        });
      localStorage.setItem("fase", 3);
      recargarPagina();
    }
  };

  const guardarDatosEditados = () => {
    var success = true;

    if (equiposEditados) {
      equipos.forEach((equipo) => {
        if (equiposEditados[equipo.id_equipo_duelo]) {
          axios
            .post(
              `http://127.0.0.1:8000/api/duelos/update/${equipo.id_equipo_duelo}`,
              equipo
            )
            .then((response) => {
              // Manejar la respuesta si es necesario
            })
            .catch((error) => {
              // Manejar errores
              console.log(error);
              success = false;
            });
        }
      });

      setEquiposEditados(Array(22).fill(false));
    }

    if (success) {
      toast.success("Datos editados correctamente");
    } else {
      toast.error("Error al guardar los datos editados");
    }

    // recargarPagina();
  };

  const handleUpdatePuntajeGrupo = (updatedEquipo) => {

    const editados = equipos.map((equipo) => {
      if (equipo.numero_duelo === 1 || equipo.numero_duelo === 2) {
        if (equipo.nombre_equipo == updatedEquipo.nombre) {
          const eqEditado = [...equiposEditados];
          eqEditado[equipo.id_equipo_duelo] = true;
          setEquiposEditados(eqEditado);
          const e = {
            ...equipo,
            puntaje: updatedEquipo.puntos,
          };
          return e;
        }
        return equipo;
      }
      return equipo;
    });

    setEquipos(editados);
  };

  const handleUpdatePuntajeLlave = (updatedEquipo) => {

    const editados = equipos.map((equipo) => {
      if (equipo.numero_duelo > 2 || equipo.numero_duelo < 7) {
        if (equipo.nombre_equipo == updatedEquipo.nombre) {
          const eqEditado = [...equiposEditados];
          eqEditado[equipo.id_equipo_duelo] = true;
          setEquiposEditados(eqEditado);
          const e = {
            ...equipo,
            puntaje: updatedEquipo.puntos,
          };
          return e;
        }
        return equipo;
      }
      return equipo;
    });

    setEquipos(editados);
  };

  const handleUpdatePuntajeFinal = (updatedEquipo) => {

    const editados = equipos.map((equipo) => {
      if (equipo.numero_duelo > 6) {
        if (equipo.nombre_equipo == updatedEquipo.nombre) {
          const eqEditado = [...equiposEditados];
          eqEditado[equipo.id_equipo_duelo] = true;
          setEquiposEditados(eqEditado);
          const e = {
            ...equipo,
            puntaje: updatedEquipo.puntos,
          };
          return e;
        }
        return equipo;
      }
      return equipo;
    });

    setEquipos(editados);
  };

  const disminuirFase = () => {
    if (fase > 0) {
      localStorage.setItem("fase", fase - 1);
      recargarPagina();
    }
  };
  return (
    <div>
      <Banner></Banner>
      <div id="home-container">
        <button id="sort-button" onClick={sortear}>
          <h2>{textoBoton}</h2>
        </button>
        <div className="grid-container">
          <div className="grid-item">
            {datosCargados && (
              <Grupo
                id="grupoA"
                equipo1={equipos[0]}
                equipo2={equipos[1]}
                equipo3={equipos[2]}
                equipo4={equipos[3]}
                equipo5={equipos[4]}
                grupo={"A"}
                updatePuntaje={handleUpdatePuntajeGrupo}
              ></Grupo>
            )}
          </div>
          <div className="grid-item">
            {datosCargados && (
              <Llave
                id="duelo9"
                equipo1={equipos[10]}
                equipo2={equipos[11]}
                orientacion={"left"}
                opciones={opciones}
                // updateEquipoDuelo={(updatedEquipo) => {
                //   updateEquipoDuelo(10, updatedEquipo);
                //   updateEquipoDuelo(11, updatedEquipo);
                // }}
                updatePuntaje={handleUpdatePuntajeLlave}
              ></Llave>
            )}
            {datosCargados && (
              <Llave
                id="duelo10"
                equipo1={equipos[12]}
                equipo2={equipos[13]}
                orientacion={"left"}
                opciones={opciones}
                // updateEquipoDuelo={(updatedEquipo) => {
                //   updateEquipoDuelo(12, updatedEquipo);
                //   updateEquipoDuelo(13, updatedEquipo);
                // }}
                updatePuntaje={handleUpdatePuntajeLlave}
              ></Llave>
            )}
          </div>
          <div className="grid-item">
            {datosCargados && (
              <Final
                id="duelo13"
                equipo1={equipos[18]}
                equipo2={equipos[19]}
                equipo3={equipos[20]}
                equipo4={equipos[21]}
                opciones={opciones}
                updatePuntaje={handleUpdatePuntajeFinal}
              ></Final>
            )}
          </div>
          <div className="grid-item">
            {datosCargados && (
              <Llave
                id="duelo11"
                equipo1={equipos[14]}
                equipo2={equipos[15]}
                orientacion={"right"}
                opciones={opciones}
                // updateEquipoDuelo={(updatedEquipo) => {
                //   updateEquipoDuelo(14, updatedEquipo);
                //   updateEquipoDuelo(15, updatedEquipo);
                // }}
                updatePuntaje={handleUpdatePuntajeLlave}
              ></Llave>
            )}
            {datosCargados && (
              <Llave
                id="duelo12"
                equipo1={equipos[16]}
                equipo2={equipos[17]}
                orientacion={"right"}
                opciones={opciones}
                // updateEquipoDuelo={(updatedEquipo) => {
                //   updateEquipoDuelo(16, updatedEquipo);
                //   updateEquipoDuelo(17, updatedEquipo);
                // }}
                updatePuntaje={handleUpdatePuntajeLlave}
              ></Llave>
            )}
          </div>
          <div className="grid-item">
            {datosCargados && (
              <Grupo
                id="grupoB"
                equipo1={equipos[5]}
                equipo2={equipos[6]}
                equipo3={equipos[7]}
                equipo4={equipos[8]}
                equipo5={equipos[9]}
                grupo={"B"}
                updatePuntaje={handleUpdatePuntajeGrupo}
              ></Grupo>
            )}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: 400,
          }}
        >
          <button
            type="button"
            id="update-button"
            onClick={guardarDatosEditados}
          >
            <h2>Aplicar cambios</h2>
          </button>
          <button type="button" id="update-button" onClick={disminuirFase}>
            <h2>Retroceder fase</h2>
          </button>
          <p style={{ color: "white" }}>({fase})</p>
        </div>
      </div>
      <ToastContainer position="bottom-right" />
    </div>
  );
}

export default HomePriv;
