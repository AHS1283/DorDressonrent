// ------------------------------
// src/pages/BlogsPage.js
// PREMIUM MAGAZINE VERSION + SEO
// ------------------------------

import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import {
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
  where,
} from "firebase/firestore";

import { db } from "../firebaseConfig";

import Header from "../components/Header";
import EarnWithUsModal from "../components/EarnWithUsModal";
import Seo, { SITE_URL, SITE_NAME, breadcrumbLd } from "../components/Seo";

import "./blog.css";

const BLOG_DESCRIPTION =
  "Read outfit tips, wedding style guides, lehenga & sherwani care, rental pricing and DOR Dress On Rent updates from Pune, Nagpur and Mumbai.";

const toISO = (ts) => {
  try {
    return ts?.toDate ? ts.toDate().toISOString() : undefined;
  } catch (e) {
    return undefined;
  }
};

export default function BlogsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  const [lastDoc, setLastDoc] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  const [showEarnModal, setShowEarnModal] = useState(false);

  const theme = "light";

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const q = (searchParams.get("q") || "").trim();

  const tag = (searchParams.get("tag") || "").trim();

  const isFiltered = Boolean(q || tag);

  const pageTitle = useMemo(() => {
    const base = "DOR Blog — Style stories & rental wisdom";

    if (q) return `${base} · Search: ${q}`;

    if (tag) return `${base} · #${tag}`;

    return base;
  }, [q, tag]);

  const pageDescription = q
    ? `Search results for “${q}” on the DOR Dress On Rent blog.`
    : tag
    ? `Articles tagged #${tag} on the DOR Dress On Rent blog.`
    : BLOG_DESCRIPTION;

  // FETCH POSTS
  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);

      setError("");

      try {
        const preload = query(
          collection(db, "blogs"),
          where("status", "==", "published"),
          orderBy("createdAt", "desc"),
          limit(50)
        );

        const baseQuery = query(
          collection(db, "blogs"),
          where("status", "==", "published"),
          orderBy("createdAt", "desc"),
          limit(10)
        );

        const snap = await getDocs(q || tag ? preload : baseQuery);

        let rows = snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));

        // SEARCH
        if (q) {
          const needle = q.toLowerCase();

          rows = rows.filter(
            (p) =>
              (p.title || "").toLowerCase().includes(needle) ||
              (p.excerpt || "").toLowerCase().includes(needle) ||
              (p.content || "").toLowerCase().includes(needle)
          );
        }

        // TAG
        if (tag) {
          rows = rows.filter(
            (p) =>
              Array.isArray(p.tags) &&
              p.tags.map((t) => t.toLowerCase()).includes(tag.toLowerCase())
          );
        }

        setPosts(rows);

        setLastDoc(snap.docs[snap.docs.length - 1] || null);

        setHasMore(snap.docs.length === 10 && !q && !tag);
      } catch (e) {
        console.error(e);

        setError("Couldn't load blog posts. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [q, tag]);

  // LOAD MORE
  const loadMore = async () => {
    if (!lastDoc) return;

    try {
      const nextQ = query(
        collection(db, "blogs"),
        where("status", "==", "published"),
        orderBy("createdAt", "desc"),
        startAfter(lastDoc),
        limit(10)
      );

      const snap = await getDocs(nextQ);

      setPosts((prev) => [
        ...prev,
        ...snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        })),
      ]);

      setLastDoc(snap.docs[snap.docs.length - 1] || null);

      setHasMore(snap.docs.length === 10);
    } catch (e) {
      console.error(e);
    }
  };

  // FEATURED POST
  const featuredPost = posts[0];

  const gridPosts = posts.slice(1);

  // READING TIME
  const getReadingTime = (content = "") => {
    const words = content.replace(/<[^>]+>/g, "").split(" ").length;

    return `${Math.max(1, Math.ceil(words / 200))} min read`;
  };

  // STRUCTURED DATA (only on the main, unfiltered listing)
  const jsonLd = useMemo(() => {
    const list = [
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
      ]),
    ];

    if (!isFiltered && posts.length > 0) {
      list.push({
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "DOR Blog",
        url: `${SITE_URL}/blog`,
        description: BLOG_DESCRIPTION,
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
        },
        blogPost: posts.slice(0, 10).map((p) => ({
          "@type": "BlogPosting",
          headline: p.title,
          url: `${SITE_URL}/blog/${p.slug || p.id}`,
          image: p.coverImage || undefined,
          datePublished: toISO(p.createdAt),
        })),
      });
    }

    return list;
  }, [posts, isFiltered]);

  return (
    <section className="home-page blox-pad light-theme">
      {/* Search / tag result pages are noindex, canonical always points to /blog */}
      <Seo
        title={pageTitle}
        description={pageDescription}
        keywords="DOR blog, dress on rent blog, wedding outfit tips, lehenga rental guide, sherwani rental, fashion rental tips, bridal outfit ideas, Pune, Nagpur"
        path="/blog"
        noindex={isFiltered}
        jsonLd={jsonLd}
      />

      <EarnWithUsModal
        showEarnModal={showEarnModal}
        setShowEarnModal={setShowEarnModal}
        theme={theme}
      />

      <Header
        scrolled={scrolled}
        isMobileMenuOpen={isMobileMenuOpen}
        toggleMobileMenu={toggleMobileMenu}
        setShowEarnModal={setShowEarnModal}
      />

      <main className="blox-shell">

        {/* HERO */}

        <header className="blox-hero">
          <div className="blox-heroCard">

            <div className="blox-heroTop">

              <div>
                <h1 className="blox-title">
                  DOR Blog: Style Guides &amp; Outfit Rental Tips
                </h1>

                <p className="blox-heroSub">
                  Luxury fashion stories, styling wisdom,
                  wedding guides & rental inspiration.
                </p>
              </div>

              <form
                className="blox-search"
                role="search"
                aria-label="Search blog articles"
                onSubmit={(e) => {
                  e.preventDefault();

                  const input = new FormData(e.currentTarget).get("q");

                  const next = {};

                  if (input) next.q = input;

                  if (tag) next.tag = tag;

                  setSearchParams(next);
                }}
              >
                <input
                  name="q"
                  type="search"
                  defaultValue={q}
                  placeholder="Search articles..."
                  aria-label="Search articles"
                  className="blox-input"
                />

                <button type="submit" className="blox-btn">
                  Search
                </button>
              </form>
            </div>
          </div>
        </header>

        {/* FEATURED */}

        {!loading && featuredPost && (
          <Link
            to={`/blog/${featuredPost.slug || featuredPost.id}`}
            className="blox-featured"
          >
            <div className="blox-featuredImageWrap">

              <img
                src={featuredPost.coverImage || "/placeholder.jpg"}
                alt={featuredPost.coverAlt || featuredPost.title}
                className="blox-featuredImage"
                loading="eager"
                decoding="async"
                fetchpriority="high"
              />

              <div className="blox-featuredOverlay" />

            </div>

            <div className="blox-featuredContent">

              <div className="blox-featuredMeta">
                {getReadingTime(featuredPost.content)}
              </div>

              <h2 className="blox-featuredTitle">
                {featuredPost.title}
              </h2>

              <p className="blox-featuredExcerpt">
                {featuredPost.excerpt}
              </p>

              <span className="blox-featuredCTA">
                Read Article →
              </span>
            </div>
          </Link>
        )}

        {/* LOADING */}

        {loading && (
          <ul className="blox-grid" aria-busy="true">
            {Array.from({ length: 6 }).map((_, i) => (
              <li key={i} className="blox-skel">
                <div className="blox-skelImg" />
                <div className="blox-skelLine blox-w70" />
                <div className="blox-skelLine blox-w40" />
              </li>
            ))}
          </ul>
        )}

        {/* ERROR */}

        {error && (
          <p className="blox-text" role="alert" style={{ color: "#ef4444" }}>
            {error}
          </p>
        )}

        {/* GRID */}

        {!loading && (
          <>
            <ul className="blox-grid">
              {gridPosts.map((p) => (
                <li key={p.id} className="blox-card">

                  <Link
                    to={`/blog/${p.slug || p.id}`}
                    className="blox-cardLink"
                  >
                    <div className="blox-cardImageWrap">

                      <img
                        className="blox-cardImg"
                        src={p.coverImage || "/placeholder.jpg"}
                        alt={p.coverAlt || p.title}
                        loading="lazy"
                        decoding="async"
                      />

                    </div>

                    <div className="blox-cardBody">

                      <div className="blox-cardMeta">
                        {getReadingTime(p.content)}
                      </div>

                      <h3 className="blox-cardTitle">
                        {p.title}
                      </h3>

                      <p className="blox-cardSub">
                        {p.excerpt || "Read article"}
                      </p>

                      {Array.isArray(p.tags) && p.tags.length > 0 && (
                        <div className="blox-tags">
                          {p.tags.slice(0, 3).map((t) => (
                            <button
                              type="button"
                              key={t}
                              className="blox-chip"
                              onClick={(e) => {
                                e.preventDefault();

                                setSearchParams({ tag: t });
                              }}
                            >
                              #{t}
                            </button>
                          ))}
                        </div>
                      )}

                      <div className="blox-cardFooter">

                        <span className="blox-readMore">
                          Read Article →
                        </span>

                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>

            {/* EMPTY */}

            {posts.length === 0 && (
              <div className="blox-empty">
                <p>
                  No posts found. Try another search.
                </p>
              </div>
            )}

            {/* LOAD MORE */}

            {hasMore && (
              <div className="blox-loadWrap">
                <button type="button" className="blox-btn" onClick={loadMore}>
                  Load More Articles
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </section>
  );
}