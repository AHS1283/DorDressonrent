// ------------------------------
// src/pages/BlogDetails.js  (+ SEO)
// ------------------------------

import React, { useEffect, useMemo, useState } from "react";

import { useParams, Link } from "react-router-dom";

import {
  collection,
  getDocs,
  limit,
  query,
  where,
} from "firebase/firestore";

import DOMPurify from "dompurify";

import { db } from "../firebaseConfig";
import Header from "../components/Header";
import EarnWithUsModal from "../components/EarnWithUsModal";
import Seo, { SITE_URL, SITE_NAME, breadcrumbLd } from "../components/Seo";

import "./blog.css";

// Images inside the article body: lazy-load + async decode (set once, at module level)
DOMPurify.addHook("afterSanitizeAttributes", (node) => {
  if (node.tagName === "IMG") {
    node.setAttribute("loading", "lazy");
    node.setAttribute("decoding", "async");
  }
});

const toISO = (ts) => {
  try {
    return ts?.toDate ? ts.toDate().toISOString() : undefined;
  } catch (e) {
    return undefined;
  }
};

export function BlogDetails() {

  const { slug } = useParams();

  const [post, setPost] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  const [showEarnModal, setShowEarnModal] = useState(false);

  const theme = "light";

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // FETCH ARTICLE

  useEffect(() => {

    const fetchPost = async () => {

      try {

        setLoading(true);

        setError("");

        const q = query(
          collection(db, "blogs"),
          where("slug", "==", slug),
          where("status", "==", "published"),
          limit(1)
        );

        const snap = await getDocs(q);

        if (snap.empty) {

          setError("Post not found.");

          setPost(null);

        } else {

          setPost({
            id: snap.docs[0].id,
            ...snap.docs[0].data(),
          });

        }

      } catch (e) {

        console.error(e);

        setError("Couldn't load this article.");

      } finally {

        setLoading(false);

      }

    };

    fetchPost();

  }, [slug]);

  // SAFE VALUES

  const safeContent = post?.content || "";

  // READING TIME

  const readingTime = useMemo(() => {

    const words = safeContent
      .replace(/<[^>]+>/g, "")
      .trim()
      .split(/\s+/).length;

    return `${Math.max(1, Math.ceil(words / 200))} min read`;

  }, [safeContent]);

  // SANITIZED CONTENT

  const cleanHTML = useMemo(() => {

    return DOMPurify.sanitize(safeContent);

  }, [safeContent]);

  // SEO VALUES

  const articlePath = `/blog/${post?.slug || slug}`;

  // Always the clean public URL (no query string, hash or preview domain)
  const canonical = `${SITE_URL}${articlePath}`;

  const publishedISO = toISO(post?.createdAt);

  const modifiedISO = toISO(post?.updatedAt) || publishedISO;

  const publishDate =
    post?.createdAt?.toDate?.().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }) || "";

  const metaTitle =
    post?.metaTitle || `${post?.title || "Blog"} — DOR Blog`;

  const metaDesc =
    post?.metaDescription ||
    post?.excerpt ||
    "Read outfit tips, rental guides and more on DOR Blog.";

  const tags = Array.isArray(post?.tags) ? post.tags : [];

  // JSON LD
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post?.title || "",
      description: metaDesc,
      url: canonical,
      mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
      image: post?.coverImage ? [post.coverImage] : undefined,
      datePublished: publishedISO,
      dateModified: modifiedISO,
      keywords: tags.length ? tags.join(", ") : undefined,
      inLanguage: "en-IN",
      author: {
        "@type": "Person",
        name: post?.author || "DOR",
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.png`,
        },
      },
    },
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post?.title || "Article", path: articlePath },
    ]),
  ];

  // LOADING

  if (loading) {

    return (
      <section className="blox-pad">
        <div className="blox-shell">

          <div className="blox-articleLoading" aria-busy="true">
            Loading article...
          </div>

        </div>
      </section>
    );

  }

  // ERROR / NOT FOUND — keep these out of Google (soft-404 protection)

  if (error) {

    return (
      <section className="blox-pad">

        <Seo
          title="Article not found — DOR Blog"
          description="This article is not available."
          noindex
        />

        <div className="blox-shell">

          <div className="blox-errorCard" role="alert">

            <h1>Oops</h1>

            <p>{error}</p>

            <Link to="/blog" className="blox-btn">
              Back to Blog
            </Link>

          </div>

        </div>
      </section>
    );

  }

  if (!post) return null;

  return (

    <div className="home-page blox-pad light-theme">

      <Seo
        title={metaTitle}
        description={metaDesc}
        keywords={tags.length ? tags.join(", ") : undefined}
        canonical={canonical}
        image={post.coverImage}
        type="article"
        jsonLd={jsonLd}
      >
        {publishedISO && <meta property="article:published_time" content={publishedISO} />}
        {modifiedISO && <meta property="article:modified_time" content={modifiedISO} />}
        {post.author && <meta property="article:author" content={post.author} />}
        {tags.map((t) => (
          <meta key={t} property="article:tag" content={t} />
        ))}
      </Seo>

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

      {/* HERO */}

      {post.coverImage && (

        <div className="blox-articleHero">

          <img
            className="blox-heroImg"
            src={post.coverImage}
            alt={post.coverAlt || post.title}
            loading="eager"
            decoding="async"
            fetchpriority="high"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                "https://placehold.co/1600x900/F3EFEA/111?text=DOR+Blog";
            }}
          />

          <div className="blox-heroOverlay" />

        </div>

      )}

      <main className="blox-shell">

        <article>

          {/* HEADER */}

          <header className="blox-articleHead">

            {/* Breadcrumb (matches the BreadcrumbList schema) */}
            <nav aria-label="Breadcrumb" style={{ fontSize: "0.85rem", marginBottom: "0.75rem" }}>
              <Link to="/">Home</Link>
              {" / "}
              <Link to="/blog">Blog</Link>
              {" / "}
              <span aria-current="page">{post.title}</span>
            </nav>

            <div className="blox-articleMeta">

              <span>{readingTime}</span>

              {publishDate && (
                <>
                  <span>•</span>

                  <time dateTime={publishedISO}>{publishDate}</time>
                </>
              )}

            </div>

            <h1 className="blox-title">
              {post.title}
            </h1>

            {post.excerpt && (

              <p className="blox-articleExcerpt">
                {post.excerpt}
              </p>

            )}

            {/* AUTHOR */}

            <div className="blox-authorRow">

              <div className="blox-authorAvatar" aria-hidden="true">

                {(post.author || "D").charAt(0).toUpperCase()}

              </div>

              <div>

                <p className="blox-authorName">
                  {post.author || "DOR"}
                </p>

                <p className="blox-authorRole">
                  Fashion Editorial
                </p>

              </div>

            </div>

            {/* TAGS */}

            {tags.length > 0 && (

              <div className="blox-tags">

                {tags.map((t) => (

                  <span key={t} className="blox-chip">
                    #{t}
                  </span>

                ))}

              </div>

            )}

          </header>

          {/* CONTENT */}

          <div className="blox-article">

            <div
              className="blox-articleContent"
              dangerouslySetInnerHTML={{
                __html: cleanHTML,
              }}
            />

          </div>

        </article>

      </main>

    </div>

  );

}