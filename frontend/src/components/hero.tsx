import { Button } from './ui/button';

export const Hero = () => (
  <section className="bg-slate-900 text-white px-6 py-16 md:px-12">
    <div className="mx-auto max-w-5xl">
      <p className="text-sm uppercase tracking-[0.2em] text-brand-50">AI Life OS</p>
      <h1 className="mt-4 text-3xl font-semibold md:text-5xl">
        Your personal AI life manager for planning, focus, and growth.
      </h1>
      <p className="mt-4 max-w-2xl text-base text-slate-200 md:text-lg">
        Build daily plans, track goals, and unlock weekly insights with an AI-native platform designed for
        global scale and mobile-first experiences.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Button>Start free</Button>
        <Button variant="ghost">Watch demo</Button>
      </div>
      <div className="mt-10 grid gap-4 text-sm text-slate-300 md:grid-cols-3">
        <div className="rounded-2xl bg-slate-800/60 p-4">Daily AI planner with smart reminders.</div>
        <div className="rounded-2xl bg-slate-800/60 p-4">Personalized analytics and productivity scores.</div>
        <div className="rounded-2xl bg-slate-800/60 p-4">Secure subscription tiers with AI usage limits.</div>
      </div>
    </div>
  </section>
);
