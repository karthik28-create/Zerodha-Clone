import React from 'react';

function Hero() {
    return ( 
        <div className="container p-5 mb-5">
            <div className="row text-center">
                <img src="media/images/homeHero.png" alt="Illustration showing investing options" className="mb-5" />

                <h1 className="mt-5">Invest in everything</h1>

                <p>Online platform to invest stocks, derivatives, mutual funds and more.</p>

                <div className="d-flex justify-content-center">
                    <button
                        className="btn btn-primary btn-sm mt-3"
                        style={{
                            minWidth: '80px',
                            width: 'auto',
                            padding: '6px 16px',
                            fontWeight: 'bold',
                            fontSize: '1rem',
                            borderRadius: '20px'
                        }}
                    >
                        Sign up now
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Hero;