import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "SprintWise AI | Project Intelligence Dashboard" },
    {
      name: "description",
      content:
        "AI-powered project intelligence for capacity, risk, workload, and sprint health.",
    },
  ];
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),_transparent_40%),linear-gradient(180deg,_#07111f_0%,_#0b1324_42%,_#050816_100%)] text-white">
      <section className="relative">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:linear-gradient(to_bottom,white,transparent_82%)]" />
        <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pb-16 pt-8 sm:px-10 lg:px-12">
          <header className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300/80">
                SprintWise AI
              </p>
              <p className="mt-2 text-sm text-slate-300">
                Intelligent project health for modern delivery teams.
              </p>
            </div>
            <a
              href="#features"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 backdrop-blur transition hover:border-cyan-300/40 hover:bg-cyan-300/10"
            >
              Explore platform
            </a>
          </header>

          <div className="grid flex-1 items-center gap-14 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
                <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.75)]" />
                PMBOK-aware project intelligence
              </div>

              <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                See sprint health before it becomes a problem.
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                SprintWise AI turns deterministic project metrics into clear
                explanations, recommendations, and predictions for your team.
                It helps leaders act early on capacity, workload, risk, and
                schedule variance.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#features"
                  className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  View key capabilities
                </a>
                <a
                  href="#insights"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:border-white/30 hover:bg-white/10"
                >
                  See example insights
                </a>
              </div>

              <dl className="mt-12 grid gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
                  >
                    <dt className="text-sm text-slate-400">{stat.label}</dt>
                    <dd className="mt-2 text-2xl font-semibold text-white">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative">
              <div className="absolute inset-x-8 top-6 h-40 rounded-full bg-cyan-500/20 blur-3xl" />
              <div className="relative rounded-[2rem] border border-white/10 bg-slate-950/75 p-5 shadow-2xl shadow-cyan-950/30 backdrop-blur">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-sm font-medium text-slate-300">
                      Sprint health overview
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Deterministic metrics with AI explanation layer
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                    Healthy
                  </span>
                </div>

                <div className="mt-5 grid gap-4">
                  {insights.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-white/8 bg-white/5 p-4"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-medium text-white">
                            {item.title}
                          </p>
                          <p className="mt-1 text-sm leading-6 text-slate-400">
                            {item.description}
                          </p>
                        </div>
                        <span className={item.badgeClass}>{item.badge}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <section
            id="features"
            className="grid gap-6 border-t border-white/10 py-12 lg:grid-cols-3"
          >
            {features.map((feature) => (
              <article
                key={feature.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-200">
                  {feature.icon}
                </div>
                <h2 className="mt-5 text-xl font-semibold text-white">
                  {feature.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {feature.description}
                </p>
              </article>
            ))}
          </section>

          <section
            id="insights"
            className="grid gap-6 border-t border-white/10 py-12 lg:grid-cols-[0.95fr_1.05fr]"
          >
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-300/80">
                AI output
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-white">
                Clear answers without mixing facts and recommendations.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-300">
                The dashboard is designed to keep deterministic calculations in
                the backend while surfacing concise, structured explanations to
                decision makers.
              </p>
            </div>

            <div className="grid gap-4">
              {aiExamples.map((item) => (
                <div
                  key={item.label}
                  className="rounded-3xl border border-white/10 bg-slate-950/70 p-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-200">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

const stats = [
  { label: "Sprint risk", value: "42 / 100" },
  { label: "Workload", value: "88%" },
  { label: "Capacity", value: "54h" },
];

const insights = [
  {
    title: "Workload pressure detected",
    description:
      "Assigned hours are trending toward the caution zone, so task reshuffling may be needed before the sprint peaks.",
    badge: "Monitor",
    badgeClass:
      "rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-300",
  },
  {
    title: "Schedule variance under control",
    description:
      "The current variance remains inside the acceptable range, with no immediate release impact reported.",
    badge: "Stable",
    badgeClass:
      "rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300",
  },
  {
    title: "Risk review recommended",
    description:
      "Blocked tasks and quality signals should be reviewed together to prevent compounding sprint risk.",
    badge: "Review",
    badgeClass:
      "rounded-full bg-cyan-400/15 px-3 py-1 text-xs font-semibold text-cyan-300",
  },
];

const features = [
  {
    title: "Capacity-aware planning",
    description:
      "Track productive availability, workload pressure, and team balance in one place.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
        <path
          d="M4 19V5m0 14h16M8 15V9m4 6V7m4 8v-4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Risk explanations",
    description:
      "Explain risk drivers clearly so leaders understand why a sprint is drifting.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
        <path
          d="M12 9v4m0 4h.01M10.3 4.2 2.7 18.5A1.6 1.6 0 0 0 4.1 21h15.8a1.6 1.6 0 0 0 1.4-2.5L13.7 4.2a2 2 0 0 0-3.4 0Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Actionable recommendations",
    description:
      "Turn metrics into practical next steps like rebalancing tasks or addressing blockers.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
        <path
          d="M5 12h10m0 0-4-4m4 4-4 4M4 6.8A2.8 2.8 0 0 1 6.8 4h10.4A2.8 2.8 0 0 1 20 6.8v10.4A2.8 2.8 0 0 1 17.2 20H6.8A2.8 2.8 0 0 1 4 17.2V6.8Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const aiExamples = [
  {
    label: "Fact",
    text: "Current workload is 88%, which is approaching the upper healthy range.",
  },
  {
    label: "Recommendation",
    text: "Move one low-dependency task to the next sprint to protect delivery flow.",
  },
  {
    label: "Prediction",
    text: "If blocked tasks remain unchanged, sprint risk is likely to rise next week.",
  },
];
