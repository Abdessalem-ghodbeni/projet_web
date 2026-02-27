import React, { useEffect, useRef, useState } from "react";
import Voiture from "./Voiture";
import Commande from "./Commande";
import { AppContext } from "../AppContext";
import Header from "./Header";
import axios from "axios";
import { UseVoitureStore } from "./stores/UseVoitureStore";

function ListeVotures() {
  const [count, setCount] = useState(0);
  const [query, setQuery] = useState("");
  const searchVoitures = UseVoitureStore((s) => s.searchVoitures);
  const [{ color, background }, setColor] = useState({
    color: "red",
    background: "purple",
  });
  const [visible, setVisible] = useState(false);
  const inputRef = useRef(null);
  const [listVotures, setListVotures] = useState([]);
  // const listVotures = [
  //   {
  //     id: 1,
  //     marque: "golf",
  //     modele: "Corolla",
  //     annee: 2020,
  //     image: "/assets/voiture/golf.jfif",
  //   },
  //   {
  //     id: 2,
  //     marque: "bmw",
  //     modele: "Civic",
  //     annee: 2019,
  //     image: "/assets/voiture/bmww.jfif",
  //   },
  //   {
  //     id: 3,
  //     marque: "clio",
  //     modele: "clio",
  //     annee: 2018,
  //     image: "/assets/voiture/clio.jfif",
  //   },
  // ];
  const incrementer = () => {
    return setCount(count + 1);
  };
  const chnagerCouleur = (e) => {
    setColor((current) => ({
      ...current,
      color: e.target.value,
    }));
  };
  const onSearch = (e) => {
    e.preventDefault();
    searchVoitures(query).then((voitures) => {
      setListVotures(voitures);
    });
  };
  // useEffect(() => {
  //   // const timer = setTimeout(() => {
  //   //   setVisible(true);
  //   //   // inputRef = focus;
  //   // }, 3000);
  //   // return () => {
  //   //   clearTimeout(timer);
  //   // };
  //   console.log(`composant est ajour et le count est egamle a ${count}`);
  //   inputRef.current.focus();
  // }, []);
  const fetchVoitures = async () => {
    try {
      const response = await axios.get("http://localhost:3001/voitures");
      setListVotures(response.data);
    } catch (error) {
      console.error("Erreur lors du chargement :", error);
    }
  };
  useEffect(() => {
    fetchVoitures();
  }, []);
  const deleteVoiture = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/voitures/${id}`);

      // on met à jour le state
      // prev = previous state c’est l’ancienne valeur de listVotures

      // setListVotures((prev) => prev.filter((voiture) => voiture.id !== id));
      fetchVoitures();
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <>
      <Header />
      <AppContext.Provider
        value={{
          color,
          background,
          count,
        }}
      >
        <div className="container">
          {visible && (
            <h2>
              {" "}
              hey i'm {color} and my background is {background}{" "}
            </h2>
          )}
          <input type="text" onChange={chnagerCouleur} ref={inputRef} />

          <Commande />
          <h4 className="text-danger">{count}</h4>
          <button className="btn btn-danger" onClick={incrementer}>
            incrementer
          </button>
          <button className="btn btn-danger mx-2" onClick={() => setCount(0)}>
            reset
          </button>
          <form className="mb-3 d-flex" onSubmit={onSearch}>
            <input
              className="form-control me-2"
              placeholder="rechercher (marque, modèle, année...)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="btn btn-outline-primary" type="submit">
              Rechercher
            </button>
          </form>
          <h1>Liste des voitures</h1>

          {listVotures.length === 0 ? (
            <h2 className="text-center text-danger">
              Aucune voiture disponible
            </h2>
          ) : (
            <div className="row">
              {listVotures.map((voiture) => (
                <div className="col-4" key={voiture.id}>
                  <Voiture voiture={voiture} onDelete={deleteVoiture} />
                </div>
              ))}
            </div>
          )}
        </div>
      </AppContext.Provider>
    </>
  );
}

export default ListeVotures;
