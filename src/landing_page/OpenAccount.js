import React from 'react';

function OpenAccount() {
    return ( 
        <div className="container p-5 mb-5">
            <div className="row text-center">
                <img src="media/images/homeHero.png" alt="Illustration: open an account" className="mb-5" />

                <h1 className="mt-5">Open a Zerodha Account</h1>

                <p>Modern platforms and apps, 0 investments, flat 20 intraday and F&O trades. </p>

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

export default OpenAccount;