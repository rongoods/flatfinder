import React from 'react';

const ApartmentCard = ({ apartment, onClick }) => {
    return (
        <div
            onClick={() => onClick(apartment)}
            style={{
                cursor: 'pointer',
                marginBottom: '6rem'
            }}
        >
            <div style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden', marginBottom: '1.5rem' }}>
                <img
                    src={apartment.images[0]}
                    alt={apartment.address}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
            </div>

            <div style={{ padding: '0 1rem' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
                    €{apartment.price.toLocaleString()} <span className="utility" style={{ fontSize: '0.8rem', verticalAlign: 'middle' }}>Warmmiete</span>
                </h2>

                <p className="utility" style={{ marginBottom: '0.5rem', opacity: 0.8 }}>
                    {apartment.address}, {apartment.neighborhood} ({apartment.microKiez})
                </p>

                <p style={{
                    fontFamily: 'var(--sans)',
                    fontSize: '0.9rem',
                    marginBottom: '1rem',
                    opacity: 0.7
                }}>
                    {apartment.size}m² | {apartment.rooms} Rooms ({apartment.bedrooms} Bed) | {apartment.floor}th Floor
                </p>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {apartment.anmeldung === 'Possible' && (
                        <div style={{
                            backgroundColor: 'var(--sage)',
                            color: 'white',
                            padding: '0.4rem 0.6rem',
                            fontSize: '0.65rem'
                        }} className="utility">
                            Anmeldung Possible
                        </div>
                    )}
                    {apartment.petsAllowed && (
                        <div style={{
                            border: 'var(--hairline)',
                            padding: '0.4rem 0.6rem',
                            fontSize: '0.65rem',
                            opacity: 0.8
                        }} className="utility">
                            Pets Friendly
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ApartmentCard;
