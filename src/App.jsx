import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./Home";
import ListeVotures from "./ListeVotures";
import Products from "./Products";
import Login from "./Login";
import Dashboard from "./Dashboard";
import VoitureDetails from "./VoitureDetails";
import ErrorPage from "./ErrorPage";
import PrivateRoute from "./PrivateRoute";
import { useState } from "react";
import IsNotAuthentificated from "./IsNotAuthentificated";
import Events from "./Events";
import AjouterVoiture from "./AjouterVoiture";
import UpdateVoiture from "./UpdateVoiture";

function App() {
  const [isAuthentificated, setIsAuthentificated] = useState(true);
  return (
    <>
      {/* <Dashboard /> */}
      {/* <ListeVotures /> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />{" "}
        <Route path="/login" element={<Navigate to="/signin" replace />} />
        <Route path="/signin" element={<Login />} />
        <Route path="*" element={<ErrorPage />} />
        <Route path="/liste/events" element={<Events />} />
        <Route
          path="/isNotAuthentificated"
          element={<IsNotAuthentificated />}
        />
        <Route element={<PrivateRoute isAuthentificated={isAuthentificated} />}>
          <Route path="/admin" element={<Dashboard />}>
            <Route path="voitures" element={<ListeVotures />}></Route>
            <Route path="ajouter/voitures" element={<AjouterVoiture />}></Route>
            <Route
              path="voiture/details/:idVoiture"
              element={<VoitureDetails />}
            ></Route>
            <Route
              path="voiture/update/:idVoiture"
              element={<UpdateVoiture />}
            ></Route>
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
