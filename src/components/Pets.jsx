
import { useState } from 'react';
import PetCard from './PetCard.jsx';
import PetFilters from './PetFilters.jsx';

function Pets({ pets, selectedPet, setSelectedPet }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [animalType, setAnimalType] = useState('all');

  const filteredPets = pets.filter((pet) => {
    const search = searchTerm.trim().toLowerCase();

    const matchesSearch =
      pet.name.toLowerCase().includes(search) ||
      pet.breed.toLowerCase().includes(search);

    const matchesType =
      animalType === 'all' ||
      pet.type.toLowerCase() === animalType;

    return matchesSearch && matchesType;
  });

  const currentPet = pets.find(
    (pet) => pet.id === selectedPet
  );

  return (
    <section className="pets-page">
      <div className="page-intro">
        <p className="eyebrow">Meet your new best friend</p>

        <h1>Explore Our Pets</h1>

        <p>
          Every pet has a unique personality. Explore our
          furry friends and select the companion that
          feels right for you.
        </p>
      </div>

      <PetFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        animalType={animalType}
        setAnimalType={setAnimalType}
      />

      <p className="results-count" role="status">
        {filteredPets.length}{' '}
        {filteredPets.length === 1 ? 'pet' : 'pets'} found
      </p>

      {filteredPets.length > 0 ? (
        <div className="pet-grid">
          {filteredPets.map((pet) => (
            <PetCard
              key={pet.id}
              pet={pet}
              isSelected={selectedPet === pet.id}
              onSelect={setSelectedPet}
            />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <h2>No pets found</h2>
          <p>
            Try another search or clear your filters
            to explore all available pets.
          </p>
        </div>
      )}

      <p className="selection-summary" role="status">
        Your selected companion: <strong>{currentPet?.name}</strong>
      </p>
    </section>
  );
}

export default Pets;
