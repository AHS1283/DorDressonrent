import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const AdminPanel = lazy(() => import('./admin/AdminPanel'));

// /admin  ya  /lehenga-on-rent-pune/admin  dono par dashboard khulega
const path = window.location.pathname.toLowerCase().replace(/\/+$/, '');
const isAdmin = path === '/admin' || path.endsWith('/admin');

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {isAdmin ? (
      <Suspense fallback={<p style={{ padding: 24 }}>Loading dashboard...</p>}>
        <AdminPanel />
      </Suspense>
    ) : (
      <App />
    )}
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();