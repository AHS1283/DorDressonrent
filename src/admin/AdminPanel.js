import React, { useEffect, useMemo, useState, useCallback } from "react";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  doc,
  updateDoc,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebaseConfig";

import Header from "../landing/Header";
import Footer from "../components/Footer";
import "../landing/dor-theme.css";
import "./AdminPanel.css";

const STATUSES = ["New", "Contacted", "Converted", "Closed"];
const CITIES = ["Pune", "Nagpur", "Other"];
const OUTFITS = [
  "Lehenga",
  "Tail Gown",
  "Maternity Gown",
  "Designer Gown",
  "Sherwani",
  "Blazer",
  "Jodhpuri",
  "Suit",
  "Other",
];

const EMPTY_FORM = {
  name: "",
  phone: "",
  city: "Pune",
  lookingFor: "Lehenga",
  status: "New",
};

/* ---------- icons ---------- */
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true">
    <path
      d="M7 3.5H5.5C4.4 3.5 3.5 4.4 3.5 5.5C3.5 13.8 10.2 20.5 18.5 20.5C19.6 20.5 20.5 19.6 20.5 18.5V17C20.5 16.4 20.1 15.9 19.5 15.7L15.9 14.5C15.3 14.3 14.7 14.5 14.3 15L13.1 16.5C10.7 15.4 8.6 13.3 7.5 10.9L9 9.7C9.5 9.3 9.7 8.7 9.5 8.1L8.3 4.5C8.1 3.9 7.6 3.5 7 3.5Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
    <path
      d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PlusIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true">
    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
    <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/* ---------- helpers ---------- */
const fmtDate = (ts) =>
  ts?.toDate
    ? ts.toDate().toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

const waNumber = (phone) => {
  const d = String(phone || "").replace(/\D/g, "");
  return d.length === 10 ? "91" + d : d;
};

const initials = (name) =>
  String(name || "?")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

/* ---------- add lead modal ---------- */
function AddLeadModal({ onClose, onSaved }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && !saving && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose, saving]);

  const set = (key) => (e) => {
    setForm((p) => ({ ...p, [key]: e.target.value }));
    setError("");
  };

  const submit = async (e) => {
    e.preventDefault();
    if (saving) return;

    const name = form.name.trim();
    const phone = form.phone.trim();
    const digits = phone.replace(/\D/g, "");

    if (!name) return setError("Please enter the customer's name.");
    if (digits.length < 10 || digits.length > 15)
      return setError("Please enter a valid mobile number.");

    setSaving(true);
    try {
      await addDoc(collection(db, "enquiries"), {
        name,
        phone,
        city: form.city,
        lookingFor: form.lookingFor,
        source: "Admin (Manual)",
        status: form.status,
        createdAt: serverTimestamp(),
      });
      onSaved();
    } catch (err) {
      console.error(err);
      setError("Could not save the lead. Check Firestore rules and try again.");
      setSaving(false);
    }
  };

  return (
    <div
      className="adm-modal-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !saving) onClose();
      }}
    >
      <form
        className="adm-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="adm-modal-title"
        onSubmit={submit}
      >
        <button
          type="button"
          className="adm-modal-close"
          aria-label="Close"
          onClick={onClose}
          disabled={saving}
        >
          ×
        </button>

        <h2 id="adm-modal-title">Add new lead</h2>
        <p className="adm-modal-sub">
          Enter the customer's details. The lead will appear in the table straight away.
        </p>

        <label>
          Customer name
          <input
            type="text"
            value={form.name}
            onChange={set("name")}
            placeholder="Enter full name"
            maxLength={80}
            autoFocus
            required
          />
        </label>

        <label>
          WhatsApp / phone number
          <input
            type="tel"
            inputMode="tel"
            value={form.phone}
            onChange={set("phone")}
            placeholder="10-digit mobile number"
            maxLength={15}
            required
          />
        </label>

        <div className="adm-modal-row">
          <label>
            City
            <select value={form.city} onChange={set("city")}>
              {CITIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>

          <label>
            Looking for
            <select value={form.lookingFor} onChange={set("lookingFor")}>
              {OUTFITS.map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
        </div>

        <label>
          Status
          <select value={form.status} onChange={set("status")}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>

        {error && <p className="adm-modal-error" role="alert">{error}</p>}

        <div className="adm-modal-actions">
          <button type="button" className="adm-btn-ghost" onClick={onClose} disabled={saving}>
            Cancel
          </button>
          <button type="submit" className="adm-btn-gold" disabled={saving}>
            {saving ? "Saving..." : "Save lead"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function AdminPanel() {
  const [rows, setRows] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [fSource, setFSource] = useState("");
  const [fCity, setFCity] = useState("");
  const [fItem, setFItem] = useState("");
  const [toast, setToast] = useState("");
  const [showAdd, setShowAdd] = useState(false);

  const notify = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  }, []);

  useEffect(() => {
    const q = query(collection(db, "enquiries"), orderBy("createdAt", "desc"));
    return onSnapshot(
      q,
      (snap) => setRows(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
      (err) => {
        console.error(err);
        notify("Could not load enquiries. Check Firestore rules.");
      }
    );
  }, [notify]);

  const options = (key) =>
    [...new Set(rows.map((r) => r[key]).filter(Boolean))].sort();

  const list = useMemo(() => {
    const s = search.trim().toLowerCase();
    return rows.filter(
      (r) =>
        (!statusFilter || (r.status || "New") === statusFilter) &&
        (!fSource || r.source === fSource) &&
        (!fCity || r.city === fCity) &&
        (!fItem || r.lookingFor === fItem) &&
        (!s ||
          (r.name || "").toLowerCase().includes(s) ||
          (r.phone || "").includes(s))
    );
  }, [rows, statusFilter, search, fSource, fCity, fItem]);

  const count = (st) => rows.filter((r) => (r.status || "New") === st).length;
  const convRate = rows.length
    ? Math.round((count("Converted") / rows.length) * 100)
    : 0;

  const changeStatus = async (id, status) => {
    try {
      await updateDoc(doc(db, "enquiries", id), { status });
      notify("Status updated");
    } catch (e) {
      console.error(e);
      notify("Could not update status");
    }
  };

  const exportCsv = () => {
    if (!list.length) return notify("Nothing to export");
    const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const head = ["Received", "Name", "Phone", "City", "Looking for", "Source", "Status"];
    const lines = list.map((r) =>
      [fmtDate(r.createdAt), r.name, r.phone, r.city, r.lookingFor, r.source, r.status || "New"]
        .map(q)
        .join(",")
    );
    const blob = new Blob([[head.map(q).join(","), ...lines].join("\n")], {
      type: "text/csv",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `dor-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <>
      <div className="dor-page">
        <Header />
      </div>

      <div className="adm">
        <main className="adm-main">
          {/* ---------- hero ---------- */}
          <section className="adm-hero">
            <div className="adm-hero-text">
              <h1>Enquiry dashboard</h1>
              <p>
                Every request from your popup and lead form, together in one
                place, ready for a quick follow-up.
              </p>
              <div className="adm-hero-btns">
                <button
                  type="button"
                  className="adm-btn-gold"
                  onClick={() => setShowAdd(true)}
                >
                  <PlusIcon /> Add new lead
                </button>
                <button type="button" className="adm-btn-ghost" onClick={exportCsv}>
                  <DownloadIcon /> Export CSV
                </button>
              </div>
            </div>

            <div className="adm-hero-figures">
              <div>
                <b>{rows.length}</b>
                <span>Total enquiries</span>
              </div>
              <div>
                <b>{count("New")}</b>
                <span>Waiting for a call</span>
              </div>
              <div>
                <b>{convRate}%</b>
                <span>Converted</span>
              </div>
            </div>
          </section>

          {/* ---------- status tabs ---------- */}
          <div className="adm-tabs" role="tablist" aria-label="Filter by status">
            <button
              type="button"
              role="tab"
              aria-selected={statusFilter === ""}
              className={`adm-tab ${statusFilter === "" ? "active" : ""}`}
              onClick={() => setStatusFilter("")}
            >
              All <em>{rows.length}</em>
            </button>
            {STATUSES.map((st) => (
              <button
                type="button"
                role="tab"
                aria-selected={statusFilter === st}
                key={st}
                className={`adm-tab ${statusFilter === st ? "active" : ""}`}
                onClick={() => setStatusFilter(st)}
              >
                <i className={`adm-dot adm-d-${st}`} /> {st} <em>{count(st)}</em>
              </button>
            ))}
          </div>

          {/* ---------- filters ---------- */}
          <div className="adm-tools">
            <label className="adm-search">
              <SearchIcon />
              <input
                type="search"
                placeholder="Search by name or phone"
                aria-label="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>
            <select value={fSource} onChange={(e) => setFSource(e.target.value)} aria-label="Filter by source">
              <option value="">All sources</option>
              {options("source").map((v) => <option key={v}>{v}</option>)}
            </select>
            <select value={fCity} onChange={(e) => setFCity(e.target.value)} aria-label="Filter by city">
              <option value="">All cities</option>
              {options("city").map((v) => <option key={v}>{v}</option>)}
            </select>
            <select value={fItem} onChange={(e) => setFItem(e.target.value)} aria-label="Filter by outfit">
              <option value="">All outfits</option>
              {options("lookingFor").map((v) => <option key={v}>{v}</option>)}
            </select>
          </div>

          {/* ---------- table ---------- */}
          <div className="adm-tablewrap">
            <table>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Looking for</th>
                  <th>City</th>
                  <th>Source</th>
                  <th>Received</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {list.map((r) => {
                  const st = r.status || "New";
                  return (
                    <tr key={r.id}>
                      <td data-label="Customer">
                        <div className="adm-person">
                          <span className="adm-avatar">{initials(r.name)}</span>
                          <div>
                            <strong>{r.name}</strong>
                            <div className="adm-sub">{r.phone}</div>
                          </div>
                        </div>
                      </td>
                      <td data-label="Looking for">
                        <span className="adm-chip">{r.lookingFor}</span>
                      </td>
                      <td data-label="City">{r.city}</td>
                      <td data-label="Source">
                        <span className="adm-sub adm-src">{r.source}</span>
                      </td>
                      <td data-label="Received">
                        <span className="adm-sub adm-when">{fmtDate(r.createdAt)}</span>
                      </td>
                      <td data-label="Status">
                        <span className={`adm-badge adm-s-${st}`}>
                          <i className={`adm-dot adm-d-${st}`} /> {st}
                        </span>
                      </td>
                      <td data-label="Actions">
                        <div className="adm-actions">
                          <select
                            value={st}
                            aria-label="Change status"
                            onChange={(e) => changeStatus(r.id, e.target.value)}
                          >
                            {STATUSES.map((s) => <option key={s}>{s}</option>)}
                          </select>

                          <a
                            className="adm-icon adm-icon-call"
                            href={`tel:${r.phone}`}
                            title="Call"
                            aria-label={`Call ${r.name}`}
                          >
                            <PhoneIcon />
                          </a>

                          <a
                            className="adm-icon adm-icon-wa"
                            href={`https://wa.me/${waNumber(r.phone)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="WhatsApp"
                            aria-label={`WhatsApp ${r.name}`}
                          >
                            <WhatsAppIcon />
                          </a>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {!list.length && (
              <div className="adm-empty">
                <strong>No enquiries here yet</strong>
                <span>Try a different filter, or add a new lead.</span>
              </div>
            )}
          </div>

          <p className="adm-count">
            Showing {list.length} of {rows.length} enquiries
          </p>
        </main>

        {showAdd && (
          <AddLeadModal
            onClose={() => setShowAdd(false)}
            onSaved={() => {
              setShowAdd(false);
              notify("Lead added");
            }}
          />
        )}
      </div>

      <div className="dor-page">
        <Footer />
      </div>

      {toast && <div className="adm-toast" role="status">{toast}</div>}
    </>
  );
}