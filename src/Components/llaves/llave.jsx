import '../../Styles/llaves.css';
import React from 'react';

function Llave(props) {
  const equipo1 = props.equipo1.nombre_equipo;
  const equipo2 = props.equipo2.nombre_equipo;
  const puntos1 = props.equipo1.puntaje;
  const puntos2 = props.equipo2.puntaje;
  const color_equipo1 = props.equipo1.color_equipo;
  const color_equipo2 = props.equipo2.color_equipo;

  const orientacion = props.orientacion;

  const fase = localStorage.getItem('fase');
  return (
    <div id='llave' className={orientacion === "right" ? 'espejo' : ''}>
      <div className='equipo-puntaje-llave'>
        <div className='equipo-llave' 
          // style={{borderRight: `5px solid ${color_equipo1}`}}
          style={{
            borderRight: `5px solid ${color_equipo1}`,
            backgroundColor: 
            (fase > 2) ? ((puntos1 < puntos2) ? "#ce4747ce" : "") : '',
            borderRadius:"20px 0px 0px 0px"
          }}
        >
          <p>{equipo1}</p>
        </div>
        <div className='puntos-llave'>
          <h2>{puntos1}</h2>
        </div>
      </div>
      <div className='equipo-puntaje-llave'>
        <div className='equipo-llave' 
          // style={{borderRight: `5px solid ${color_equipo2}`}}
          style={{
            borderRight: `5px solid ${color_equipo2}`,
            backgroundColor: 
            (fase > 2) ? ((puntos2 < puntos1) ? "#ce4747ce" : "") : '',
            borderRadius: "0px 0px 0px 20px" 
          }}
        >
          <p>{equipo2}</p>
        </div>
        <div className='puntos-llave'>
          <h2>{puntos2}</h2>
        </div>
      </div>
    </div>
  );
}

export default Llave;
