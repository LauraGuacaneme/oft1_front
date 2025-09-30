import '../Styles/banner.css';
import { Link, NavLink } from 'react-router-dom';
import React, {useState} from 'react';

import logo from '../images/logoOUT.jpg';
import lout from "../images/exit.png";

import user from "../resources/user";
import axios from 'axios';
import { useNavigate } from "react-router-dom";

const authUrl = "http://127.0.0.1:8000/api/auth"

function Banner(){
    const navigate = useNavigate();
    var isAuthenticated = user.isLoggedIn();

    const [userN, setUser] = useState((isAuthenticated ? localStorage.getItem('userName') : ""));

    const token = localStorage.getItem('token');
    const logout = async () => {
        try {
            localStorage.removeItem('token');
            localStorage.removeItem('userName');
            localStorage.removeItem('userId');
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userRole');
                
            navigate("/Home");
        } catch (error) {
            console.log(error);
        }
    }

    return(
        <div id="banner-container">
            <div id='logo'>
                <img src={logo} alt="" />
            </div>
            <NavLink to="/Home" className='sections-banner'>
                <h2 >Llaves del torneo</h2>
            </NavLink>
            <NavLink to="/Teams" className='sections-banner'>
                <h2 >Equipos</h2>
            </NavLink>
            {!isAuthenticated ? (
                <NavLink to="/Login" id='button-login'>
                    <h2>Login</h2>
                </NavLink>
            ) : (
                <div id='user-container'>
                    <h2 id='user-name'>{userN}</h2>
                    <button id='button-logout' onClick={logout}>
                        <img src={lout} alt="" />
                    </button>
                </div>        
            )}
            
        </div>
    )
}

export default Banner;