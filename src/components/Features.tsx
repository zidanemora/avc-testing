const features = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="2" y="2" width="8" height="8" rx="2" fill="#7c3aed" />
        <rect x="12" y="2" width="8" height="8" rx="2" fill="#ddd6fe" />
        <rect x="2" y="12" width="8" height="8" rx="2" fill="#ddd6fe" />
        <rect x="12" y="12" width="8" height="8" rx="2" fill="#7c3aed" />
      </svg>
    ),
    title: "Tableaux Kanban",
    description:
      "Visualisez l'avancement de chaque tâche en un coup d'œil. Glissez, déposez, organisez — aussi simple que ça.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="9" stroke="#7c3aed" strokeWidth="1.8" />
        <path d="M11 6v5l3 3" stroke="#7c3aed" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    title: "Délais intelligents",
    description:
      "Flowo détecte les blocages et vous alerte avant que les retards n'impactent vos livraisons.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="7" cy="11" r="3" fill="#ddd6fe" />
        <circle cx="15" cy="11" r="3" fill="#7c3aed" />
        <circle cx="11" cy="6" r="3" fill="#a78bfa" />
      </svg>
    ),
    title: "Collaboration en temps réel",
    description:
      "Commentez, mentionnez, assignez. Toute l'équipe est synchronisée instantanément, partout dans le monde.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M4 17l4-4 3 3 7-9" stroke="#7c3aed" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Rapports & Analytics",
    description:
      "Mesurez la vélocité de votre équipe, identifiez les goulots d'étranglement et prenez des décisions basées sur la data.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="3" y="5" width="16" height="13" rx="2" stroke="#7c3aed" strokeWidth="1.8" />
        <path d="M7 5V3M15 5V3M3 9h16" stroke="#7c3aed" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    title: "Planification de sprints",
    description:
      "Organisez vos cycles de développement avec un calendrier intégré. Backlog, sprints actifs, livrables — tout au même endroit.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 3C6.58 3 3 6.58 3 11s3.58 8 8 8 8-3.58 8-8" stroke="#ddd6fe" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M15 3l4 4-4 4" stroke="#7c3aed" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Intégrations tierces",
    description:
      "Connectez Slack, GitHub, Notion, Figma et +40 outils. Flowo s'intègre dans votre flux de travail existant.",
  },
];

export default function Features() {
  return (
    <section className="bg-white py-24" id="fonctionnalites">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-violet-600 uppercase tracking-widest">
            Fonctionnalités
          </span>
          <h2 className="mt-3 text-4xl font-bold text-violet-950">
            Tout ce dont votre équipe a besoin
          </h2>
          <p className="mt-4 text-slate-500 max-w-lg mx-auto">
            Des outils puissants pensés pour être simples. Pas de courbe
            d&apos;apprentissage, juste de la productivité.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="p-6 rounded-2xl border border-slate-100 hover:border-violet-200 hover:shadow-sm transition-all bg-slate-50/50"
            >
              <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center mb-4">
                {f.icon}
              </div>
              <h3 className="text-sm font-semibold text-violet-900 mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
