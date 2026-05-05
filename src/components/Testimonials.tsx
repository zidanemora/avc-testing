const testimonials = [
  {
    name: "Awa Diallo",
    role: "CTO · Dakar Digital",
    avatar: "AD",
    color: "bg-pink-100 text-pink-600",
    quote:
      "Depuis qu'on utilise Flowo, nos sprints sont beaucoup plus prévisibles. On a réduit nos retards de livraison de 40% en deux mois.",
  },
  {
    name: "Kofi Mensah",
    role: "Lead Dev · Accra Labs",
    avatar: "KM",
    color: "bg-violet-100 text-violet-600",
    quote:
      "L'interface est vraiment épurée. Mon équipe a adopté l'outil sans aucune formation — c'est rare pour un outil de gestion de projet.",
  },
  {
    name: "Marianne Traoré",
    role: "PM · Abidjan Ventures",
    avatar: "MT",
    color: "bg-amber-100 text-amber-600",
    quote:
      "Les intégrations GitHub et Slack nous font gagner un temps fou. Plus besoin de copier-coller entre dix outils différents.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-24" id="temoignages">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-violet-600 uppercase tracking-widest">
            Témoignages
          </span>
          <h2 className="mt-3 text-4xl font-bold text-violet-950">
            Ce qu&apos;en disent les équipes
          </h2>
          <p className="mt-4 text-slate-500 max-w-lg mx-auto">
            Des équipes de toute l&apos;Afrique et au-delà nous font confiance
            pour gérer leurs projets.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="p-6 rounded-2xl border border-slate-100 bg-slate-50/50 flex flex-col gap-4"
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="#7c3aed"
                  >
                    <path d="M7 1l1.8 3.6L13 5.3l-3 2.9.7 4.1L7 10.3l-3.7 1.9.7-4.1L1 5.3l4.2-.7L7 1z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm text-slate-600 leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${t.color}`}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-xs font-semibold text-violet-900">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
