const steps = [
  {
    number: "01",
    title: "Créez votre espace",
    description:
      "Inscrivez-vous en 30 secondes, invitez votre équipe et configurez votre premier projet. Aucune carte bancaire requise.",
  },
  {
    number: "02",
    title: "Organisez vos tâches",
    description:
      "Ajoutez vos tâches, définissez des priorités et assignez des responsables. Le tableau Kanban se met à jour en temps réel.",
  },
  {
    number: "03",
    title: "Livrez plus vite",
    description:
      "Suivez la progression, recevez des alertes automatiques et générez vos rapports de sprint en un clic.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-[#f8f7ff]" id="comment-ca-marche">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-violet-600 uppercase tracking-widest">
            Comment ça marche
          </span>
          <h2 className="mt-3 text-4xl font-bold text-violet-950">
            Opérationnel en 3 étapes
          </h2>
          <p className="mt-4 text-slate-500 max-w-lg mx-auto">
            Pas de formation longue, pas de configuration complexe. Flowo est
            prêt à l&apos;emploi dès la première minute.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Connector line — desktop only */}
          <div className="hidden md:block absolute top-8 left-1/6 right-1/6 h-px bg-violet-100 z-0" />

          {steps.map((step, i) => (
            <div key={step.number} className="relative flex flex-col items-center text-center z-10">
              {/* Number circle */}
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold mb-6 ${
                  i === 1
                    ? "bg-violet-600 text-white shadow-lg shadow-violet-200"
                    : "bg-white border border-violet-100 text-violet-600"
                }`}
              >
                {step.number}
              </div>
              <h3 className="text-base font-semibold text-violet-900 mb-3">
                {step.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
