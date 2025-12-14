function Footer() {
  return (
    <footer className="mt-auto bg-dark text-white">
      {/* Main Footer Content */}
      <div className="container py-5">
        <div className="row g-4">
          {/* Brand & Description */}
          <div className="col-lg-4 col-md-6">
            <h5 className="text-warning mb-3 fw-bold">
              <i className="bi bi-shop me-2"></i>
              Restaurant Name
            </h5>
            <p className="text-white-50 mb-3">
              The quick brown fox jumps over the lazy dog. I repeat, the quick
              brown fox jumps over the lazy dog
            </p>
            <div className="d-flex gap-3">
              <a
                href="#"
                className="text-white fs-4 hover-warning"
                style={{ transition: "color 0.3s" }}
              >
                <i className="bi bi-facebook"></i>
              </a>
              <a
                href="#"
                className="text-white fs-4 hover-warning"
                style={{ transition: "color 0.3s" }}
              >
                <i className="bi bi-instagram"></i>
              </a>
              <a
                href="#"
                className="text-white fs-4 hover-warning"
                style={{ transition: "color 0.3s" }}
              >
                <i className="bi bi-twitter"></i>
              </a>
              <a
                href="#"
                className="text-white fs-4 hover-warning"
                style={{ transition: "color 0.3s" }}
              >
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>

          {/* Working Hours */}
          <div className="col-lg-4 col-md-6">
            <h5 className="text-warning mb-3 fw-bold">
              <i className="bi bi-clock me-2"></i>
              Program
            </h5>
            <ul className="list-unstyled text-white-50">
              <li className="mb-2 d-flex justify-content-between">
                <span>Mon - Sun</span>
              </li>
              <li className="mb-2">
                <i className="bi bi-check-circle-fill text-success me-2"></i>
                We're open everyday!
              </li>
              <li className="mb-2">
                <i className="bi bi-telephone-fill text-warning me-2"></i>
                <a
                  href="tel:+40123456789"
                  className="text-white-50 text-decoration-none"
                >
                  +40 123 456 789
                </a>
              </li>
              <li>
                <i className="bi bi-envelope-fill text-warning me-2"></i>
                <a
                  href="mailto:contact@restaurant.ro"
                  className="text-white-50 text-decoration-none"
                >
                  contact@restaurant.ro
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-top border-secondary">
        <div className="container py-3">
          <div className="row align-items-center">
            <div className="col-md-6 text-center text-md-start mb-2 mb-md-0">
              <small className="text-white-50">
                © 2026 Restaurant Name. All Rights reserverd!
              </small>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <small className="text-white-50">
                <i className="bi bi-heart-fill text-white-50"></i>
              </small>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
