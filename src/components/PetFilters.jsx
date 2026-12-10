
function PetFilters({
  searchTerm,
  setSearchTerm,
  animalType,
  setAnimalType
}) {
  function clearFilters() {
    setSearchTerm('');
    setAnimalType('all');
  }

  return (
    <section className="pet-filters" aria-label="Find pets">
      <div className="filter-field">
        <label htmlFor="pet-search">Search pets</label>

        <input
          id="pet-search"
          type="search"
          placeholder="Search by name or breed"
          value={searchTerm}
          onChange={(event) =>
            setSearchTerm(event.target.value)
          }
        />
      </div>

      <div className="filter-field">
        <label htmlFor="animal-type">Animal type</label>

        <select
          id="animal-type"
          value={animalType}
          onChange={(event) =>
            setAnimalType(event.target.value)
          }
        >
          <option value="all">All animals</option>
          <option value="dog">Dogs</option>
          <option value="cat">Cats</option>
        </select>
      </div>

      <button
        className="clear-filters"
        type="button"
        onClick={clearFilters}
      >
        Clear filters
      </button>
    </section>
  );
}

export default PetFilters;
