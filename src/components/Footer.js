import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div>© {new Date().getFullYear()} — Maram Dkhil — </div>
      <div className="small">
        Contact: <a href="mailto:maram.dkhil@isgb.ucar.tn">maram.dkhil@isgb.ucar.tn</a>
      </div>
    </footer>
  );
}

