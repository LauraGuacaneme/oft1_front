import React, { useState } from "react";
import Banner from "../Components/banner";
import "../Styles/login.css";
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import poseR from "../images/Pose_3.png";
import poseL from "../images/Pose_5.png";


import user from "../resources/user";

import { useNavigate} from "react-router-dom";


const authUrl = "http://127.0.0.1:8000/api/auth"

function Login() {
  const navigate = useNavigate();
  // const history = useHistory();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
    
  const handleSubmit = async (event) => {
    try {
      await axios.post(authUrl+"/login", {'email':email, 'password':password})
      .then(response => {
        user.authenticated({
          id: response.data.data.id,
          name: response.data.data.name,
          email: response.data.data.email,
          token: response.data.access_token,
        })

        localStorage.setItem("fase",0);
        navigate("/Homepriv");

      }).catch(error => {
        toast.error('Credenciales incorrectas');
      });
    } catch (error) {
      toast.error('Error al iniciar sesión');
    }

  };

  return (
    <div>
      <Banner></Banner>
      <div id="content">
        <h1 className="title">Inicio de sesión</h1>
        <div className="formul">
          <div className="mascot-l">
            <img src={poseL} alt="" />
          </div>
          <form className="login-form">
            <label htmlFor="user" className="usr">
              Correo&#12288;&#12288;
              <input type="text" placeholder="@unal.edu.co" onChange={(e)=>{setEmail(e.target.value)}}/>
            </label>
            <label htmlFor="password" className="passwrd" >
              Contraseña
              <input
                type="password"
                id="User_password"
                placeholder="********"
                onChange={(e)=>{setPassword(e.target.value)}}
              />
            </label>
            <button type="button" className="enter" onClick={handleSubmit}>
              <h2>Ingresar</h2>
            </button>
          </form>
          <div className="mascot-r">
            <img src={poseR} alt="" />
          </div>
        </div>
      </div>
      <ToastContainer position="bottom-right" />
    </div>
  );
}

export default Login;
