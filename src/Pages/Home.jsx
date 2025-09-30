import Banner from '../Components/banner';
import Grupo from '../Components/grupo';
import Llave from '../Components/llaves/llave';
import Final from '../Components/llaves/final';
import React, { useState, useEffect } from 'react';
import '../Styles/home.css';
import data from '../data/equiposPrueba.json';
import axios from 'axios';

function Home() {
  const [equipos, setEquipos] = useState([]);
  const [datosCargados, setDatosCargados] = useState(false);


  function recargarPagina() {
    window.location.reload();
  }

  useEffect(() => {
    // Realiza una solicitud GET a tu API
    axios.get('http://127.0.0.1:8000/api/duelos/equipos')
      .then((response) => {
        // Procesa la respuesta de la API
        const data = response.data;

        setEquipos(data.data);
        setDatosCargados(true);
      })
      .catch((error) => {
        console.error('Error al cargar datos desde la API', error);
      });
  }, []);

  

  return (
    <div>
      <Banner></Banner>
      <div id='home-container'>
        <h1 id='title-home'>TORNEO</h1>
        <div id='grid-titles'>
          <h1>Grupo A</h1>
          <h1>Duelos</h1>
          <h1 style={{width: "22vw"}}>Final</h1>
          <h1>Duelos</h1>
          <h1>Grupo B</h1>
        </div>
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
              ></Llave>
            )}
            {datosCargados && (
              <Llave
                id="duelo10"
                equipo1={equipos[12]}
                equipo2={equipos[13]}
                orientacion={"left"}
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
              ></Llave>
            )}
            {datosCargados && (
              <Llave
                id="duelo12"
                equipo1={equipos[16]}
                equipo2={equipos[17]}
                orientacion={"right"}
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
              ></Grupo>
            )}
          </div>
        </div>
        <button id='reload-btn' onClick={recargarPagina}>
          <h2>Actualizar</h2>
        </button>
      </div>
    </div>
  );
}

export default Home;
