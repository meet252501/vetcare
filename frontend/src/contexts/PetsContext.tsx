import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Pet, pets as initialPets } from "../lib/data";

interface PetsContextType {
  pets: Pet[];
  addPet: (pet: Pet) => void;
  updatePet: (id: string, updatedPet: Pet) => void;
  deletePet: (id: string) => void;
}

const PetsContext = createContext<PetsContextType | undefined>(undefined);

export const PetsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [pets, setPets] = useState<Pet[]>(() => {
    const saved = localStorage.getItem("vetcare_pets");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse pets from localStorage", e);
        return initialPets;
      }
    }
    return initialPets;
  });

  useEffect(() => {
    localStorage.setItem("vetcare_pets", JSON.stringify(pets));
  }, [pets]);

  const addPet = (pet: Pet) => {
    setPets((prev) => [...prev, pet]);
  };

  const updatePet = (id: string, updatedPet: Pet) => {
    setPets((prev) => prev.map((p) => (p.id === id ? updatedPet : p)));
  };

  const deletePet = (id: string) => {
    setPets((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <PetsContext.Provider value={{ pets, addPet, updatePet, deletePet }}>
      {children}
    </PetsContext.Provider>
  );
};

export const usePets = () => {
  const context = useContext(PetsContext);
  if (context === undefined) {
    throw new Error("usePets must be used within a PetsProvider");
  }
  return context;
};
