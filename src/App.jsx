
import { useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './components/Home.jsx';
import Pets from './components/Pets.jsx';
import Adoption from './components/Adoption.jsx';
import FAQ from './components/FAQ.jsx';
import SkipLink from './components/SkipLink.jsx';
import { pets } from './data/pets.js';
import './App.css';

function getPage() {
  const hash = window.location.hash;

  if (hash === '#pets') {
    return 'pets';
  }

  if (hash === '#adoption') {
    return 'adoption';
  }

  if (hash === '#faq') {
    return 'faq';
  }

  return 'home';
}

function App() {
  const [page, setPage] = useState(getPage);
  const [selectedPet, setSelectedPet] = useState('milo');
  const [application, setApplication] = useState(null);

  const currentPet = pets.find(
    (pet) => pet.id === selectedPet
  );

  useEffect(() => {
    function handleHashChange() {
      setPage(getPage());
    }

    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  function handleApplicationSubmit(applicationData) {
    setApplication(applicationData);
  }

  return (
    <div className="site-layout">
      <SkipLink />

      <Header page={page} />

      <main
        className="site-main"
        id="main-content"
        tabIndex={-1}
      >
        {page === 'home' && (
          <Home selectedPet={currentPet} />
        )}

        {page === 'pets' && (
          <Pets
            pets={pets}
            selectedPet={selectedPet}
            setSelectedPet={setSelectedPet}
          />
        )}

        {page === 'adoption' && (
          <Adoption
            selectedPet={currentPet}
            application={application}
            onSubmitApplication={handleApplicationSubmit}
          />
        )}

        {page === 'faq' && <FAQ />}
      </main>

      <Footer />
    </div>
  );
}

export default App;
