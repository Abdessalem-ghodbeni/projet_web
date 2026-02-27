// On importe la fonction create fournie par la bibliothèque Zustand.
//  create sert à définir un store (l’endroit centralisé qui contient l’état et les actions).
import { create } from "zustand";
// On importe le middleware persist de Zustand. Ce middleware permet de sauvegarder automatiquement l’état dans
//  localStorage (ou autre) pour le restaurer après un rechargement.

import { persist } from "zustand/middleware";
import axios from "axios";

const API = "http://localhost:3001/voitures";
// On crée et exporte le store. Le résultat est une hook
// (tu l’utiliseras ensuite comme const value = UseVoitureStore(state => state.voitures)).
export const UseVoitureStore = create(
  //     On enveloppe la définition du store avec persist(...).
  // Le premier argument est la fonction qui reçoit set (pour mettre à jour l’état) et get (pour lire l’état actuel).
  // Elle retourne l’objet initial du store (état + actions).
  // Le second argument { name: "voitures-storage" } indique
  // la clé localStorage utilisée pour stocker l’état (ce que tu as vu dans DevTools → Application → Local storage).
  persist(
    (set, get) => ({
      voitures: [],
      loading: false,
      error: null,

      // FETCH all
      fetchVoitures: async () => {
        set({ loading: true, error: null });
        try {
          const res = await axios.get(API);
          set({ voitures: res.data, loading: false });
        } catch (err) {
          set({ error: "Erreur chargement", loading: false });
          console.error(err);
        }
      },

      // SEARCH: utilise le backend si possible (json-server supporte ?q=)
      searchVoitures: async (query) => {
        set({ loading: true, error: null });
        try {
          if (!query || query.trim() === "") {
            // si vide, recharger tout
            await get().fetchVoitures();
            return;
          }
          const res = await axios.get(`${API}?q=${encodeURIComponent(query)}`);
          set({ voitures: res.data, loading: false });
        } catch (err) {
          set({ error: "Erreur recherche", loading: false });
          console.error(err);
        }
      },

      // ADD
      addVoiture: async (voiture) => {
        try {
          validateVoiture(voiture);
          const res = await axios.post(API, voiture);
          set((state) => ({ voitures: [...state.voitures, res.data] }));
          return res.data;
        } catch (err) {
          console.error(err);
          throw err;
        }
      },

      // DELETE
      deleteVoiture: async (id) => {
        try {
          await axios.delete(`${API}/${id}`);
          set((state) => ({
            voitures: state.voitures.filter((v) => v.id !== id),
          }));
        } catch (err) {
          console.error(err);
          throw err;
        }
      },
      fetchVoitureById: async (id) => {
        try {
          const res = await axios.get(`${API}/${id}`);
          return res.data;
        } catch (error) {
          set({ error: "Voiture introuvable" });
        }
      },
      // UPDATE (put)
      updateVoiture: async (id, partialVoiture) => {
        // optimistic update example with rollback
        const prev = get().voitures;
        try {
          // validation locale
          if (
            partialVoiture.annee !== undefined &&
            partialVoiture.annee < 1900
          ) {
            throw new Error("Année invalide (< 1900).");
          }

          // optimistic update
          set((state) => ({
            voitures: state.voitures.map((v) =>
              v.id === id ? { ...v, ...partialVoiture } : v,
            ),
          }));

          // call backend
          const res = await axios.put(`${API}/${id}`, {
            ...prev.find((v) => v.id === id),
            ...partialVoiture,
          });
          // replace with server response
          set((state) => ({
            voitures: state.voitures.map((v) => (v.id === id ? res.data : v)),
          }));
          return res.data;
        } catch (err) {
          // rollback
          set({ voitures: prev });
          console.error(err);
          throw err;
        }
      },

      // utilitaire pour trouver une voiture par id (utile pour pré-remplir form)
      getVoitureById: (id) => {
        return get().voitures.find((v) => v.id === id);
      },
    }),
    {
      name: "voitures-storage", // persist key
    },
  ),
);
