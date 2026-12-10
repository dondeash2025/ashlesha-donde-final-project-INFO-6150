
import { useRef } from 'react';

function PetDialog({ pet }) {
  const dialogRef = useRef(null);

  function openDialog() {
    dialogRef.current.showModal();
  }

  function closeDialog() {
    dialogRef.current.close();
  }

  return (
    <>
      <button
        className="details-button"
        type="button"
        onClick={openDialog}
      >
        View Details
      </button>

      <dialog
        ref={dialogRef}
        className="pet-dialog"
        aria-labelledby={`dialog-title-${pet.id}`}
      >
        <div className="dialog-content">
          <button
            className="dialog-close"
            type="button"
            onClick={closeDialog}
            aria-label={`Close details for ${pet.name}`}
          >
            ✕
          </button>

          <img
            className="dialog-image"
            src={pet.image}
            alt={`${pet.name}, a ${pet.breed}`}
          />

          <h2 id={`dialog-title-${pet.id}`}>
            Meet {pet.name}
          </h2>

          <dl className="dialog-details">
            <dt>Animal</dt>
            <dd>{pet.type}</dd>

            <dt>Breed</dt>
            <dd>{pet.breed}</dd>

            <dt>Age</dt>
            <dd>{pet.age}</dd>

            <dt>Gender</dt>
            <dd>{pet.gender}</dd>
          </dl>

          <h3>About {pet.name}</h3>

          <p>{pet.description}</p>

          <button
            className="dialog-close-button"
            type="button"
            onClick={closeDialog}
          >
            Close Details
          </button>
        </div>
      </dialog>
    </>
  );
}

export default PetDialog;
