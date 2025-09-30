import React, { useState } from "react";
import "../../Styles/final.css";

function FinalPriv(props) {
  const [equipo1] = useState(props.equipo1.nombre_equipo);
  const [equipo2] = useState(props.equipo2.nombre_equipo);
  const [equipo3] = useState(props.equipo3.nombre_equipo);
  const [equipo4] = useState(props.equipo4.nombre_equipo);
  const [puntos1, setPuntos1] = useState(props.equipo1.puntaje || 0);
  const [puntos2, setPuntos2] = useState(props.equipo2.puntaje || 0);
  const [puntos3, setPuntos3] = useState(props.equipo3.puntaje || 0);
  const [puntos4, setPuntos4] = useState(props.equipo4.puntaje || 0);

  const fase = localStorage.getItem('fase');

  return (
    <div id="final">
      <div className="equipos-container">
        <div
          className="equipos-puntaje"
          style={{ borderRadius: "20px 0px 0px 0px" }}
        >
          <div className="equipo"
          style={{
            backgroundColor: 
            (fase > 2) ? ( (puntos1-puntos2 < 0) ? ( (puntos1-puntos3 < 0) ? ((puntos1-puntos4 < 0) ? "red" : "") : '') : '' ) : '',
            borderRadius: "20px 0px 0px 0px" 
          }}>
            <p>{equipo1}</p>
          </div>
          <div className="puntaje">
            <input
              type="number"
              step="1"
              value={puntos1}
              onChange={(e) => {
                setPuntos1(e.target.value);
                const equi = props.equipo1;
                equi.puntaje = e.target.value;
                props.updatePuntaje(equi);
              }}
            />
          </div>
        </div>
        <div
          className="equipos-puntaje-right"
          style={{ borderRadius: "0px 20px 0px 0px" }}
        >
          <div className="puntaje">
            <input
              type="number"
              step="1"
              value={puntos3}
              onChange={(e) => {
                setPuntos3(e.target.value);
                const equi = props.equipo3;
                equi.puntaje = e.target.value;
                props.updatePuntaje(equi);
              }}
            />
          </div>
          <div className="equipo"
          style={{
            backgroundColor: 
            (fase > 2) ? ( (puntos3-puntos1 < 0) ? ( (puntos3-puntos2 < 0) ? ((puntos3-puntos4 < 0) ? "red" : "") : '') : '' ) : '',
            borderRadius: "0px 20px 0px 0px" 
          }}>
            <p>{equipo3}</p>
          </div>
        </div>
      </div>
      <div className="equipos-container">
        <div
          className="equipos-puntaje"
          style={{ borderRadius: "0px 0px 0px 20px" }}
        >
          <div className="equipo"
          style={{
            backgroundColor: 
            (fase > 2) ? ( (puntos2-puntos1 < 0) ? ( (puntos2-puntos3 < 0) ? ((puntos2-puntos4 < 0) ? "red" : "") : '') : '' ) : '',
            borderRadius: "0px 0px 0px 20px"  
          }}>
            <p>{equipo2}</p>
          </div>
          <div className="puntaje">
            <input
              type="number"
              step="1"
              value={puntos2}
              onChange={(e) => {
                setPuntos2(e.target.value);
                const equi = props.equipo2;
                equi.puntaje = e.target.value;
                props.updatePuntaje(equi);
              }}
            />
          </div>
        </div>
        <div
          className="equipos-puntaje-right"
          style={{ borderRadius: "0px 0px 20px 0px" }}
        >
          <div className="puntaje">
            <input
              type="number"
              step="1"
              value={puntos4}
              onChange={(e) => {
                setPuntos4(e.target.value);
                const equi = props.equipo4;
                equi.puntaje = e.target.value;
                props.updatePuntaje(equi);
              }}
            />
          </div>
          <div className="equipo"
          style={{
            backgroundColor: 
            (fase > 2) ? ( (puntos4-puntos1 < 0) ? ( (puntos4-puntos2 < 0) ? ((puntos4-puntos3 < 0) ? "red" : "") : '') : '' ) : '',
            borderRadius: "0px 0px 20px 0px" 
          }}>
            <p>{equipo4}</p>
          </div>
        </div>
      </div>
    </div>
  );

  // return(
  //     <div id='final'>
  //         <div className='equipos-container'>
  //             <div className='equipos-puntaje' style={{borderRadius: '20px 0px 0px 0px'}} >
  //                 <div className='equipo'>
  //                     <select value={equipo1} onChange={handleChangeEquipo1}>
  //                         {equipos.map((equipo, index) => (
  //                             <option key={index} value={equipo.value}>
  //                                 {equipo.label}
  //                             </option>
  //                         ))}
  //                     </select>
  //                 </div>
  //                 <div className='puntaje'>
  //                     <input type='number' step="1" value={puntos1} onChange={(e) => setPuntos1(e.target.value)}/>
  //                 </div>
  //             </div>
  //             <div className='equipos-puntaje-right' style={{borderRadius: '0px 20px 0px 0px'}}>
  //                 <div className='puntaje'>
  //                     <input type='number' step="1" value={puntos3} onChange={(e) => setPuntos3(e.target.value)}/>
  //                 </div>
  //                 <div className='equipo'>
  //                     <select value={equipo3} onChange={handleChangeEquipo3}>
  //                         {equipos.map((equipo, index) => (
  //                             <option key={index} value={equipo.value}>
  //                                 {equipo.label}
  //                             </option>
  //                         ))}
  //                     </select>
  //                 </div>
  //             </div>
  //         </div>
  //         <div className='equipos-container'>
  //             <div className='equipos-puntaje' style={{borderRadius: '0px 0px 0px 20px'}}>
  //                 <div className='equipo'>
  //                     <select value={equipo2} onChange={handleChangeEquipo2}>
  //                         {equipos.map((equipo, index) => (
  //                             <option key={index} value={equipo.value}>
  //                                 {equipo.label}
  //                             </option>
  //                         ))}
  //                     </select>
  //                 </div>
  //                 <div className='puntaje'>
  //                     <input type='number' step="1" value={puntos2} onChange={(e) => setPuntos2(e.target.value)}/>
  //                 </div>
  //             </div>
  //             <div className='equipos-puntaje-right' style={{borderRadius: '0px 0px 20px 0px'}}>
  //                 <div className='puntaje'>
  //                     <input type='number' step="1" value={puntos4} onChange={(e) => setPuntos4(e.target.value)}/>
  //                 </div>
  //                 <div className='equipo'>
  //                     <select value={equipo4} onChange={handleChangeEquipo4}>
  //                         {equipos.map((equipo, index) => (
  //                             <option key={index} value={equipo.value}>
  //                                 {equipo.label}
  //                             </option>
  //                         ))}
  //                     </select>
  //                 </div>
  //             </div>
  //         </div>
  //     </div>
  // )
}

export default FinalPriv;
