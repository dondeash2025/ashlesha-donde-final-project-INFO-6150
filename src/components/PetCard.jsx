
import PetDialog from './PetDialog.jsx';

function PetCard({ pet, isSelected, onSelect }) {
  return (
    <article
      className={`pet-card ${isSelected ? 'selected' : ''}`}
    >
      <img
        className="pet-image"
        src={pet.image}
        alt={`${pet.name}, a ${pet.breed}`}
      />

      <div className="pet-card-content">
        <h2>{pet.name}</h2>

        <p className="pet-breed">{pet.breed}</p>

        <dl className="pet-details">
          <dt>Animal</dt>
          <dd>{pet.type}</dd>

          <dt>Age</dt>
          <dd>{pet.age}</dd>

          <dt>Gender</dt>
          <dd>{pet.gender}</dd>

          <dt>Personality</dt>
          <dd>{pet.personality}</dd>
        </dl>

        <p className="pet-description">
          {pet.description}
        </p>

        <div className="pet-card-actions">
          <button
            className="select-button"
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(pet.id)}
          >
            {isSelected ? 'Selected Companion' : 'Select Companion'}
          </button>

          <PetDialog pet={pet} />
        </div>
      </div>
    </article>
  );
}

export default PetCard;
