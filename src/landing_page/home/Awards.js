import React from 'react';

function Awards() {
    return ( 
        <div className='container mt-5'>
            <div className='row align-items-center'>
                <div className='col-md-6 text-center mb-4 mb-md-0'>
                    <img 
                        src='media/images/largestBroker.svg' 
                        alt='largest broker' 
                        className="img-fluid"
                        style={{ maxHeight: '250px' }}
                    /> 
                </div>
                <div className='col-md-6 mt-3'>
                    <h1>Largest broker in India</h1>
                    <p>
                        2+ million Zerodha clients contribute to over 15% of all retail order volumes in India
                        daily by trading and investing in:
                    </p>
                    <div className='row'>
                        <div className='col-6'>
                            <ul>
                                <li><p>Futures and Options</p></li>
                                <li><p>Commodities and Derivatives</p></li>
                                <li><p>Currency Derivatives</p></li>
                            </ul>
                        </div>
                        <div className='col-6'>
                            <ul>
                                <li><p>Stocks & IPOs</p></li>
                                <li><p>Direct mutual funds</p></li>
                                <li><p>Bonds & Gold</p></li>
                            </ul>
                        </div>
                    </div>
                    <img 
                        src='media/images/pressLogos.png' 
                        alt='Press Logos'
                        className="img-fluid mt-4"
                        style={{ maxHeight: '60px' }}
                    />
                </div>
            </div>
        </div>
     );
}

export default Awards;