import React from 'react';

const Header = ({ language, setLanguage, t }) => {
    return (
        <header style={{
            padding: '2rem 1rem',
            borderBottom: 'var(--hairline)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'relative'
        }}>
            <div style={{ width: '80px' }}></div> {/* Spacer for symmetry */}
            <h1 className="editorial" style={{ margin: 0, textAlign: 'center', fontSize: '1.2rem', letterSpacing: '0.4rem' }}>
                FLATFLINDER
            </h1>
            <div style={{ display: 'flex', gap: '1rem', width: '80px', justifyContent: 'flex-end' }}>
                <button
                    onClick={() => setLanguage('en')}
                    className="utility"
                    style={{
                        fontSize: '0.6rem',
                        opacity: language === 'en' ? 1 : 0.3,
                        borderBottom: language === 'en' ? '1px solid var(--charcoal)' : 'none',
                        paddingBottom: '2px'
                    }}
                >
                    EN
                </button>
                <button
                    onClick={() => setLanguage('de')}
                    className="utility"
                    style={{
                        fontSize: '0.6rem',
                        opacity: language === 'de' ? 1 : 0.3,
                        borderBottom: language === 'de' ? '1px solid var(--charcoal)' : 'none',
                        paddingBottom: '2px'
                    }}
                >
                    DE
                </button>
            </div>
        </header>
    );
};

export default Header;
