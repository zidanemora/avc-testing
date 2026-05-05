const links = {
  Produit: ["Fonctionnalités", "Tarifs", "Changelog", "Roadmap"],
  Ressources: ["Documentation", "Tutoriels", "Blog", "Statut"],
  Entreprise: ["À propos", "Carrières", "Presse", "Contact"],
  Légal: ["Confidentialité", "CGU", "Cookies"],
};

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3 8l3 3 7-7"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="text-base font-bold text-violet-900 tracking-tight">
                Flowo
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
              La gestion de projet pensée pour les équipes africaines et mondiales. Simple, rapide, efficace.
            </p>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <p className="text-xs font-semibold text-violet-900 uppercase tracking-widest mb-4">
                {category}
              </p>
              <ul className="flex flex-col gap-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-xs text-slate-400 hover:text-violet-600 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Flowo, Inc. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            {/* Twitter / X */}
            <a href="#" className="text-slate-400 hover:text-violet-600 transition-colors">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M12.6 2h2.3L9.9 7.3 15.7 14h-4.3l-3.5-4.5L4.1 14H1.8l5.4-5.6L1.3 2h4.4l3.1 4.1L12.6 2zm-.8 10.8h1.3L4.3 3.3H2.9l8.9 9.5z"
                  fill="currentColor"
                />
              </svg>
            </a>
            {/* LinkedIn */}
            <a href="#" className="text-slate-400 hover:text-violet-600 transition-colors">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M13.3 1H2.7C1.8 1 1 1.8 1 2.7v10.6c0 .9.8 1.7 1.7 1.7h10.6c.9 0 1.7-.8 1.7-1.7V2.7c0-.9-.8-1.7-1.7-1.7zM5.3 12.7H3.3V6.3h2v6.4zM4.3 5.4c-.6 0-1.1-.5-1.1-1.1s.5-1.1 1.1-1.1 1.1.5 1.1 1.1-.5 1.1-1.1 1.1zm8.4 7.3h-2V9.3c0-.7-.6-1.3-1.3-1.3s-1.3.6-1.3 1.3v3.4h-2V6.3h2v.9c.4-.6 1.1-1 1.9-1 1.5 0 2.7 1.2 2.7 2.7v4.8z"
                  fill="currentColor"
                />
              </svg>
            </a>
            {/* GitHub */}
            <a href="#" className="text-slate-400 hover:text-violet-600 transition-colors">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 1C4.1 1 1 4.1 1 8c0 3.1 2 5.7 4.8 6.6.4.1.5-.2.5-.4v-1.3c-2 .4-2.4-.5-2.6-1-.1-.2-.4-.8-.7-1-.2-.1-.5-.4 0-.4.5 0 .8.5.9.7.5.9 1.4.6 1.7.5.1-.4.3-.6.5-.8-1.6-.2-3.3-.8-3.3-3.6 0-.8.3-1.4.7-1.9-.1-.2-.3-.9 0-1.8 0 0 .6-.2 2 .7.6-.2 1.2-.3 1.8-.3.6 0 1.2.1 1.8.3 1.4-.9 2-.7 2-.7.3.9.1 1.6 0 1.8.4.5.7 1.1.7 1.9 0 2.8-1.7 3.4-3.3 3.6.3.2.5.7.5 1.4v2c0 .2.1.5.5.4C13 13.7 15 11.1 15 8c0-3.9-3.1-7-7-7z"
                  fill="currentColor"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
