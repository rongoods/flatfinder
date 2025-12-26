import React from 'react';

const NumberSelector = ({ label, options, value, onChange }) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label className="utility" style={{ fontSize: '0.6rem', opacity: 0.5 }}>{label}</label>
            <div style={{
                display: 'flex',
                overflowX: 'auto',
                gap: '1.5rem',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                paddingBottom: '0.2rem'
            }}>
                {options.map((opt) => (
                    <button
                        key={opt}
                        onClick={() => onChange(opt === value ? '' : opt)}
                        className="utility"
                        style={{
                            fontSize: '0.7rem',
                            color: 'var(--charcoal)',
                            opacity: value === opt ? 1 : 0.3,
                            borderBottom: value === opt ? '1px solid var(--charcoal)' : '1px solid transparent',
                            padding: '0.2rem 0',
                            minWidth: '1.5rem',
                            textAlign: 'center'
                        }}
                    >
                        {opt}{label === 'Min m²' ? '+' : '+'}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default NumberSelector;
