import React, { useEffect, useState } from "react";
import Banner from '../Components/banner';
import Tarjeta from '../Components/tarjetas/tarjetas';
import '../Styles/teams.css'
import axios from 'axios'

const equipoUrl = "http://127.0.0.1:8000/api/equipos"

function Teams(){

    const [enableInput, setEnableInput] = useState(true);
    // const [equipos, setEquipos ] = useState(data.map((dato) => ({
    //          id_equipo: dato.id_equipo_duelo,
    //          nombre_equipo: dato.nombre_equipo,
    //          color_hex: data.color_hex
    //        })));
    
    const [equipos, setEquipos ] = useState([]);
    const getAllEquipos = async () => {
        axios.get(equipoUrl)
            .then(response => {
                setEquipos(response.data.data);
                equipos.sort((a, b) => a.id_equipo - b.id_equipo);
                
            })
            .catch(error => {
                // Handle error
                if (error.response) {
                    // The request was made, but the server responded with an error status code
                    console.error('Response error:', error.response.data);
                } else if (error.request) {
                    // The request was made, but no response was received
                    console.error('No response');
                } else {
                    console.log(error);
                }
        });
    }

    useEffect( () => {
        getAllEquipos()
    }, [])

    return(
        <div>
            <Banner></Banner>
            <h1 id='title-home'>EQUIPOS</h1>
            <div id='teams-container'>
                <div className='gridTeam-container'>
                    { equipos.map( (eq) => (
                        <Tarjeta equipo={eq} inputState={enableInput}></Tarjeta>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Teams;