import React from "react";
import { useForm } from "react-hook-form";
// On importe Zod pour créer un schéma de validation.
import { z } from "zod";
// Permet de connecter Zod avec React Hook Form.
import { zodResolver } from "@hookform/resolvers/zod";

import axios from "axios";
import { useNavigate } from "react-router-dom";
// Création du schéma Zod pour valider les données du formulaire.
const schema = z.object({
  marque: z.string().min(2, "La marque doit contenir au moins 2 caractères"),
  modele: z.string().min(2, "Le modèle est obligatoire"),
  //   transforme automatiquement la string venant du input en number
  // car HTML retourne toujours une string
  annee: z.coerce
    .number()
    .min(1900, "Année invalide")
    .max(new Date().getFullYear(), "Année invalide"),
  //   image: z.any().refine((file) => file?.length === 1, "Image obligatoire"),
  image: z.string().url("Veuillez entrer une URL valide"),
});

function AjouterVoiture() {
  const navigate = useNavigate();
  // useForm() initialise React Hook Form.

  const {
    // register → connecter les inputs
    register,
    // handleSubmit → gérer la soumission
    handleSubmit,
    // reset → vider le formulaire après soumission
    reset,
    // errors → contient les erreurs de validation
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });
  const onSubmit = async (data) => {
    try {
      // axios.post() est une opération asynchrone  c-a-d La requête HTTP prend du temps
      // + Le serveur doit répondre + Ce n’est PAS instantané Si on ne met pas await, le code continue immédiatement.
      await axios.post("http://localhost:3001/voitures", data);
      // await  Attends que la requête soit terminée avant de continuer.
      navigate("/admin/voitures");
      reset();
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'ajout");
    }
  };
  //   const onSubmit = async (data) => {
  //     try {
  //       const imageFile = data.image[0];

  //       const newVoiture = {
  //         marque: data.marque,
  //         modele: data.modele,
  //         annee: data.annee,
  //         image: imageFile.name, // on stocke juste le nom
  //       };

  //       await axios.post("http://localhost:3001/voitures", newVoiture);

  //       alert("Voiture ajoutée avec succès 🚗");
  //       reset();
  //     } catch (error) {
  //       console.error(error);
  //       alert("Erreur lors de l'ajout");
  //     }
  //   };

  return (
    <div className="container mt-4">
      <h2>Ajouter une voiture</h2>
      {/* handleSubmit :valide avec Zod -- si OK → appelle onSubmit---sinon → remplit errors */}

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label>Marque</label>
          {/* connecte l’input au formulaire et le lie au champ "marque" du schema */}
          <input className="form-control" {...register("marque")} />
          {/* Si erreur → afficher le message venant de Zod. */}
          {errors.marque && (
            <p className="text-danger">{errors.marque.message}</p>
          )}
        </div>

        <div className="mb-3">
          <label>Modèle</label>
          <input className="form-control" {...register("modele")} />
          {errors.modele && (
            <p className="text-danger">{errors.modele.message}</p>
          )}
        </div>

        <div className="mb-3">
          <label>Année</label>
          <input
            type="number"
            className="form-control"
            {...register("annee")}
          />
          {errors.annee && (
            <p className="text-danger">{errors.annee.message}</p>
          )}
        </div>

        {/* <div className="mb-3">
          <label>Image</label>
          <input type="file" className="form-control" {...register("image")} />
          {errors.image && (
            <p className="text-danger">{errors.image.message}</p>
          )}
        </div> */}
        <div className="mb-3">
          <label>URL Image</label>
          <input
            type="text"
            className="form-control"
            placeholder="https://example.com/image.jpg"
            {...register("image")}
          />
          {errors.image && (
            <p className="text-danger">{errors.image.message}</p>
          )}
        </div>

        <button type="submit" className="btn btn-primary">
          Ajouter
        </button>
      </form>
    </div>
  );
}

export default AjouterVoiture;
