// src/components/Footer.js
import React, { useEffect, useState } from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, Navigation } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import './Footer.css';

const stores = [
  {
    id: 'pune-wakad',
    name: 'DOR — Pune - PCMC',
    address:
      'Mount Vert Society Square, Hinjawadi - Aundh Rd, next to Yug Honda, Kaspate Wasti, Pimpri-Chinchwad, Maharashtra 411057',
    phoneDisplay: '+918698797007',
    phone: '+918698797007',
    email: 'contact@dordressonrent.com',
    instagram: 'https://www.instagram.com/dor_designer?igsh=MWp4dmgyMWdibnMxcw==',
    facebook: 'https://www.facebook.com/share/1D8F1q6RRZ/?mibextid=wwXIfr',
    whatsapp: 'https://wa.me/918698797007?text=Hi%20DOR%20Wakad%2C%20I%27d%20like%20to%20rent%20an%20outfit',
    mapsDest: 'https://share.google/jfvJEM6NjSnFAktzG',
  },
  {
    id: 'nagpur-civillines',
    name: 'DOR — Nagpur',
    address:
      'BSGN SOCIETY, 7, above ANNA IDLI, Shyam Nagar, Manish Nagar, Somalwada, Nagpur, Maharashtra 440037',
    phoneDisplay: '+918698797007',
    phone: '+918698797007',
    email: 'contact@dordressonrent.com',
    instagram: 'https://www.instagram.com/dor_designer?igsh=MWp4dmgyMWdibnMxcw==',
    facebook: 'https://www.facebook.com/share/1D8F1q6RRZ/?mibextid=wwXIfr',
    whatsapp: 'https://wa.me/918698797007?text=Hi%20DOR%20Nagpur%2C%20need%20help%20with%20rentals',
    mapsDest: 'https://share.google/aTKF4L5rbS4etRfLd',
  },
  {
    id: 'mumbai',
    name: 'DOR — Mumbai',
    address: 'Coming Soon',
    phoneDisplay: '+918698797007',
    phone: '+918698797007',
    email: 'contact@dordressonrent.com',
    instagram: 'https://www.instagram.com/dor_designer?igsh=MWp4dmgyMWdibnMxcw==',
    facebook: 'https://www.facebook.com/share/1D8F1q6RRZ/?mibextid=wwXIfr',
    whatsapp: 'https://wa.me/918698797007?text=Hi%20DOR%20Mumbai%2C%20I%27d%20like%20to%20rent%20an%20outfit',
    mapsDest: 'https://share.google/Nhmiv11PWx4sATzHi',
  },
];

const readTheme = () => localStorage.getItem('theme') || 'light';

/**
 * Site-wide footer.
 * Theme: uses the `theme` prop if given, otherwise follows the value saved
 * in localStorage ('light' | 'dark') and updates when HomePage toggles it.
 */
function Footer({ theme: themeProp }) {
  const [storedTheme, setStoredTheme] = useState(readTheme);

  useEffect(() => {
    const sync = () => setStoredTheme(readTheme());
    window.addEventListener('themeChanged', sync); // fired by toggleTheme
    window.addEventListener('storage', sync); // other tabs
    return () => {
      window.removeEventListener('themeChanged', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const theme = themeProp || storedTheme;

  return (
    <footer id="contact" className={`site-footer ${theme === 'light' ? 'site-footer--light' : 'site-footer--dark'}`}>
      <div className="site-footer__grid">
        {stores.map((s) => (
          <div className="site-footer__col" key={s.id}>
            <h3 className="site-footer__heading">{s.name}</h3>

            <ul className="site-footer__list">
              <li className="site-footer__item site-footer__item--top">
                <MapPin size={18} className="site-footer__icon" />
                <address className="site-footer__address">{s.address}</address>
              </li>
              <li className="site-footer__item">
                <Phone size={18} className="site-footer__icon" />
                <a href={`tel:${s.phone}`} className="site-footer__link">{s.phoneDisplay}</a>
              </li>
              <li className="site-footer__item">
                <Mail size={18} className="site-footer__icon" />
                <a href={`mailto:${s.email}`} className="site-footer__link">{s.email}</a>
              </li>
            </ul>

            <div className="site-footer__social">
              <a href={s.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} on Instagram`} title="Instagram">
                <Instagram size={22} className="icon-instagram" />
              </a>
              <a href={s.facebook} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} on Facebook`} title="Facebook">
                <Facebook size={22} className="icon-facebook" />
              </a>
              <a href={s.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${s.name}`} title="WhatsApp">
                <FaWhatsapp size={22} className="icon-whatsapp" />
              </a>
              <a href={s.mapsDest} target="_blank" rel="noopener noreferrer" aria-label={`Directions to ${s.name}`} title="Get Directions">
                <Navigation size={22} />
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="site-footer__copyright">
        &copy; {new Date().getFullYear()} DOR. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;