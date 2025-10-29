
import React from 'react';

function Stats() {
  return (
    <div className="container my-5">
      <div className="row align-items-center">
        <div className="col-md-6 mb-4 mb-md-0 text-md-start">
          <h2 className="mb-3 fs-1 fw-bold">Trust with confidence</h2>

          <div className="mb-4">
            <h5 className="mb-2 fs-4 fw-semibold">Customer‑first always</h5>
            <p className="text-muted mb-3 fs-5" style={{ lineHeight: 1.6 }}>
              1.3+ crore customers trust Zerodha with ₹3.5+ lakh crore in equity investments.
            </p>

            <h5 className="mb-2 fs-4 fw-semibold">No spam or gimmicks</h5>
            <p className="text-muted mb-3 fs-5" style={{ lineHeight: 1.6 }}>
              Committed to transparency — no gimmicks, spam, or intrusive notifications.
            </p>

            <h5 className="mb-2 fs-4 fw-semibold">Best investing experience</h5>
            <p className="text-muted mb-3 fs-5" style={{ lineHeight: 1.6 }}>
              Simple, intuitive platforms for beginners and professionals.
            </p>

            <h5 className="mb-2 fs-4 fw-semibold">The Zerodha universe</h5>
            <p className="text-muted mb-0 fs-5" style={{ lineHeight: 1.6 }}>
              Access trading, investing and partner products from one place.
            </p>
          </div>
        </div>

        <div className="col-md-6 d-flex flex-column align-items-center text-center">
          <img
            src="media/images/ecosystem.png"
            alt="Zerodha ecosystem"
            className="img-fluid"
            style={{ maxWidth: '500px', width: '100%' }}
          />

          <div className="mt-4 w-100 d-flex flex-column align-items-center">
            <a href="/products" className="d-block text-primary mb-2 fs-5">
              Explore our products <i className="fas fa-arrow-right ms-2" aria-hidden="true"></i>
            </a>
            <a href="/kite-demo" className="d-block text-primary fs-5">
              Try Kite demo <i className="fas fa-arrow-right ms-2" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
