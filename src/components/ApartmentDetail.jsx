import React, { useEffect } from 'react';

const ApartmentDetail = ({ apartment, onBack }) => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div style={{ paddingBottom: '8rem' }}>
            {/* Navigation */}
            <nav style={{ padding: '2rem 1rem' }}>
                <button onClick={onBack} className="utility" style={{ fontSize: '0.8rem' }}>
                    ← Back to search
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

                {/* Hard Facts Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    border: 'var(--hairline)',
                    marginBottom: '4rem'
                }}>
                    <div style={{ padding: '1.5rem', borderRight: 'var(--hairline)', borderBottom: 'var(--hairline)' }}>
                        <p className="utility" style={{ opacity: 0.5, marginBottom: '0.5rem' }}>Total Size</p>
                        <p className="serif" style={{ fontSize: '1.5rem' }}>{apartment.size}m²</p>
                    </div>
                    <div style={{ padding: '1.5rem', borderRight: 'var(--hairline)', borderBottom: 'var(--hairline)' }}>
                        <p className="utility" style={{ opacity: 0.5, marginBottom: '0.5rem' }}>Total Rooms</p>
                        <p className="serif" style={{ fontSize: '1.5rem' }}>{apartment.rooms}</p>
                    </div>
                    <div style={{ padding: '1.5rem', borderBottom: 'var(--hairline)' }}>
                        <p className="utility" style={{ opacity: 0.5, marginBottom: '0.5rem' }}>Bedrooms</p>
                        <p className="serif" style={{ fontSize: '1.5rem' }}>{apartment.bedrooms}</p>
                    </div>
                    <div style={{ padding: '1.5rem', borderRight: 'var(--hairline)', borderBottom: 'var(--hairline)' }}>
                        <p className="utility" style={{ opacity: 0.5, marginBottom: '0.5rem' }}>Floor Level</p>
                        <p className="serif" style={{ fontSize: '1.5rem' }}>{apartment.floor}th</p>
                    </div>
                    <div style={{ padding: '1.5rem', borderRight: 'var(--hairline)', borderBottom: 'var(--hairline)' }}>
                        <p className="utility" style={{ opacity: 0.5, marginBottom: '0.5rem' }}>Building Type</p>
                        <p className="serif" style={{ fontSize: '1.5rem' }}>{apartment.buildingType}</p>
                    </div>
                    <div style={{ padding: '1.5rem', borderBottom: 'var(--hairline)' }}>
                        <p className="utility" style={{ opacity: 0.5, marginBottom: '0.5rem' }}>Heating Type</p>
                        <p className="serif" style={{ fontSize: '1.5rem' }}>{apartment.heatingType}</p>
                    </div>
                    <div style={{ padding: '1.5rem', borderRight: 'var(--hairline)' }}>
                        <p className="utility" style={{ opacity: 0.5, marginBottom: '0.5rem' }}>Pets Policy</p>
                        <p className="serif" style={{ fontSize: '1.2rem' }}>{apartment.petsAllowed ? 'Allowed' : 'Not Allowed'}</p>
                    </div>
                    <div style={{ padding: '1.5rem' }}>
                        <p className="utility" style={{ opacity: 0.5, marginBottom: '0.5rem' }}>Available From</p>
                        <p className="serif" style={{ fontSize: '1.5rem' }}>{apartment.availableFrom}</p>
                    </div>
                </div>

                {/* Editorial Description */}
                <div style={{ maxWidth: '800px', marginBottom: '4rem' }}>
                    <p className="serif" style={{ fontSize: '1.8rem', lineHeight: '1.4', fontWeight: '300' }}>
                        {apartment.description}
                    </p>
                </div>

                {/* Compliance Section */}
                <div style={{ borderTop: 'var(--hairline)', paddingTop: '4rem' }}>
                    <h3 className="utility" style={{ marginBottom: '2rem', fontSize: '0.8rem' }}>Bureaucracy Status</h3>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div style={{
                            border: 'var(--hairline)',
                            padding: '1rem 1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.5rem'
                        }}>
                            <span className="utility" style={{ fontSize: '0.6rem', opacity: 0.5 }}>Anmeldung</span>
                            <span className="utility" style={{ color: apartment.anmeldung === 'Possible' ? 'var(--sage)' : 'inherit' }}>
                                {apartment.anmeldung === 'Possible' ? '✓ Ready' : 'N/A'}
                            </span>
                        </div>
                        <div style={{
                            border: 'var(--hairline)',
                            padding: '1rem 1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.5rem'
                        }}>
                            <span className="utility" style={{ fontSize: '0.6rem', opacity: 0.5 }}>WBS Requirement</span>
                            <span className="utility">
                                {apartment.wbs === 'Required' ? 'Required' : 'Not Required'}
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
                <button className="utility" style={{ color: '#fff', fontSize: '0.9rem', width: '100%' }}>
                    Request Exposé & Viewing
                </button>
            </div>
        </div>
    );
};

export default ApartmentDetail;
