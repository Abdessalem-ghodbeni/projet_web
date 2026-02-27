import React, { useContext } from "react";
import { AppContext } from "../AppContext";
import { useVoitureSpeciale } from "../useVoitureSpeciale";
import { Link } from "react-router-dom";
import { ca, id } from "zod/locales";
import axios from "axios";

function Voiture({ voiture, onDelete }) {
  const { color } = useContext(AppContext);
  const messageSpecial = useVoitureSpeciale(voiture);

  return (
    <>
      <div className="card">
        <img src={voiture.image} alt={voiture.modele} />
      </div>
      <div className="card-body">
        <h5 className="card-title" style={{ color }}>
          {voiture.marque}
        </h5>
        <p className="card-text">{voiture.modele}</p>
        <p>
          <strong>{voiture.annee}</strong>
        </p>
        {messageSpecial && <p className="text-success">{messageSpecial}</p>}{" "}
        <button className="btn btn-outline-primary">
          <Link to={`/admin/voiture/details/${voiture.id}`}>Details</Link>
        </button>
        <button
          className="btn btn-outline-danger mx-2"
          onClick={() => onDelete(voiture.id)}
        >
          Supprimer
        </button>
        <button className="btn btn-outline-warning">
          <Link to={`/admin/voiture/update/${voiture.id}`}>Modifier</Link>
        </button>
      </div>
    </>
  );
}

export default Voiture;
