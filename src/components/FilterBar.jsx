import React from 'react';
import { kieze } from '../data';
import NumberSelector from './NumberSelector';

const FilterBar = ({
    activeKiez,
    onKiezChange,
    filters,
    onFilterToggle,
    onNumericChange,
    t
}) => {
    const [showFilters, setShowFilters] = React.useState(false);

    // Map kieze from data to translation keys
    const kiezMap = {
        'ALL': 'all',
        'PRENZLAUER BERG': 'prenzlauerBerg',
        'KREUZBERG': 'kreuzberg',
        'MITTE': 'mitte',
        'NEUKÖLLN': 'neukoelln',
        'CHARLOTTENBURG': 'charlottenburg'
    };

    return (
        <div style={{ position: 'sticky', top: 0, backgroundColor: 'var(--paper)', zIndex: 10 }}>
            {/* Primary Kiez Filters & Toggle */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1.5rem 1rem 1.5rem',
                borderBottom: 'var(--hairline)'
            }}>
                <div style={{
                    display: 'flex',
                    overflowX: 'auto',
                    gap: '2.5rem',
                    whiteSpace: 'nowrap',
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none',
                    flex: 1
                }}>
                    {kieze.map((kiez) => (
                        <button
                            key={kiez}
                            onClick={() => onKiezChange(kiez)}
                            className="utility"
                            style={{
                                color: 'var(--charcoal)',
                                borderBottom: activeKiez === kiez ? '1px solid var(--charcoal)' : '1px solid transparent',
                                paddingBottom: '0.2rem',
                                fontSize: '0.7rem'
                            }}
                        >
                            {t(kiezMap[kiez])}
                        </button>
                    ))}
                </div>

                <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="utility"
                    style={{
                        fontSize: '0.7rem',
                        marginLeft: '2rem',
                        padding: '0.5rem 1rem',
                        border: 'var(--hairline)',
                        backgroundColor: showFilters ? 'var(--charcoal)' : 'transparent',
                        color: showFilters ? 'var(--paper)' : 'var(--charcoal)',
                        transition: 'all 0.2s ease'
                    }}
                >
                    {t('filters')} {showFilters ? '−' : '+'}
                </button>
            </div>

            {showFilters && (
                <div style={{
                    backgroundColor: 'var(--paper)',
                    animation: 'fadeIn 0.3s ease'
                }}>
                    {/* Specialty Toggles */}
                    <div style={{
                        display: 'flex',
                        padding: '1.5rem 1rem',
                        gap: '2rem',
                        borderBottom: 'var(--hairline)',
                    }}>
                        <button
                            onClick={() => onFilterToggle('altbauOnly')}
                            className="utility"
                            style={{
                                fontSize: '0.6rem',
                                opacity: filters.altbauOnly ? 1 : 0.5,
                                textDecoration: filters.altbauOnly ? 'underline' : 'none'
                            }}
                        >
                            {t('altbauOnly')}
                        </button>

                        <button
                            onClick={() => onFilterToggle('anmeldungReady')}
                            className="utility"
                            style={{
                                fontSize: '0.6rem',
                                opacity: filters.anmeldungReady ? 1 : 0.5,
                                textDecoration: filters.anmeldungReady ? 'underline' : 'none'
                            }}
                        >
                            {t('anmeldungReady')}
                        </button>

                        <button
                            onClick={() => onFilterToggle('petsAllowed')}
                            className="utility"
                            style={{
                                fontSize: '0.6rem',
                                opacity: filters.petsAllowed ? 1 : 0.5,
                                textDecoration: filters.petsAllowed ? 'underline' : 'none'
                            }}
                        >
                            {t('petsAllowed')}
                        </button>
                    </div>

                    {/* Numerical Selectors */}
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        padding: '1.5rem 1rem',
                        gap: '2rem',
                        borderBottom: 'var(--hairline)'
                    }}>
                        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label className="utility" style={{ fontSize: '0.6rem', opacity: 0.5 }}>{t('zipCode')}</label>
                                <input
                                    type="text"
                                    maxLength="5"
                                    placeholder="10119"
                                    value={filters.zipCode || ''}
                                    onChange={(e) => onNumericChange('zipCode', e.target.value)}
                                    style={{ width: '80px', border: 'none', borderBottom: 'var(--hairline)', fontSize: '0.7rem', padding: '2px', textAlign: 'left', letterSpacing: '0.2em' }}
                                />
                            </div>
                            <NumberSelector
                                label={t('radius')}
                                options={[1, 2, 3, 5, 10]}
                                value={filters.radius}
                                onChange={(val) => onNumericChange('radius', val)}
                                suffix="km"
                            />
                        </div>
                        <NumberSelector
                            label={t('minRooms')}
                            options={[1, 1.5, 2, 2.5, 3, 3.5, 4, 5]}
                            value={filters.minRooms}
                            onChange={(val) => onNumericChange('minRooms', val)}
                        />
                        <NumberSelector
                            label={t('minBed')}
                            options={[1, 2, 3, 4]}
                            value={filters.minBedrooms}
                            onChange={(val) => onNumericChange('minBedrooms', val)}
                        />
                        <NumberSelector
                            label={t('minSize')}
                            options={[40, 60, 80, 100, 120, 150]}
                            value={filters.minSize}
                            onChange={(val) => onNumericChange('minSize', val)}
                        />
                    </div>
                </div>
            )}

            <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </div>
    );
};

export default FilterBar;
