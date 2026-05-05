"use client";

import { useState } from "react";

const links = ["Fonctionnalités", "Comment ça marche", "Témoignages", "Tarifs"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-violet-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8l3 3 7-7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="text-lg font-bold text-violet-900 tracking-tight">Flowo</span>
        </div>

        {/* Nav links — desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l}
              href="#"
              className="text-sm text-slate-500 hover:text-violet-700 transition-colors"
            >
              {l}
            </a>
          ))}
        </nav>

        {/* CTA — desktop */}
        <div className="hidden md:flex items-center gap-3">
          <a href="#" className="text-sm text-slate-500 hover:text-violet-700 transition-colors">
            Connexion
          </a>
          <a
            href="#"
            className="text-sm font-medium bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Commencer gratuitement
          </a>
        </div>

        {/* Burger — mobile */}
        <button
          className="md:hidden text-slate-500 hover:text-violet-700"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            {open ? (
              <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-violet-100 px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a key={l} href="#" className="text-sm text-slate-600 hover:text-violet-700">
              {l}
            </a>
          ))}
          <a
            href="#"
            className="text-sm font-medium bg-violet-600 text-white px-4 py-2 rounded-lg text-center"
          >
            Commencer gratuitement
          </a>
        </div>
      )}
    </header>
  );
}
