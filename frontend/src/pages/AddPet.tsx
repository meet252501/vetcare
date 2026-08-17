import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../components/ui/Button";
import { PawIcon } from "../components/PawIcon";
import { TiltCard } from "../components/ui/TiltCard";
import { toast } from "sonner";

const TOTAL = 5;
const sexList = ["Male", "Female", "Unknown"];
import { PetAvatar } from "../components/PetAvatar";
import { usePets } from "../contexts/PetsContext";
import { speciesList, speciesBreeds } from "../lib/breeds";

export function AddPet() {
  const navigate = useNavigate();
  const { addPet } = usePets();
  const [step, setStep] = useState(0);
  
  const [name, setName] = useState("");
  const [species, setSpecies] = useState("");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const [sex, setSex] = useState("");
  const [weight, setWeight] = useState("");
  const [photo, setPhoto] = useState<string | undefined>(undefined);
  const [isSaving, setIsSaving] = useState(false);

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

  const next = () => {
    if (step < TOTAL - 1) {
      setStep((s) => s + 1);
    } else {
      setIsSaving(true);
      
      const newPet = {
        id: name.toLowerCase().replace(/\s+/g, '-'),
        name,
        species: species as "Dog" | "Cat",
        breed,
        age,
        ageYears: parseInt(age) || 0,
        weight,
        sex: sex as "Female" | "Male",
        photo: photo || "", // PetAvatar handles missing photos
        status: "healthy" as const,
        activeConsult: false,
        owner: "Claire Brennan",
      };
      
      addPet(newPet);
      
      setTimeout(() => {
        toast.success(`${name} added to your household!`);
        navigate('/app/pets');
      }, 1500);
    }
  };

  const back = () => {
    if (step === 0) navigate('/app/pets');
    else setStep((s) => s - 1);
  };

  const canContinue = () => {
    switch (step) {
      case 0: return name.trim().length > 0 && species !== "";
      case 1: return breed.trim().length > 0 && age.trim().length > 0;
      case 2: return sex !== "" && weight.trim().length > 0;
      case 3: return true; // Photo is optional
      case 4: return true;
      default: return false;
    }
  };

  if (isSaving) {
    return (
      <div className="mx-auto flex h-[70vh] max-w-xl flex-col items-center justify-center px-5 py-12 sm:px-6">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-brand/10 text-brand mb-6"
        >
          <PawIcon size={32} className="tail-wag" />
        </motion.div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink mb-2">Adding {name}...</h2>
        <p className="text-body text-center max-w-sm mb-8">
          Setting up their medical record in the household.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col px-5 py-12 sm:px-6">
      <div className="mb-8 flex gap-1.5">
        {Array.from({ length: TOTAL }).map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${
              i < step ? "bg-brand" : i === step ? "bg-brand/50" : "bg-hairline"
            }`}
          />
        ))}
      </div>

      <TiltCard>
        <article className="glass-panel radius-tr relative overflow-hidden p-7 sm:p-9 min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {step === 0 && (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">Step 1 of 5</p>
                  <h1 className="mt-2 text-3xl font-display font-extrabold tracking-tight text-ink">Let's meet them!</h1>
                  <p className="mt-2 text-sm text-body font-medium">What is their name and species?</p>
                  
                  <div className="mt-8 flex flex-col gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-ink mb-2">Pet Name</label>
                      <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Milo"
                        className="w-full bg-surface border-2 border-hairline/80 rounded-[14px] px-4 py-3 text-ink font-medium focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10 transition-all"
                        autoFocus
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-ink mb-2">Species</label>
                      <div className="flex flex-wrap gap-3">
                        {speciesList.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => {
                              setSpecies(s);
                              setBreed(""); // Reset breed when species changes
                            }}
                            className={`hover-perk paw-btn border-2 px-4 py-2 text-[14px] font-bold transition-all ${
                              species === s
                                ? "border-brand bg-brand text-white shadow-md transform -translate-y-1"
                                : "border-hairline bg-surface text-body hover:border-brand/30 hover:text-ink hover:bg-surface/80"
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">Step 2 of 5</p>
                  <h1 className="mt-2 text-3xl font-display font-extrabold tracking-tight text-ink">More about {name || 'them'}</h1>
                  <p className="mt-2 text-sm text-body font-medium">This helps us personalize their care.</p>
                  
                  <div className="mt-8 flex flex-col gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-ink mb-2">Breed</label>
                      <select 
                        value={breed}
                        onChange={(e) => setBreed(e.target.value)}
                        className="w-full bg-surface border-2 border-hairline/80 rounded-[14px] px-4 py-3 text-ink font-medium focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10 transition-all appearance-none cursor-pointer"
                        autoFocus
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
                        placeholder="e.g. 2 years, 4 months"
                        className="w-full bg-surface border-2 border-hairline/80 rounded-[14px] px-4 py-3 text-ink font-medium focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10 transition-all"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">Step 3 of 5</p>
                  <h1 className="mt-2 text-3xl font-display font-extrabold tracking-tight text-ink">Vitals</h1>
                  <p className="mt-2 text-sm text-body font-medium">Sex and weight are required for safe triage.</p>
                  
                  <div className="mt-8 flex flex-col gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-ink mb-2">Sex</label>
                      <div className="flex flex-wrap gap-3">
                        {sexList.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setSex(s)}
                            className={`hover-perk paw-btn border-2 px-5 py-2.5 text-[14px] font-bold transition-all ${
                              sex === s
                                ? "border-brand bg-brand text-white shadow-md transform -translate-y-1"
                                : "border-hairline bg-surface text-body hover:border-brand/30 hover:text-ink hover:bg-surface/80"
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
                        placeholder="e.g. 45 lbs"
                        className="w-full bg-surface border-2 border-hairline/80 rounded-[14px] px-4 py-3 text-ink font-medium focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10 transition-all"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">Step 4 of 5</p>
                  <h1 className="mt-2 text-3xl font-display font-extrabold tracking-tight text-ink">Add a photo</h1>
                  <p className="mt-2 text-sm text-body font-medium">Help us recognize {name || 'your pet'}! (Optional)</p>
                  
                  <div className="mt-8 flex flex-col items-center justify-center">
                    <label className="cursor-pointer group flex flex-col items-center justify-center w-40 h-40 rounded-full border-4 border-dashed border-brand/40 bg-surface hover:bg-brand/5 hover:border-brand transition-all relative overflow-hidden shadow-sm">
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handlePhotoUpload} 
                        className="hidden" 
                      />
                      {photo ? (
                        <img src={photo} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <div className="flex flex-col items-center text-brand/70 group-hover:text-brand transition-colors">
                          <PawIcon size={32} className="mb-2" />
                          <span className="text-sm font-bold">Upload Photo</span>
                        </div>
                      )}
                    </label>
                    <p className="text-xs text-muted mt-6 text-center max-w-[200px]">
                      If you skip this, we will assign a beautiful custom animated avatar for {name}.
                    </p>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="text-center py-6">
                  <div className="h-28 w-28 mx-auto rounded-full bg-brand/10 flex items-center justify-center border-4 border-white shadow-md mb-6 relative overflow-hidden">
                    <PetAvatar photo={photo} species={species.toLowerCase().includes('cat') ? 'cat' : species.toLowerCase().includes('exotic') ? 'exotic' : 'dog'} name={name} className="w-full h-full" />
                  </div>
                  <h1 className="text-3xl font-display font-extrabold tracking-tight text-ink">{name} is ready!</h1>
                  <p className="mt-2 text-sm text-body font-medium max-w-xs mx-auto">
                    Their profile is set up. You can start a consult for them immediately.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-12 flex items-center justify-between border-t border-hairline/50 pt-6">
            <Button variant="ghost" onClick={back} className="hover-wag">
              {step === 0 ? "Cancel" : "Back"}
            </Button>
            <Button onClick={next} disabled={!canContinue()} className="cat-ear-btn shadow-md hover:shadow-lg">
              {step === TOTAL - 1 ? "Save pet" : "Continue"}
            </Button>
          </div>
        </article>
      </TiltCard>
    </div>
  );
}
