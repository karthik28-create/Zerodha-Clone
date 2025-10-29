import React from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';

function Education() {
  return (
    <div className="container my-5">
      <div className="row align-items-center">
        <div className="col-md-6 mb-4 mb-md-0">
          <img src="media/images/education.svg" alt="Education" />
        </div>

        <div className="col-md-6">
          <h1 className="mb-3">Free and open market education</h1>
          <p className="mb-3">
            Varsity, the largest online stock market education resource in India, is completely free and open for all.
          </p>
          <a href="/varsity" className="d-block text-primary mb-4 fs-5">
            Explore Varsity <i className="fa-solid fa-arrow-right ms-2"></i>
          </a>

          <p>
            TradingQ&A, the most active trading and investment community in India, has 500K+ questions and answers.
          </p>

          <a href="/tradingqa" className="d-block text-primary fs-5">
            Visit TradingQ&A <i className="fa-solid fa-arrow-right ms-2"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
