import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import ApartmentCard from './components/ApartmentCard';
import ApartmentDetail from './components/ApartmentDetail';
import { apartments, kieze, zipCoords } from './data';
import { translations } from './translations';

const getDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

function App() {
  const [activeKiez, setActiveKiez] = useState('ALL');
  const [selectedApartment, setSelectedApartment] = useState(null);
  const [language, setLanguage] = useState('en');
  const [filters, setFilters] = useState({
    altbauOnly: false,
    anmeldungReady: false,
    petsAllowed: false,
    minRooms: '',
    minBedrooms: '',
    minSize: '',
    zipCode: '',
    radius: ''
  });

  const t = (key) => translations[language][key] || key;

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

      let matchGeo = true;
      if (filters.zipCode && filters.radius && zipCoords[filters.zipCode]) {
        const target = zipCoords[filters.zipCode];
        const dist = getDistance(target.lat, target.lng, apt.coords.lat, apt.coords.lng);
        matchGeo = dist <= parseFloat(filters.radius);
      } else if (filters.zipCode && !filters.radius) {
        matchGeo = apt.zip === filters.zipCode;
      }

      return matchKiez && matchAltbau && matchAnmeldung && matchPets && matchRooms && matchBedrooms && matchSize && matchGeo;
    });
  }, [activeKiez, filters]);

  if (selectedApartment) {
    return (
      <ApartmentDetail
        apartment={selectedApartment}
        onBack={() => setSelectedApartment(null)}
        t={t}
        language={language}
      />
    );
  }

  return (
    <div style={{ backgroundColor: 'var(--paper)', minHeight: '100vh' }}>
      <Header
        language={language}
        setLanguage={setLanguage}
        t={t}
      />
      <FilterBar
        activeKiez={activeKiez}
        onKiezChange={setActiveKiez}
        filters={filters}
        onFilterToggle={toggleFilter}
        onNumericChange={handleNumericChange}
        t={t}
      />

      <main style={{ padding: '0 1rem 5rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
          gap: '2.5rem',
          marginTop: '2rem'
        }}>
          {filteredApartments.length > 0 ? (
            filteredApartments.map(apt => (
              <ApartmentCard
                key={apt.id}
                apartment={apt}
                onClick={() => setSelectedApartment(apt)}
                t={t}
              />
            ))
          ) : (
            <div style={{ textAlign: 'center', padding: '10rem 1rem' }}>
              <p className="utility" style={{ opacity: 0.5 }}>{t('no_matching_residences')}</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
