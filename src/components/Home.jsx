
function Home({ selectedPet }) {
  return (
    <div className="home-page">
      <section className="hero-section">
        <p className="hero-label">WELCOME TO PAWMATCH</p>

        <h1>Find Your Perfect Companion</h1>

        <p className="hero-description">
          Every pet deserves a loving home, and every
          home deserves a little more love. Discover
          a furry friend who matches your personality
          and lifestyle.
        </p>
      </section>

      <section className="companion-section">
        <h2>Your Selected Companion</h2>

        <p className="section-description">
          Meet the furry friend you have currently selected.
        </p>

        <article className="companion-card">
          <img
            className="companion-image"
            src={selectedPet.image}
            alt={`${selectedPet.name}, a ${selectedPet.breed}`}
          />

          <div className="companion-details">
            <span className="companion-label">
              Your Current Match
            </span>

            <h3>{selectedPet.name}</h3>

            <dl className="pet-details">
              <dt>Animal</dt>
              <dd>{selectedPet.type}</dd>

              <dt>Breed</dt>
              <dd>{selectedPet.breed}</dd>

              <dt>Age</dt>
              <dd>{selectedPet.age}</dd>

              <dt>Gender</dt>
              <dd>{selectedPet.gender}</dd>

              <dt>Personality</dt>
              <dd>{selectedPet.personality}</dd>
            </dl>

            <p className="pet-description">
              {selectedPet.description}
            </p>
          </div>
        </article>

        <p className="selection-hint">
          Want to meet another furry friend? Visit the
          Explore Pets page to change your selection.
        </p>
      </section>
    </div>
  );
}

export default Home;
