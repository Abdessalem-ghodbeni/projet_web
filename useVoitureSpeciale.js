import { useEffect, useState } from "react";

export function useVoitureSpeciale(voiture) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (voiture.marque.toLowerCase() === "bmw") {
      setMessage("Holla Voiture de reve !!!!!!!!!! ");
    } else {
      setMessage("");
    }
  }, [voiture]);

  return message;
}
