
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, getDocs, query, orderBy } from "firebase/firestore";

import { db } from "../firebaseConfig";
import { Brand } from "./Brand";
import { whatsappLink } from "./whatsapp";

import "./Collections.css";

function CollectionCards({ items, gender, loading }) {
  if (loading) {
    return (
      <div className="dor-collection-status">
        Loading collections...
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="dor-collection-status">
        No collections available.
      </div>
    );
  }

  return (
    <div className="dor-arches">
      {items.map((item) => (
        <Link
          className="dor-arch"
          key={item.id}
          to={`/collection/${gender}/${encodeURIComponent(item.name)}`}
          aria-label={`Explore ${item.name}`}
        >
          <span className="dor-arch-img">
            {item.imageUrl ? (
              <img
                src={item.imageUrl}
                alt={item.name}
                loading="lazy"
              />
            ) : (
              <span className="dor-arch-placeholder">
                Image unavailable
              </span>
            )}
          </span>

          <span className="dor-arch-overlay" />

          <span className="dor-arch-body">
            <h3>{item.name}</h3>

            <span className="dor-arch-cta">
              Explore <span>↗</span>
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}

export default function Collections() {
  const [womenCollections, setWomenCollections] = useState([]);
  const [menCollections, setMenCollections] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchCollections = async () => {
      try {
        setLoading(true);
        setError("");

        const womenQuery = query(
          collection(db, "womenCategories"),
          orderBy("order", "asc")
        );

        const menQuery = query(
          collection(db, "menCategories"),
          orderBy("order", "asc")
        );

        const [womenSnap, menSnap] = await Promise.all([
          getDocs(womenQuery),
          getDocs(menQuery),
        ]);

        const womenData = womenSnap.docs.map((document) => ({
          id: document.id,
          ...document.data(),
        }));

        const menData = menSnap.docs.map((document) => ({
          id: document.id,
          ...document.data(),
        }));

        if (isMounted) {
          setWomenCollections(womenData);
          setMenCollections(menData);
        }
      } catch (err) {
        console.error("Collections loading error:", err);

        if (isMounted) {
          setError("Unable to load collections. Please try again.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchCollections();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section
      className="dor-collections dor-section"
      id="collections"
    >
      {/* ERROR MESSAGE */}
      {error && (
        <div className="dor-collection-error">
          {error}
        </div>
      )}

      {/* WOMEN COLLECTION */}
      <div className="dor-collection-group">
        <div className="dor-section-heading dor-collection-heading">
          <div>
            <span className="dor-kicker">
              <Brand /> — WOMEN'S COLLECTION
            </span>

            <h2>
              Her style.
              <br />
              <em>Her special moment.</em>
            </h2>
          </div>

          <p>
            From beautiful bridal lehengas to elegant gowns,
            discover the perfect outfit for every celebration.
            Explore the women's collection at <Brand />.
          </p>
        </div>

        <CollectionCards
          items={womenCollections}
          gender="women"
          loading={loading}
        />
      </div>

      {/* MEN COLLECTION */}
      <div className="dor-collection-group dor-men-group">
        <div className="dor-section-heading dor-collection-heading">
          <div>
            <span className="dor-kicker">
              <Brand /> — MEN'S COLLECTION
            </span>

            <h2>
              His look.
              <br />
              <em>His statement.</em>
            </h2>
          </div>

          <p>
            Make every occasion memorable with our curated
            men's collection, featuring royal sherwanis,
            elegant blazers, Jodhpuri outfits and classic suits.
          </p>
        </div>

        <CollectionCards
          items={menCollections}
          gender="men"
          loading={loading}
        />
      </div>

      {/* COLLECTION FOOTNOTE */}
      <div className="dor-collection-footnote">
        <span>✦</span>

        <p>
          <strong>
            <Brand /> — Dress On Rent
          </strong>{" "}
          makes occasion dressing more accessible. Visit our Pune
          or Nagpur store to explore and try your favourite looks.
        </p>

        <a
          href={whatsappLink(
            "Hi DOR — Dress On Rent! Please share store details and available collections."
          )}
          target="_blank"
          rel="noreferrer"
        >
          Find a store <span>↗</span>
        </a>
      </div>
    </section>
  );
}
