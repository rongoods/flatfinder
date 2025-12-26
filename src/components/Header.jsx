import React from 'react';

const Header = () => {
    return (
        <header style={{
            padding: '4rem 1rem',
            textAlign: 'center',
            borderBottom: 'var(--hairline)'
        }}>
            <h1 style={{
                fontSize: '3.5rem',
                letterSpacing: '0.4em',
                textTransform: 'uppercase',
                fontWeight: '300',
                margin: 0
            }}>
                Flatflinder
            </h1>
        </header>
    );
};

export default Header;
