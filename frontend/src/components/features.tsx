const features = [
  {
    title: 'AI Daily Planner',
    description: 'Turn goals into actionable schedules with adaptive AI prompts and caching.'
  },
  {
    title: 'Life Analytics',
    description: 'Track focus, consistency, and weekly completion with real-time insights.'
  },
  {
    title: 'Secure Sessions',
    description: 'Refresh token rotation, device tracking, and suspicious login detection.'
  }
];

export const Features = () => (
  <section className="px-6 py-16 md:px-12">
    <div className="mx-auto max-w-5xl">
      <h2 className="text-2xl font-semibold md:text-3xl">Designed for performance and scale</h2>
      <p className="mt-3 max-w-2xl text-slate-600">
        AI Life OS is built with clean architecture, event-ready workflows, and SEO-first rendering to support
        global growth.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
            <p className="mt-3 text-sm text-slate-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
