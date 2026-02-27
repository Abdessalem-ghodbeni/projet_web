import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function VoitureDetails() {
  const { idVoiture } = useParams();
  const [voiture, setVoiture] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVoiture = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3001/voitures/${idVoiture}`,
        );
        setVoiture(response.data);
      } catch (error) {
        console.error("Erreur lors du chargement :", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVoiture();
  }, [idVoiture]);

  if (loading) return <h2 className="text-center">Chargement...</h2>;

  if (!voiture)
    return <h2 className="text-center text-danger">Voiture non trouvée</h2>;

  return (
    <div className="container mt-4">
      <h1>Détails de la voiture</h1>

      <div className="card p-3">
        <img
          src={voiture.image}
          alt={voiture.marque}
          className="img-fluid mb-3"
        />

        <h3>Marque : {voiture.marque}</h3>
        <h4>Modèle : {voiture.modele}</h4>
        <h5>Année : {voiture.annee}</h5>
      </div>
    </div>
  );
}
