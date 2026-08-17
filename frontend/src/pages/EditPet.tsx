import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { PawIcon } from "../components/PawIcon";
import { TiltCard } from "../components/ui/TiltCard";
import { toast } from "sonner";
import { PetAvatar } from "../components/PetAvatar";
import { usePets } from "../contexts/PetsContext";
import { speciesList, speciesBreeds } from "../lib/breeds";

const sexList = ["Male", "Female", "Unknown"];

export function EditPet() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { pets, updatePet } = usePets();
  
  const pet = pets.find(p => p.id === id);
  
  const [name, setName] = useState("");
  const [species, setSpecies] = useState("");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const [sex, setSex] = useState("");
  const [weight, setWeight] = useState("");
  const [photo, setPhoto] = useState<string | undefined>(undefined);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (pet) {
      setName(pet.name);
      setSpecies(pet.species);
      setBreed(pet.breed);
      setAge(pet.age);
      setSex(pet.sex);
      setWeight(pet.weight);
      setPhoto(pet.photo || undefined);
    }
  }, [pet]);

  if (!pet) {
    return <div className="container py-20 text-center"><h2 className="text-2xl font-bold">Pet not found</h2></div>;
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setIsSaving(true);
    
    const updatedPet = {
      ...pet,
      name,
      species: species as "Dog" | "Cat",
      breed,
      age,
      ageYears: parseInt(age) || pet.ageYears,
      weight,
      sex: sex as "Female" | "Male",
      photo: photo || "", 
    };
    
    updatePet(pet.id, updatedPet);
    
    setTimeout(() => {
      toast.success(`${name}'s profile updated!`);
      navigate(`/app/pets/${pet.id}`);
    }, 1000);
  };

  const canSave = name.trim().length > 0 && species !== "" && breed.trim().length > 0 && age.trim().length > 0 && sex !== "" && weight.trim().length > 0;

  if (isSaving) {
    return (
      <div className="mx-auto flex h-[70vh] max-w-xl flex-col items-center justify-center px-5 py-12 sm:px-6">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand/10 text-brand mb-6 animate-pulse">
          <PawIcon size={32} className="tail-wag" />
        </div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink mb-2">Saving updates...</h2>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col px-5 py-12 sm:px-6">
      <TiltCard>
        <article className="glass-panel radius-tr relative overflow-hidden p-7 sm:p-9">
          <h1 className="text-3xl font-display font-extrabold tracking-tight text-ink mb-8">Edit {pet.name}</h1>
          
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Pet Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-surface border-2 border-hairline/80 rounded-[14px] px-4 py-3 text-ink font-medium focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Species</label>
                <div className="flex flex-wrap gap-2">
                  {speciesList.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setSpecies(s);
                        setBreed(""); // Reset breed when species changes
                      }}
                      className={`flex-1 min-w-[80px] border-2 py-2 rounded-lg text-sm font-bold transition-all ${
                        species === s
                          ? "border-brand bg-brand text-white"
                          : "border-hairline bg-surface text-body hover:border-brand/30 hover:text-ink"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Breed</label>
                <select 
                  value={breed}
                  onChange={(e) => setBreed(e.target.value)}
                  className="w-full bg-surface border-2 border-hairline/80 rounded-[14px] px-4 py-3 text-ink font-medium focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10 transition-all appearance-none cursor-pointer"
                >
                  <option value="" disabled>Select a breed...</option>
                  {species && speciesBreeds[species]?.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Age</label>
                <input 
                  type="text" 
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full bg-surface border-2 border-hairline/80 rounded-[14px] px-4 py-3 text-ink font-medium focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Sex</label>
                <div className="flex gap-2">
                  {sexList.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSex(s)}
                      className={`flex-1 border-2 py-2 rounded-lg text-sm font-bold transition-all ${
                        sex === s
                          ? "border-brand bg-brand text-white"
                          : "border-hairline bg-surface text-body hover:border-brand/30 hover:text-ink"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Weight</label>
                <input 
                  type="text" 
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full bg-surface border-2 border-hairline/80 rounded-[14px] px-4 py-3 text-ink font-medium focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink mb-2">Photo</label>
              <div className="flex items-center gap-6">
                <div className="h-24 w-24 rounded-full bg-brand/10 overflow-hidden border-2 border-hairline">
                   <PetAvatar photo={photo} species={species.toLowerCase().includes('cat') ? 'cat' : species.toLowerCase().includes('exotic') ? 'exotic' : 'dog'} name={name} className="w-full h-full" />
                </div>
                <label className="cursor-pointer btn border border-border bg-surface text-ink hover:bg-surface/80">
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                  Change Photo
                </label>
              </div>
            </div>
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-hairline/50 pt-6">
            <Button variant="ghost" onClick={() => navigate(`/app/pets/${pet.id}`)} className="hover-wag">
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={!canSave} className="cat-ear-btn shadow-md hover:shadow-lg">
              Save Changes
            </Button>
          </div>
        </article>
      </TiltCard>
    </div>
  );
}
