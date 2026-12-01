// HomePage.js
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './styles/HomePage.css';
import useScrollReveal from './hooks/useScrollReveal';
import HeroSlider from './components/HeroSlider';
// Import icons from lucide-react
import { ChevronRight, Sparkles, Shirt, Crown, User, Instagram, Facebook, Twitter, Clock, Wand2, Loader2, Star, Menu, Sun, Moon } from 'lucide-react';
// Import Firebase
import { db } from './firebaseConfig';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import logo1 from "../src/assets/DOR white.png";
import logo2 from "../src/assets/DOR black.png"
// Import Helmet for SEO meta tags
import { Helmet } from 'react-helmet-async';
import CustomerReviewUpload from "./components/CustomerReviewUpload";
import CustomerReviewsSection from "./components/CustomerReviewsSection";
import Header from "./components/Header";
import CollaborationSection from "./components/CollaborationSection";
import EarnWithUsModal from "./components/EarnWithUsModal";
import ReviewsSection from './components/ReviewsSection';
// NOTE: Footer is now rendered globally in App.js (see components/Footer.js)

const WhatsAppIcon = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    aria-hidden="true"
  >
    <path
      fill="#25D366"
      d="M19.11 17.33c-.27-.14-1.57-.77-1.81-.85-.24-.09-.42-.14-.6.14-.17.27-.69.85-.84 1.03-.15.17-.31.19-.58.07-.27-.14-1.13-.42-2.16-1.33-.8-.7-1.35-1.56-1.51-1.83-.16-.27-.02-.42.12-.56.13-.13.27-.31.4-.47.13-.16.17-.27.27-.45.09-.18.05-.33-.02-.47-.07-.14-.6-1.44-.82-1.97-.22-.53-.44-.46-.6-.46-.16 0-.33-.02-.51-.02-.18 0-.47.07-.72.33-.25.27-.95.93-.95 2.27 0 1.33.97 2.63 1.11 2.81.14.18 1.91 2.93 4.63 4.1 2.72 1.17 2.72.78 3.21.75.49-.02 1.57-.64 1.79-1.27.22-.64.22-1.19.16-1.31-.05-.13-.24-.2-.51-.33zM16 3C9.37 3 4 8.37 4 15c0 2.11.55 4.09 1.51 5.8L4 29l8.36-1.48C13.99 28.45 14.98 28.6 16 28.6c6.63 0 12-5.37 12-12S22.63 3 16 3zm0 22.8c-.96 0-1.9-.16-2.78-.48l-.2-.07-4.87.86.9-4.75-.1-.2A9.83 9.83 0 0 1 6.8 15c0-5.07 4.13-9.2 9.2-9.2s9.2 4.13 9.2 9.2-4.13 9.2-9.2 9.2z"
    />
  </svg>
);


function HomePage() {
  const [menCategories, setMenCategories] = useState([]);
  const [womenCategories, setWomenCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [categoryError, setCategoryError] = useState('');
  const [allProducts, setAllProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [productFetchError, setProductFetchError] = useState('');

  // Store Locations Data - fetched dynamically
  const [storeLocations, setStoreLocations] = useState([]);
  const [loadingStores, setLoadingStores] = useState(true);
  const [storeError, setStoreError] = useState('');
  const [showEarnModal, setShowEarnModal] = useState(false);

  // THEME STATE & TOGGLE FUNCTION
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', newTheme); // Save the new theme choice
    setTheme(newTheme);
    window.dispatchEvent(new Event('themeChanged')); // Footer listens to this
  };

  // State for modal visibility
  const [showStoreModal, setShowStoreModal] = useState(() => {
    return !localStorage.getItem('selectedStore');
  });
  // State for scroll effect
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation(); // Get the current location object


  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        // Scroll smoothly to the element
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          // After scrolling, remove the hash from the URL without adding a history entry
          window.history.replaceState({}, document.title, window.location.pathname);
        }, 100);
      }
    }
  }, [location]); // Re-run effect when the location (hash) changes

  useEffect(() => {
    // Small delay to override browser's scroll restoration
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 0);
  }, []);

  useEffect(() => {
    const handleOpenStoreModal = () => {
      setShowStoreModal(true);
    };

    window.addEventListener("openStoreModal", handleOpenStoreModal);

    return () => {
      window.removeEventListener("openStoreModal", handleOpenStoreModal);
    };
  }, []);

  // Effect for scroll to add/remove 'scrolled' class
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // State for the image slider
  const [currentSlide, setCurrentSlide] = useState(0);

  // State for Style Advisor feature
  const [eventDescription, setEventDescription] = useState('');
  const [styleAdvice, setStyleAdvice] = useState('');
  const [isLoadingAdvice, setIsLoadingAdvice] = useState(false);
  const [adviceError, setAdviceError] = useState('');

  // --- Firebase Data Fetching for Categories ---
  useEffect(() => {
    const fetchCategories = async () => {
      setLoadingCategories(true);
      setCategoryError('');
      try {
        const menQuery = query(collection(db, 'menCategories'), orderBy('order'));
        const menSnapshot = await getDocs(menQuery);
        const menData = menSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setMenCategories(menData);

        const womenQuery = query(collection(db, 'womenCategories'), orderBy('order'));
        const womenSnapshot = await getDocs(womenQuery);
        const womenData = womenSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setWomenCategories(womenData);

      } catch (error) {
        console.error("Error fetching categories:", error);
        setCategoryError("Failed to load categories. Please try again later.");
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  // --- Firebase Data Fetching for Stores ---
  useEffect(() => {
    const fetchStores = async () => {
      setLoadingStores(true);
      setStoreError('');
      try {
        const storesCollectionRef = collection(db, 'filterOptions', 'stores', 'list');
        const storeSnapshot = await getDocs(storesCollectionRef);
        const fetchedStores = storeSnapshot.docs
          .map(doc => ({
            id: doc.id,
            name: doc.id,
            Address: doc.data().Address || '',
            mapsDest: doc.data().mapsDest || '',
            Addresses: doc.data().Addresses || '',
            image: doc.data().imageUrl || `https://placehold.co/1200x600/404040/e0e0e0?text=${doc.id.replace(/\s/g, '+')}`
          }))
          .sort((a, b) => b.name.localeCompare(a.name));
        setStoreLocations(fetchedStores);
      } catch (error) {
        console.error("Error fetching store locations:", error);
        setStoreError("Failed to load store locations. Please try again.");
      } finally {
        setLoadingStores(false);
      }
    };

    fetchStores();
  }, []); // Run once on component mount

  // Auto-slide functionality for store images
  useEffect(() => {
    if (storeLocations.length > 0) {
      const slideInterval = setInterval(() => {
        setCurrentSlide((prevSlide) => (prevSlide + 1) % storeLocations.length);
      }, 5000);

      return () => clearInterval(slideInterval);
    }
  }, [storeLocations.length]);

  // Function to handle dot clicks for slider
  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Function to toggle mobile menu visibility
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // --- Scroll Reveal Hooks for each section ---
  const [storesRef, storesIsVisible] = useScrollReveal({ threshold: 0.2 });
  const [sliderRef, sliderIsVisible] = useScrollReveal({ threshold: 0.2 });
  const [menRef, menIsVisible] = useScrollReveal({ threshold: 0.2 });
  const [womenRef, womenIsVisible] = useScrollReveal({ threshold: 0.2 });
  const [howItWorksRef, howItWorksIsVisible] = useScrollReveal({ threshold: 0.3 });
  const [styleAdvisorRef, styleAdvisorIsVisible] = useScrollReveal({ threshold: 0.2 });
  const [aboutUsRef, aboutUsIsVisible] = useScrollReveal({ threshold: 0.2 });
  const [testimonialsRef, testimonialsIsVisible] = useScrollReveal({ threshold: 0.2 });

  return (
    // APPLY THE DYNAMIC THEME CLASS HERE
    <div className={`home-page ${theme === 'light' ? 'light-theme' : 'dark-theme'}`}>
      {/* SEO Optimization with React Helmet */}
      <Helmet>
        <title>DOR - Dress On Rent | Designer Lehengas, Gowns & Sherwanis for Rent</title>

        <meta
          name="description"
          content="DOR offers luxury designer outfits on rent including lehengas, gowns, sherwanis, tuxedos and suits in Pune, Nagpur and Mumbai. Perfect for weddings, pre-wedding shoots, parties and special occasions."
        />

        <meta
          name="keywords"
          content="dress on rent pune, lehenga on rent pune, sherwani on rent pune, gown on rent nagpur, designer dress rental india, wedding dress on rent, tuxedo rental pune"
        />
        <link rel="canonical" href="https://www.dordressonrent.com/" />

        {/* LocalBusiness Schema Markup (JSON-LD) — JS comments removed because they make JSON invalid */}
        <script type="application/ld+json">
          {`
          {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "DOR - Dress On Rent",
            "url": "https://www.dordressonrent.com/",
            "image": "https://www.yourdorwebsite.com/logo.png",
            "description": "DOR offers premium lehengas, sherwanis, suits, gowns, and bridal wear on rent in Pune & Nagpur for weddings, parties, and special events. Find affordable, eco-friendly, and hassle-free dress rental services including designer outfits, maternity gowns, and specific occasion wear.",
            "address": [
              {
                "@type": "PostalAddress",
                "streetAddress": "Pudumjee Compound, 815/816, near Pudumjee Police Station, next to Smato, Camp, Bhawani Peth, Pune",
                "addressLocality": "Pune",
                "addressRegion": "MH",
                "postalCode": "411001",
                "addressCountry": "IN"
              },
              {
                "@type": "PostalAddress",
                "streetAddress": "Mount Vert Society, Square, Hinjewadi, Hinjawadi - Aundh Rd, next to Yug Honda, Kaspate Wasti, Pimpri-Chinchwad",
                "addressLocality": "Pimpri-Chinchwad",
                "addressRegion": "MH",
                "postalCode": "411057",
                "addressCountry": "IN"
              },
              {
                "@type": "PostalAddress",
                "streetAddress": "BSGN SOCIETY, 7, above ANNA IDLI, Shyam Nagar, Manish Nagar, Somalwada, Nagpur",
                "addressLocality": "Nagpur",
                "addressRegion": "MH",
                "postalCode": "440037",
                "addressCountry": "IN"
              }
            ],
            "telephone": "+918698797007",
            "priceRange": "500",
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
                ],
                "opens": "10:00",
                "closes": "21:00"
              }
            ],
            "sameAs": [
              "https://www.instagram.com/dor_designer?igsh=MWp4dmgyMWdibnMxcw==",
              "https://www.facebook.com/share/1D8F1q6RRZ/?mibextid=wwXIfr",
              "https://wa.me/918698797007?text=Hi%20DOR%20Wakad%2C%20I%27d%20like%20to%20rent%20an%20outfit"
            ]
          }
        `}
        </script>
      </Helmet>

      {/* Store Selection Modal */}
      {showStoreModal && (
        <div className="modal7-overlay">
          <div className="modal7-content">
            <h2 className="modal7-title">Welcome to DOR Dress On Rent!</h2>
            <p className="modal7-description">Please select your preferred store location to start Browse our collections.</p>
            {loadingStores ? (
              <div className="modal7-loading">
                <Loader2 size={32} className="animate-spin text-blue-500" />
                <p className="message-text">Loading stores...</p>
              </div>
            ) : storeError ? (
              <p className="modal7-error">{storeError}</p>
            ) : (
              <div className="modal7-store-options">
                {storeLocations.map((store) => (
                  <button
                    key={store.id}
                    className="btn btn-primary modal7-store-button"
                    onClick={() => {
                      localStorage.setItem('selectedStore', store.name);
                      window.dispatchEvent(new Event("storeChanged"));
                      setShowStoreModal(false);
                    }}
                  >
                    <span className="modal7-button-text">
                      {store.name}
                      {store.Address && ` / ${store.Address}`}
                      {store.Addresses && `(${store.Addresses})`}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <EarnWithUsModal
        showEarnModal={showEarnModal}
        setShowEarnModal={setShowEarnModal}
        theme={theme}
      />

      {/* Header */}
      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        scrolled={scrolled}
        isMobileMenuOpen={isMobileMenuOpen}
        toggleMobileMenu={toggleMobileMenu}
        setShowEarnModal={setShowEarnModal}
      />

      {/* STICKY SOCIAL BAR */}
      <div className="left-social-bar">
        <a href="https://www.instagram.com/dor_designer?igsh=MWp4dmgyMWdibnMxcw==" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <Instagram size={22} className="icon-instagram" />
        </a>
        <a href="https://www.facebook.com/share/1D8F1q6RRZ/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
          <Facebook size={22} className="icon-facebook" />
        </a>
        <a href="https://wa.me/918698797007?text=Hi%20DOR%20%2C%20need%20help%20with%20rentals" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
          <WhatsAppIcon size={22} className="icon-whatsapp" />
        </a>
      </div>

      {/* Hero Section */}
      <HeroSlider />

      {/* Store Locations Section */}
      <section
        id="stores-location"
        ref={storesRef}
        className={`section collab-collection ${storesIsVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}
      >
        <div className="container text-center">
          <h2 className="section-title">DOR Dress On Rent Stores</h2>
          {loadingStores ? (
            <div className="message-container loading">
              <Loader2 size={48} className="animate-spin text-blue-500" />
              <p className="message-text">Loading our dress rental stores...</p>
            </div>
          ) : storeError ? (
            <p className="message-container error">{storeError}</p>
          ) : storeLocations.length === 0 ? (
            <p className="message-container no-products">No store locations found.</p>
          ) : (
            <div className="grid-3-col">
              {storeLocations.map((store) => (
                <div
                  key={store.id}
                  className="store-card"
                  onClick={() => window.open(store.mapsDest, "_blank")}
                  style={{ cursor: "pointer" }}
                >
                  <img
                    src={store.image || ""}
                    alt={`DOR Dress On Rent store location in ${store.name}`}
                    className="store-card-image"
                    loading="lazy"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://placehold.co/400x300/cccccc/333333?text=DOR ${store.name} Store`;
                    }}
                  />

                  <h3 className="card-title">
                    {store.name}
                    {store.Address && ` / ${store.Address}`} Store
                    {store.Addresses && ` (${store.Addresses})`}
                  </h3>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Women's Collection Section */}
      <section id="women" ref={womenRef} className={`section bg-neutral-100 collab-collection ${womenIsVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
        <div className="container">
          <h2 className="section-title">Women's Collection </h2>

          {loadingCategories ? (
            <p className="text-center text-gray-600">Loading women's rental categories...</p>
          ) : categoryError ? (
            <p className="text-center text-red-500">{categoryError}</p>
          ) : (
            <div className={`grid-4-col stagger-grid ${womenIsVisible ? 'is-visible' : ''}`}>
              {womenCategories.map((category) => (
                <Link
                  to={`/collection/women/${category.name}`}
                  key={category.id}
                  className="category-card alt-card reveal-item"
                  aria-label={`Explore Women's ${category.name} collection for rent`}
                >
                  <img
                    src={category.imageUrl || category.image}
                    alt={`DOR Women's ${category.name} for rent in Pune and Nagpur, ideal for bridal, pre-wedding, or party wear`}
                    className="category-card-image"
                    loading="lazy"
                    onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/400x300/cccccc/333333?text=Women's ${category.name}`; }}
                  />
                  <div className="category-card-content">
                    <h3 className="card-title">{category.name}</h3>
                    <p className="card-subtitle">Discover More</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Men's Collection Section */}
      <section id="men" ref={menRef} className={`section bg-white collab-collection  ${menIsVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
        <div className="container">
          <h2 className="section-title">Men's Collection</h2>

          {loadingCategories ? (
            <p className="text-center text-gray-600">Loading men's rental categories...</p>
          ) : categoryError ? (
            <p className="text-center text-red-500">{categoryError}</p>
          ) : (
            <div className={`grid-4-col stagger-grid ${menIsVisible ? 'is-visible' : ''}`}>
              {menCategories.map((category) => (
                <Link
                  to={`/collection/men/${category.name}`}
                  key={category.id}
                  className="category-card reveal-item"
                  aria-label={`Explore Men's ${category.name} collection for rent`}
                >
                  <img
                    src={category.imageUrl || category.image}
                    alt={`DOR Men's ${category.name} collection for rent in Pune and Nagpur, including wedding wear and party wear options`}
                    className="category-card-image"
                    loading="lazy"
                    onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/400x300/cccccc/333333?text=Men's ${category.name}`; }}
                  />
                  <div className="category-card-content">
                    <h3 className="card-title">{category.name}</h3>
                    <p className="card-subtitle">Explore Styles</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works"
        ref={howItWorksRef}
        className={`section bg-white ${howItWorksIsVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"}`}
        style={{ transitionDelay: "0.1s" }}
      >
        <div className="container text-center">
          <h2 className="section-title">✨ How It Works ✨</h2>

          <div className="grid-3-col">

            {/* Step 1 */}
            <div
              className={`how-it-works-step-card ${howItWorksIsVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: "0.1s" }}
            >
              <div className="how-it-works-icon-wrapper">
                <Sparkles size={36} className="how-it-works-icon" />
              </div>

              <h3 className="card-title">1. RENT 👗</h3>

              <p className="step-description">
                👗 Visit our store & explore stunning outfits <br />
                💃 Try as much as you want — FREE unlimited trials! <br />
                📅 Book your favorite dress for your special dates <br />
                ⏳ Minimum rental: 3 days
              </p>
            </div>

            {/* Step 2 */}
            <div
              className={`how-it-works-step-card ${howItWorksIsVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: "0.2s" }}
            >
              <div className="how-it-works-icon-wrapper">
                <Shirt size={36} className="how-it-works-icon" />
              </div>

              <h3 className="card-title">2. SLAY 🔥</h3>

              <p className="step-description">
                📍 Day 1 – Pick up your outfit <br />
                🔥 Day 2 – Wear it & steal the spotlight <br />
                🔄 Day 3 – Return it, hassle-free <br />
                ➕ Need more time? Customize your rental days at an extra cost
              </p>
            </div>

            {/* Step 3 */}
            <div
              className={`how-it-works-step-card ${howItWorksIsVisible ? "animate-fade-in-up" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: "0.3s" }}
            >
              <div className="how-it-works-icon-wrapper">
                <Crown size={36} className="how-it-works-icon" />
              </div>

              <h3 className="card-title">3. RETURN 🧼</h3>

              <p className="step-description">
                🧼 We’ve got you covered! <br />
                ✔ Before pickup: Professionally dry-cleaned, sanitized & perfectly altered for you <br />
                ✔ After use: No stress — we handle the dry cleaning <br />
                💖 Zero maintenance. Maximum glam.
              </p>
            </div>

          </div>
        </div>
      </section>

      <CollaborationSection />

      {/* <CustomerReviewsSection /> */}
      {/* <CustomerReviewUpload onSubmitted={() => console.log("uploaded")} /> */}
      <ReviewsSection />

      {/* Footer removed — rendered globally from App.js */}
    </div>
  );
}

export default HomePage;