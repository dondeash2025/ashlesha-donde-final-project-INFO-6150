
import AdoptionForm from './AdoptionForm.jsx';
import AdoptionSummary from './AdoptionSummary.jsx';

function Adoption({
  selectedPet,
  application,
  onSubmitApplication
}) {
  return (
    <section className="adoption-page">
      <div className="page-intro">
        <p className="eyebrow">Start your adoption journey</p>

        <h1>Give a Pet a Forever Home</h1>

        <p>
          Welcoming a pet into your life is a wonderful
          commitment. Take the first step by completing
          an adoption application.
        </p>
      </div>

      <section className="adoption-companion">
        <img
          className="adoption-pet-image"
          src={selectedPet.image}
          alt={`${selectedPet.name}, a ${selectedPet.breed}`}
        />

        <div className="adoption-pet-info">
          <p className="eyebrow">Your selected companion</p>

          <h2>{selectedPet.name}</h2>

          <p>
            {selectedPet.breed} · {selectedPet.age}
          </p>

          <p>{selectedPet.description}</p>

          <a className="change-pet-link" href="#pets">
            Choose a different companion
          </a>
        </div>
      </section>

      <section className="adoption-information">
        <h2>Before You Apply</h2>

        <p>
          Adopting a pet requires time, patience,
          financial responsibility, and a safe
          living environment.
        </p>

        <ul>
          <li>Provide a safe and comfortable home.</li>
          <li>Commit to regular veterinary care.</li>
          <li>Provide daily exercise and attention.</li>
          <li>Be prepared for a long-term commitment.</li>
        </ul>
      </section>

      <AdoptionForm
        selectedPet={selectedPet}
        onSubmitApplication={onSubmitApplication}
      />

      <AdoptionSummary application={application} />
    </section>
  );
}

export default Adoption;
