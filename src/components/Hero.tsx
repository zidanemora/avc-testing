export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 pt-24 pb-20 flex flex-col items-center text-center">
      {/* Badge */}
      <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-8">
        <span className="w-1.5 h-1.5 rounded-full bg-violet-500 inline-block" />
        Nouveauté — Synchronisation en temps réel disponible
      </div>

      {/* Headline */}
      <h1 className="text-5xl md:text-6xl font-bold text-violet-950 leading-tight max-w-3xl mb-6">
        Organisez votre équipe,{" "}
        <span className="text-violet-600">sans friction</span>
      </h1>

      {/* Subtitle */}
      <p className="text-lg text-slate-500 max-w-xl mb-10 leading-relaxed">
        Flowo centralise vos tâches, projets et discussions dans un espace
        unique — simple, rapide, conçu pour les équipes modernes.
      </p>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row items-center gap-3 mb-16">
        <a
          href="#"
          className="w-full sm:w-auto bg-violet-600 hover:bg-violet-700 text-white font-semibold px-8 py-3 rounded-xl transition-colors text-sm"
        >
          Essayer gratuitement
        </a>
        <a
          href="#"
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white border border-slate-200 hover:border-violet-300 text-slate-700 font-medium px-8 py-3 rounded-xl transition-colors text-sm"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="7" stroke="#7c3aed" strokeWidth="1.5" />
            <path d="M6 5.5l4.5 2.5L6 10.5V5.5z" fill="#7c3aed" />
          </svg>
          Voir la démo
        </a>
      </div>

      {/* Dashboard mockup */}
      <div className="w-full max-w-4xl bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
        {/* Window bar */}
        <div className="flex items-center gap-1.5 px-4 py-3 border-b border-slate-100 bg-slate-50">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
          <div className="flex-1 mx-4">
            <div className="bg-white border border-slate-200 rounded-md px-3 py-1 text-xs text-slate-400 w-48">
              app.flowo.io/workspace
            </div>
          </div>
        </div>

        {/* App layout */}
        <div className="flex h-72">
          {/* Sidebar */}
          <div className="w-48 border-r border-slate-100 bg-slate-50 p-4 flex flex-col gap-1 shrink-0">
            {[
              { label: "Tableau de bord", active: true },
              { label: "Mes tâches", active: false },
              { label: "Calendrier", active: false },
              { label: "Équipe", active: false },
              { label: "Rapports", active: false },
            ].map((item) => (
              <div
                key={item.label}
                className={`px-3 py-2 rounded-lg text-xs ${
                  item.active
                    ? "bg-violet-100 text-violet-700 font-semibold"
                    : "text-slate-400"
                }`}
              >
                {item.label}
              </div>
            ))}
          </div>

          {/* Main content */}
          <div className="flex-1 p-6 flex flex-col gap-3 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-semibold text-violet-900">Sprint Avril</span>
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 rounded-full bg-violet-200" />
                <div className="w-6 h-6 rounded-full bg-pink-200" />
                <div className="w-6 h-6 rounded-full bg-amber-200" />
              </div>
            </div>

            {[
              { label: "Refonte de l'onboarding", tag: "Design", done: true },
              { label: "API d'authentification", tag: "Dev", done: true },
              { label: "Tests E2E checkout", tag: "QA", done: false },
              { label: "Revue des analytics", tag: "Data", done: false },
            ].map((task) => (
              <div key={task.label} className="flex items-center gap-3">
                <div
                  className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                    task.done
                      ? "bg-violet-500 border-violet-500"
                      : "border-slate-300"
                  }`}
                >
                  {task.done && (
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <path
                        d="M1 4l2 2 4-4"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
                <span
                  className={`text-xs flex-1 truncate ${
                    task.done ? "line-through text-slate-400" : "text-slate-600"
                  }`}
                >
                  {task.label}
                </span>
                <span className="text-xs bg-slate-100 text-slate-400 px-2 py-0.5 rounded-full shrink-0">
                  {task.tag}
                </span>
              </div>
            ))}

            <div className="mt-auto">
              <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                <span>Progression</span>
                <span>50%</span>
              </div>
              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-1/2 bg-violet-500 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Social proof */}
      <p className="mt-6 text-xs text-slate-400">
        Rejoignez{" "}
        <span className="text-violet-600 font-semibold">+2 400 équipes</span>{" "}
        qui utilisent Flowo chaque jour
      </p>
    </section>
  );
}
