import React, { useEffect, useState } from "react";
import { Menu, ChevronRight, Download } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import logo2 from "../assets/DOR black.png";

const plainButton = {
  background: "none",
  border: "none",
  cursor: "pointer",
  font: "inherit"
};

function Header({
  theme,
  toggleTheme,
  scrolled,
  isMobileMenuOpen,
  toggleMobileMenu,
  setShowEarnModal
}) {
  const navigate = useNavigate();

  const [selectedStore, setSelectedStore] = useState("");

  useEffect(() => {
    const updateStore = () => {
      const store = localStorage.getItem("selectedStore");
      setSelectedStore(store || "");
    };

    // initial load
    updateStore();

    // custom event listener
    window.addEventListener("storeChanged", updateStore);

    return () => {
      window.removeEventListener("storeChanged", updateStore);
    };
  }, []);

  const handleChangeStore = () => {
    localStorage.removeItem("selectedStore");

    setSelectedStore("");

    navigate("/");

    // open modal instantly
    window.dispatchEvent(new Event("openStoreModal"));
  };

  // WhatsApp text must be URL-encoded (store names contain spaces and "—")
  const rentNowUrl = `https://wa.me/918698797007?text=${encodeURIComponent(
    `Hi, I want to rent an outfit from DOR ${selectedStore}`.trim()
  )}`;

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="header-container">

        {/* Logo */}
        <Link
          to="/"
          className="header-logo animate-pulse-custom"
          aria-label="DOR Dress On Rent - Home"
        >
          <div className="logo-3d-container">
            <img
              src={logo2}
              alt="DOR Dress On Rent logo"
              className="logo-image"
            />
          </div>
        </Link>

        <div className="header-nav-wrapper">

          {/* Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Main navigation">

            <Link to="/#men" className="nav-link group" title="Men's outfits on rent">
              Men
              <span className="nav-link-underline"></span>
            </Link>

            <Link to="/#women" className="nav-link group" title="Women's outfits on rent">
              Women
              <span className="nav-link-underline"></span>
            </Link>

            <Link to="/#stores-location" className="nav-link group" title="DOR store locations">
              Stores Location
              <span className="nav-link-underline"></span>
            </Link>

            {/* Opens a modal, so it is a button (a link without an href is not crawlable) */}
            <button
              type="button"
              onClick={() => setShowEarnModal(true)}
              className="nav-link group"
              style={plainButton}
            >
              Share Your Wardrobe
              <span className="nav-link-underline"></span>
            </button>

            <Link to="/#contact" className="nav-link group" title="Contact DOR Dress On Rent">
              Contact Us
              <span className="nav-link-underline"></span>
            </Link>

            <Link to="/partner" className="nav-link group" title="Dress On Rent franchise">
              Franchise
              <span className="nav-link-underline"></span>
            </Link>

            <Link to="/blog" className="nav-link group" title="DOR blog">
              Blog
              <span className="nav-link-underline"></span>
            </Link>

            {/* Store Switch */}
            <button
              type="button"
              onClick={handleChangeStore}
              className="nav-link group store-switch-btn"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer"
              }}
            >
              {selectedStore || "Change Store"}
              <span className="nav-link-underline"></span>
            </button>

            {/* Download App */}
            <Link to="/download-app" className="download-app-btn" title="Download the DOR app">
              <Download size={18} aria-hidden="true" />
              Download App
            </Link>

            {/* CTA */}
            <a
              href={rentNowUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button"
            >
              Rent Now
              <ChevronRight size={18} className="icon-right" aria-hidden="true" />
            </a>
          </nav>

          {/* Mobile Header Actions */}
          <div className="mobile-header-actions">

            {/* Store Switch */}
            <button
              type="button"
              onClick={handleChangeStore}
              className="mobile-store-switch"
            >
              {selectedStore || "Store"}
            </button>

            {/* Download App (outside the hamburger menu) */}
            <Link
              to="/download-app"
              className="mobile-download-btn"
              aria-label="Download App"
            >
              <Download size={16} aria-hidden="true" />
              <span>App</span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className={`mobile-menu-button ${isMobileMenuOpen ? "rotate-90" : ""}`}
              onClick={toggleMobileMenu}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={Boolean(isMobileMenuOpen)}
              aria-controls="mobile-nav"
            >
              <Menu size={28} aria-hidden="true" />
            </button>

          </div>

        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
          <ul className="mobile-nav-list">

            <li>
              <Link to="/#men" className="mobile-nav-item" onClick={toggleMobileMenu}>
                Men's Collection
              </Link>
            </li>

            <li>
              <Link to="/#women" className="mobile-nav-item" onClick={toggleMobileMenu}>
                Women's Collection
              </Link>
            </li>

            <li>
              <Link to="/#stores-location" className="mobile-nav-item" onClick={toggleMobileMenu}>
                Our Stores Location
              </Link>
            </li>

            <li>
              <Link to="/#contact" className="mobile-nav-item" onClick={toggleMobileMenu}>
                Contact Us
              </Link>
            </li>

            <li>
              <Link to="/blog" className="mobile-nav-item" onClick={toggleMobileMenu}>
                Blog
              </Link>
            </li>

            <li>
              <button
                type="button"
                className="mobile-nav-item"
                onClick={() => {
                  handleChangeStore();
                  toggleMobileMenu();
                }}
                style={{ ...plainButton, width: "100%", textAlign: "left" }}
              >
                {selectedStore || "Change Store"}
              </button>
            </li>

            <li>
              <button
                type="button"
                className="mobile-nav-item"
                onClick={() => {
                  setShowEarnModal(true);
                  toggleMobileMenu();
                }}
                style={{ ...plainButton, width: "100%", textAlign: "left" }}
              >
                Share Your Wardrobe
              </button>
            </li>

            <li>
              <Link to="/partner" className="mobile-nav-item" onClick={toggleMobileMenu}>
                Franchise
              </Link>
            </li>

          </ul>
        </nav>
      )}
    </header>
  );
}

export default Header;