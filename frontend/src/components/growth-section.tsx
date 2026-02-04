const stats = [
  { label: 'Global regions ready', value: '4+' },
  { label: 'Average AI response time', value: '<450ms' },
  { label: 'Projected users', value: '1M+' }
];

export const GrowthSection = () => (
  <section className="bg-slate-50 px-6 py-16 md:px-12">
    <div className="mx-auto max-w-5xl">
      <h2 className="text-2xl font-semibold md:text-3xl">Growth engine ready</h2>
      <p className="mt-3 max-w-2xl text-slate-600">
        UTM tracking, referral fields, and analytics-ready events power your acquisition and retention loops.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-3xl font-semibold text-brand-700">{stat.value}</p>
            <p className="mt-2 text-sm text-slate-600">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
