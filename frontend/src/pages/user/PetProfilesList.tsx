import React from 'react';
import { PawPrint, Plus, ArrowRight, HeartPulse } from 'lucide-react';
import { ButtonLink } from '../../components/Button';
import { usePets } from '../../contexts/PetsContext';
import { PetAvatar } from '../../components/PetAvatar';

export const PetProfilesList: React.FC = () => {
  const { pets } = usePets();
  return (
    <div className="pet-profiles fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink">My Pets</h1>
          <p className="text-muted">Manage health profiles and records for your family.</p>
        </div>
        <ButtonLink to="/app/pets/add" variant="primary" icon>
          <Plus size={16} className="mr-2" /> Add a Pet
        </ButtonLink>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pets.map((pet) => (
          <div key={pet.id} className="bg-white rounded-2xl border border-line p-6 hover:shadow-md transition-shadow relative overflow-hidden group">
            {pet.status === 'attention' && (
              <div className="absolute top-4 right-4 text-coral-dark bg-coral-soft p-2 rounded-full">
                <HeartPulse size={16} />
              </div>
            )}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-line">
                <PetAvatar photo={pet.photo} species={pet.breed?.toLowerCase().includes('cat') ? 'cat' : 'dog'} name={pet.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-ink">{pet.name}</h3>
                <p className="text-sm text-muted">{pet.breed} · {pet.age}</p>
              </div>
            </div>
            
            <ButtonLink to={`/app/pets/${pet.id}`} variant="outline" className="w-full justify-center">
              View Profile <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </ButtonLink>
          </div>
        ))}
      </div>
    </div>
  );
};
