import { ArrowRight, Compass } from 'lucide-react'

export function LandingScreen({ onStart }: { onStart: () => void }) {
  return (
    <section className="mx-auto flex min-h-[70svh] max-w-3xl flex-col items-start justify-center">
      <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-sm font-semibold text-teal-700">
        <Compass className="size-4" />
        Meridian
      </div>
      <h1 className="font-serif text-5xl font-medium leading-tight tracking-tight text-slate-950 sm:text-6xl">
        Choose your next move with clearer tradeoffs.
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-500">
        Compare two career or study options against your goals, constraints, timeline, and risk profile.
      </p>
      <button
        type="button"
        onClick={onStart}
        className="mt-10 inline-flex items-center gap-2.5 rounded-full bg-teal-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-600/20 transition hover:-translate-y-0.5 hover:bg-teal-700 hover:shadow-xl"
      >
        Start Assessment
        <ArrowRight className="size-4" />
      </button>
    </section>
  )
}
