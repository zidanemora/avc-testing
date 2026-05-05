export default function CTA() {
  return (
    <section className="py-24 bg-[#f8f7ff]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-violet-600 rounded-3xl px-8 py-16 md:py-20 flex flex-col items-center text-center relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-violet-500 opacity-30" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-violet-700 opacity-20" />

          <span className="relative text-xs font-semibold text-violet-200 uppercase tracking-widest mb-4">
            Commencez aujourd&apos;hui
          </span>
          <h2 className="relative text-4xl md:text-5xl font-bold text-white max-w-2xl leading-tight mb-6">
            Votre équipe mérite un meilleur outil
          </h2>
          <p className="relative text-violet-200 max-w-md mb-10 leading-relaxed">
            14 jours d&apos;essai gratuit, sans carte bancaire. Annulez à tout
            moment. Pas de surprise.
          </p>

          <div className="relative flex flex-col sm:flex-row items-center gap-3">
            <a
              href="#"
              className="w-full sm:w-auto bg-white hover:bg-violet-50 text-violet-700 font-semibold px-8 py-3 rounded-xl transition-colors text-sm"
            >
              Créer mon compte gratuit
            </a>
            <a
              href="#"
              className="w-full sm:w-auto border border-violet-400 hover:border-white text-white font-medium px-8 py-3 rounded-xl transition-colors text-sm"
            >
              Voir les tarifs
            </a>
          </div>

          {/* Trust note */}
          <p className="relative mt-8 text-xs text-violet-300 flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                d="M6 1l1.2 2.5L10 4.1 8 6l.5 2.8L6 7.5 3.5 8.8 4 6 2 4.1l2.8-.6L6 1z"
                fill="currentColor"
              />
            </svg>
            Aucune carte bancaire requise · Annulation en un clic
          </p>
        </div>
      </div>
    </section>
  );
}
