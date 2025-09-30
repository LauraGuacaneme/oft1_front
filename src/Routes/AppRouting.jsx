import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Home from "../Pages/Home";
import HomePriv from "../Pages/HomePriv";
import Login from "../Pages/Login";
import Teams from "../Pages/Teams";
import TeamsPriv from "../Pages/TeamsPriv";

import user from "../resources/user";

function AppRouter() {
  // function isUserAuthenticated() {
  //   const token = localStorage.getItem("token");
  //   return token !== null; // Verifica si el token está presente
  // }
  var isAuthenticated = user.isLoggedIn();
  console.log("isAuthenticated: " + isAuthenticated);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/Home" replace={true} />} />
        <Route path="/Home" element={<Home />} />
        <Route
          path="/Home"
          element={
            isAuthenticated ? (
              <HomePriv/>
            ) : (
              <Navigate to="/Home" />
            )
          }
        />
        <Route
          path="/Homepriv"
          element={
            isAuthenticated ? (
              <HomePriv/>
            ) : (
              <Navigate to="/home" />
            )
          }
        />
        {/* <Route path="/HomePriv" element={<HomePriv />} /> */}
        <Route path="/Login" element={<Login />} />
        <Route path="/Teams" element={<Teams />} />
        <Route
          path="/TeamsPriv"
          element={
            isAuthenticated ? (
              <TeamsPriv/>
            ) : (
              <Navigate to="/home" />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default AppRouter;
