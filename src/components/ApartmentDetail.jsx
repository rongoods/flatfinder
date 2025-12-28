import React, { useEffect } from 'react';

const ApartmentDetail = ({ apartment, onBack, t, language }) => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div style={{ paddingBottom: '8rem', backgroundColor: 'var(--paper)', minHeight: '100vh' }}>
            {/* Navigation */}
            <nav style={{ padding: '2rem 1rem' }}>
                <button onClick={onBack} className="utility" style={{ fontSize: '0.8rem', cursor: 'pointer' }}>
                    {t('backToSearch')}
                </button>
            </nav>

            {/* Hero Image Stack */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', backgroundColor: '#fff' }}>
                {apartment.images.map((img, index) => (
                    <div key={index} style={{ width: '100%', height: '80vh' }}>
                        <img
                            src={img}
                            alt={`${apartment.address} - ${index}`}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </div>
                ))}
            </div>

            {/* Main Content Container */}
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 1rem' }}>

                <h2 className="editorial" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{apartment.address}</h2>
                <div className="utility" style={{ fontSize: '0.8rem', opacity: 0.5, marginBottom: '4rem', letterSpacing: '0.2em' }}>
                    {apartment.neighborhood.toUpperCase()} — {apartment.microKiez.toUpperCase()}
                </div>

                {/* Hard Facts Grid */}
                <div style={{ marginBottom: '4rem' }}>
                    <h3 className="utility" style={{ fontSize: '0.7rem', marginBottom: '1.5rem', opacity: 0.5 }}>{t('hardFacts').toUpperCase()}</h3>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        border: 'var(--hairline)'
                    }}>
                        <div style={{ padding: '1.5rem', borderRight: 'var(--hairline)', borderBottom: 'var(--hairline)' }}>
                            <p className="utility" style={{ opacity: 0.5, marginBottom: '0.5rem', fontSize: '0.6rem' }}>{t('totalSize').toUpperCase()}</p>
                            <p className="serif" style={{ fontSize: '1.5rem' }}>{apartment.size}{t('unitSize')}</p>
                        </div>
                        <div style={{ padding: '1.5rem', borderRight: 'var(--hairline)', borderBottom: 'var(--hairline)' }}>
                            <p className="utility" style={{ opacity: 0.5, marginBottom: '0.5rem', fontSize: '0.6rem' }}>{t('totalRooms').toUpperCase()}</p>
                            <p className="serif" style={{ fontSize: '1.5rem' }}>{apartment.rooms}{t('unitRooms')}</p>
                        </div>
                        <div style={{ padding: '1.5rem', borderBottom: 'var(--hairline)' }}>
                            <p className="utility" style={{ opacity: 0.5, marginBottom: '0.5rem', fontSize: '0.6rem' }}>{t('bedrooms').toUpperCase()}</p>
                            <p className="serif" style={{ fontSize: '1.5rem' }}>{apartment.bedrooms}{t('unitBed')}</p>
                        </div>
                        <div style={{ padding: '1.5rem', borderRight: 'var(--hairline)', borderBottom: 'var(--hairline)' }}>
                            <p className="utility" style={{ opacity: 0.5, marginBottom: '0.5rem', fontSize: '0.6rem' }}>{t('floor').toUpperCase()}</p>
                            <p className="serif" style={{ fontSize: '1.5rem' }}>{apartment.floor}</p>
                        </div>
                        <div style={{ padding: '1.5rem', borderRight: 'var(--hairline)', borderBottom: 'var(--hairline)' }}>
                            <p className="utility" style={{ opacity: 0.5, marginBottom: '0.5rem', fontSize: '0.6rem' }}>{t('buildingType').toUpperCase()}</p>
                            <p className="serif" style={{ fontSize: '1.5rem' }}>{apartment.buildingType}</p>
                        </div>
                        <div style={{ padding: '1.5rem', borderBottom: 'var(--hairline)' }}>
                            <p className="utility" style={{ opacity: 0.5, marginBottom: '0.5rem', fontSize: '0.6rem' }}>{t('heatingType').toUpperCase()}</p>
                            <p className="serif" style={{ fontSize: '1.5rem' }}>{apartment.heatingType}</p>
                        </div>
                        <div style={{ padding: '1.5rem', borderRight: 'var(--hairline)' }}>
                            <p className="utility" style={{ opacity: 0.5, marginBottom: '0.5rem', fontSize: '0.6rem' }}>{t('pets').toUpperCase()}</p>
                            <p className="serif" style={{ fontSize: '1.2rem' }}>{apartment.petsAllowed ? t('possible') : t('notPossible') || 'N/A'}</p>
                        </div>
                        <div style={{ padding: '1.5rem' }}>
                            <p className="utility" style={{ opacity: 0.5, marginBottom: '0.5rem', fontSize: '0.6rem' }}>{t('available').toUpperCase()}</p>
                            <p className="serif" style={{ fontSize: '1.5rem' }}>{apartment.availableFrom}</p>
                        </div>
                    </div>
                </div>

                {/* Editorial Description */}
                <div style={{ maxWidth: '800px', marginBottom: '4rem' }}>
                    <h3 className="utility" style={{ fontSize: '0.7rem', marginBottom: '1.5rem', opacity: 0.5 }}>{t('editorial').toUpperCase()}</h3>
                    <p className="serif" style={{ fontSize: '1.8rem', lineHeight: '1.4', fontWeight: '300' }}>
                        {apartment.description}
                    </p>
                </div>

                {/* Compliance Section */}
                <div style={{ borderTop: 'var(--hairline)', paddingTop: '4rem' }}>
                    <h3 className="utility" style={{ marginBottom: '2rem', fontSize: '0.8rem', opacity: 0.5 }}>{t('compliance').toUpperCase()}</h3>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div style={{
                            border: 'var(--hairline)',
                            padding: '1rem 1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.5rem',
                            minWidth: '200px'
                        }}>
                            <span className="utility" style={{ fontSize: '0.6rem', opacity: 0.5 }}>{t('anmeldungReady')}</span>
                            <span className="utility" style={{ color: apartment.anmeldung === 'Possible' ? 'var(--sage)' : 'inherit', fontSize: '0.8rem' }}>
                                {apartment.anmeldung === 'Possible' ? `✓ ${t('possible')}` : 'N/A'}
                            </span>
                        </div>
                        <div style={{
                            border: 'var(--hairline)',
                            padding: '1rem 1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.5rem',
                            minWidth: '200px'
                        }}>
                            <span className="utility" style={{ fontSize: '0.6rem', opacity: 0.5 }}>WBS Requirement</span>
                            <span className="utility" style={{ fontSize: '0.8rem' }}>
                                {apartment.wbs === 'Required' ? t('required') : t('notRequired')}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Sticky Footer */}
            <div style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '1.5rem',
                backgroundColor: 'var(--charcoal)',
                color: '#fff',
                textAlign: 'center',
                zIndex: 100
            }}>
                <button className="utility" style={{ color: '#fff', fontSize: '0.9rem', width: '100%', cursor: 'pointer', background: 'none', border: 'none' }}>
                    {t('requestExpose')}
                </button>
            </div>
        </div>
    );
};

export default ApartmentDetail;
