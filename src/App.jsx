import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import ApartmentCard from './components/ApartmentCard';
import ApartmentDetail from './components/ApartmentDetail';
import { apartments } from './data';

function App() {
  const [activeKiez, setActiveKiez] = useState('ALL');
  const [selectedApartment, setSelectedApartment] = useState(null);
  const [filters, setFilters] = useState({
    altbauOnly: false,
    anmeldungReady: false,
    petsAllowed: false,
    minRooms: '',
    minBedrooms: '',
    minSize: ''
  });

  const toggleFilter = (filterKey) => {
    setFilters(prev => ({ ...prev, [filterKey]: !prev[filterKey] }));
  };

  const handleNumericChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const filteredApartments = useMemo(() => {
    return apartments.filter(apt => {
      const matchKiez = activeKiez === 'ALL' || apt.neighborhood.toUpperCase() === activeKiez;
      const matchAltbau = !filters.altbauOnly || apt.buildingType === 'Altbau';
      const matchAnmeldung = !filters.anmeldungReady || apt.anmeldung === 'Possible';
      const matchPets = !filters.petsAllowed || apt.petsAllowed === true;
      const matchRooms = !filters.minRooms || apt.rooms >= parseFloat(filters.minRooms);
      const matchBedrooms = !filters.minBedrooms || apt.bedrooms >= parseInt(filters.minBedrooms);
      const matchSize = !filters.minSize || apt.size >= parseFloat(filters.minSize);

      return matchKiez && matchAltbau && matchAnmeldung && matchPets && matchRooms && matchBedrooms && matchSize;
    });
  }, [activeKiez, filters]);

  if (selectedApartment) {
    return <ApartmentDetail apartment={selectedApartment} onBack={() => setSelectedApartment(null)} />;
  }

  return (
    <div style={{ maxWidth: '100vw', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <FilterBar
        activeKiez={activeKiez}
        onKiezChange={setActiveKiez}
        filters={filters}
        onFilterToggle={toggleFilter}
        onNumericChange={handleNumericChange}
      />

      <main style={{ padding: '4rem 0', flexGrow: 1 }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {filteredApartments.length > 0 ? (
            filteredApartments.map(apt => (
              <ApartmentCard
                key={apt.id}
                apartment={apt}
                onClick={setSelectedApartment}
              />
            ))
          ) : (
            <div style={{ textAlign: 'center', padding: '10rem 1rem' }}>
              <p className="utility" style={{ opacity: 0.5 }}>No matching residences found.</p>
            </div>
          )}
        </div>
      </main>

      <footer style={{
        padding: '6rem 1rem',
        borderTop: 'var(--hairline)',
        textAlign: 'center',
        opacity: 0.3
      }}>
        <p className="utility" style={{ fontSize: '0.6rem' }}>© 2024 FLATFLINDER — BERLIN RESIDENCE PORTFOLIO</p>
      </footer>
    </div>
  );
}

export default App;
