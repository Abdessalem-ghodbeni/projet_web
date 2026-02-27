// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { useForm } from "react-hook-form";
// import axios from "axios";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";

// const schema = z.object({
//   marque: z.string().min(2, "La marque doit contenir au moins 2 caractères"),
//   modele: z.string().min(2, "Le modèle est obligatoire"),
//   annee: z.coerce
//     .number()
//     .min(1900, "Année invalide")
//     .max(new Date().getFullYear(), "Année invalide"),
//   image: z.string().url("URL invalide"),
// });

// export default function UpdateVoiture() {
//   const { idVoiture } = useParams();
//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(true);

//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm({
//     resolver: zodResolver(schema),
//   });

//   //   Charger la voiture par id mte3ha
//   useEffect(() => {
//     const fetchVoiture = async () => {
//       try {
//         const res = await axios.get(
//           `http://localhost:3001/voitures/${idVoiture}`,
//         );
//         reset(res.data); // pré-remplir le formulaire
//         setLoading(false);
//       } catch (error) {
//         console.error(error);
//       }
//     };

//     fetchVoiture();
//   }, [idVoiture, reset]);

//   //   Update
//   const onSubmit = async (data) => {
//     try {
//       await axios.put(`http://localhost:3001/voitures/${idVoiture}`, data);

//       alert("Voiture modifiée avec succès  ");
//       navigate("/admin/voitures");
//     } catch (error) {
//       console.error(error);
//       alert("Erreur lors de la modification");
//     }
//   };

//   if (loading) return <h2>Chargement...</h2>;

//   return (
//     <div className="container mt-4">
//       <h2>Modifier une voiture</h2>

//       <form onSubmit={handleSubmit(onSubmit)}>
//         <div className="mb-3">
//           <label>Marque</label>
//           <input className="form-control" {...register("marque")} />
//           {errors.marque && (
//             <p className="text-danger">{errors.marque.message}</p>
//           )}
//         </div>

//         <div className="mb-3">
//           <label>Modèle</label>
//           <input className="form-control" {...register("modele")} />
//           {errors.modele && (
//             <p className="text-danger">{errors.modele.message}</p>
//           )}
//         </div>

//         <div className="mb-3">
//           <label>Année</label>
//           <input
//             type="number"
//             className="form-control"
//             {...register("annee")}
//           />
//           {errors.annee && (
//             <p className="text-danger">{errors.annee.message}</p>
//           )}
//         </div>

//         <div className="mb-3">
//           <label>URL Image</label>
//           <input className="form-control" {...register("image")} />
//           {errors.image && (
//             <p className="text-danger">{errors.image.message}</p>
//           )}
//         </div>

//         <button type="submit" className="btn btn-warning">
//           Modifier
//         </button>
//       </form>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { UseVoitureStore } from "./stores/UseVoitureStore";

const schema = z.object({
  marque: z.string().min(2, "La marque doit contenir au moins 2 caractères"),
  modele: z.string().min(2, "Le modèle est obligatoire"),
  annee: z.coerce
    .number()
    .min(1900, "Année invalide")
    .max(new Date().getFullYear(), "Année invalide"),
  image: z.string().url("URL invalide"),
});

export default function UpdateVoiture() {
  const { idVoiture } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  const { fetchVoitureById, updateVoiture } = UseVoitureStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  //Charger voiture via Zustand
  useEffect(() => {
    console.log("Fetching voiture with id:", idVoiture);
    const load = async () => {
      const voiture = await fetchVoitureById(idVoiture);
      if (voiture) {
        reset(voiture);
        setLoading(false);
      }
    };

    load();
  }, [idVoiture, reset, fetchVoitureById]);

  // 🔹 Update via store
  const onSubmit = async (data) => {
    const success = await updateVoiture(idVoiture, data);

    if (success) {
      alert("Voiture modifiée avec succès 🚗");
      navigate("/admin/voitures");
    } else {
      alert("Erreur lors de la modification");
    }
  };

  if (loading) return <h2>Chargement...</h2>;

  return (
    <div className="container mt-4">
      <h2>Modifier une voiture</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label>Marque</label>
          <input className="form-control" {...register("marque")} />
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

        <div className="mb-3">
          <label>URL Image</label>
          <input className="form-control" {...register("image")} />
          {errors.image && (
            <p className="text-danger">{errors.image.message}</p>
          )}
        </div>

        <button type="submit" className="btn btn-warning">
          Modifier
        </button>
      </form>
    </div>
  );
}
