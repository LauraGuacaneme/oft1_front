import '../../Styles/final.css';

function Final(props){
    const equipo1 = props.equipo1.nombre_equipo;
    const equipo2 = props.equipo2.nombre_equipo;
    const equipo3 = props.equipo3.nombre_equipo;
    const equipo4 = props.equipo4.nombre_equipo;
    const puntos1 = props.equipo1.puntaje;
    const puntos2 = props.equipo2.puntaje;
    const puntos3 = props.equipo3.puntaje;
    const puntos4 = props.equipo4.puntaje;
    const color_equipo1 = props.equipo1.color_equipo;
    const color_equipo2 = props.equipo2.color_equipo;
    const color_equipo3 = props.equipo3.color_equipo;
    const color_equipo4 = props.equipo4.color_equipo;    

    const fase = localStorage.getItem('fase');

    return(
        <div id='final'>
            <div className='equipos-container'>
                <div className='equipos-puntaje' style={{borderRadius: '20px 0px 0px 0px', borderRight: `5px solid ${color_equipo1}`}} >
                <div className="equipo"
          style={{
            backgroundColor: 
            (fase > 2) ? ( (puntos1-puntos2 < 0) ? ( (puntos1-puntos3 < 0) ? ((puntos1-puntos4 < 0) ? "#ce4747ce" : "") : '') : '' ) : '',
            borderRadius: "20px 0px 0px 0px" 
          }}>
                        <p>{equipo1}</p>
                    </div>
                    <div className='puntaje'>
                        <h2>{puntos1}</h2>
                    </div>
                </div>     
                <div className='equipos-puntaje-right' style={{borderRadius: '0px 20px 0px 0px', borderLeft: `5px solid ${color_equipo3}`}}>
                    <div className='puntaje'>
                        <h2>{puntos3}</h2>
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
            <div className='equipos-container'>
                <div className='equipos-puntaje' style={{borderRadius: '0px 0px 0px 20px', borderRight: `5px solid ${color_equipo2}`}}>
                <div className="equipo"
          style={{
            backgroundColor: 
            (fase > 2) ? ( (puntos2-puntos1 < 0) ? ( (puntos2-puntos3 < 0) ? ((puntos2-puntos4 < 0) ? "red" : "") : '') : '' ) : '',
            borderRadius: "0px 0px 0px 20px"  
          }}>
                        <p>{equipo2}</p>
                    </div>
                    <div className='puntaje'>
                        <h2>{puntos2}</h2>
                    </div>
                </div>     
                <div className='equipos-puntaje-right' style={{borderRadius: '0px 0px 20px 0px', borderLeft: `5px solid ${color_equipo4}`}}>
                    <div className='puntaje'>
                            <h2>{puntos4}</h2>
                        </div>
                        <div className="equipo"
          style={{
            backgroundColor: 
            (fase > 2) ? ( (puntos4-puntos1 < 0) ? ( (puntos4-puntos2 < 0) ? ((puntos4-puntos3 < 0) ? "#ce4747ce" : "") : '') : '' ) : '',
            borderRadius: "0px 0px 20px 0px" 
          }}>
                        <p>{equipo4}</p>
                    </div>
                </div>  
            </div>
        </div>
    )
}

export default Final;