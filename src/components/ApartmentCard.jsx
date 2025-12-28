import React from 'react';

const ApartmentCard = ({ apartment, onClick, t }) => {
    return (
        <div
            onClick={onClick}
            style={{
                cursor: 'pointer',
                borderBottom: 'var(--hairline)',
                paddingBottom: '2.5rem'
            }}
        >
            <div style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden', marginBottom: '1.5rem' }}>
                <img
                    src={apartment.images[0]}
                    alt={apartment.address}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <h2 className="editorial" style={{ fontSize: '1.4rem', margin: 0 }}>
                    {apartment.address}
                </h2>
                <span className="editorial" style={{ fontSize: '1.2rem' }}>
                    € {apartment.price} {t('warmmiete')}
                </span>
            </div>

            <div className="utility" style={{ fontSize: '0.6rem', opacity: 0.5, letterSpacing: '0.1rem', marginBottom: '1.5rem' }}>
                {apartment.neighborhood.toUpperCase()} — {apartment.microKiez.toUpperCase()}
            </div>

            <div style={{ display: 'flex', gap: '2rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span className="utility" style={{ fontSize: '0.5rem', opacity: 0.5 }}>{t('totalSize').toUpperCase()}</span>
                    <span className="utility" style={{ fontSize: '0.7rem' }}>{apartment.size}{t('unitSize')}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span className="utility" style={{ fontSize: '0.5rem', opacity: 0.5 }}>{t('totalRooms').toUpperCase()}</span>
                    <span className="utility" style={{ fontSize: '0.7rem' }}>{apartment.rooms}{t('unitRooms')}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span className="utility" style={{ fontSize: '0.5rem', opacity: 0.5 }}>{t('bedrooms').toUpperCase()}</span>
                    <span className="utility" style={{ fontSize: '0.7rem' }}>{apartment.bedrooms}{t('unitBed')}</span>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
                {apartment.anmeldung === 'Possible' && (
                    <div className="utility" style={{
                        fontSize: '0.5rem',
                        padding: '4px 8px',
                        backgroundColor: 'var(--sage)',
                        color: 'var(--paper)'
                    }}>
                        {t('anmeldungReady').toUpperCase()}
                    </div>
                )}
                {apartment.petsAllowed && (
                    <div className="utility" style={{
                        fontSize: '0.5rem',
                        padding: '4px 8px',
                        border: 'var(--hairline)',
                        opacity: 0.7
                    }}>
                        {t('petsAllowed').toUpperCase()}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ApartmentCard;
