export default function CounterDisplay({ count }) {
  return (
    <section className="flex flex-col items-center gap-4 rounded-[2rem] border border-amber-400/10 bg-white/5 px-8 py-10 text-center shadow-[0_30px_50px_rgba(0,0,0,0.25)]">
      <p className="text-sm uppercase tracking-[0.35em] text-amber-300/80">Current Session</p>
      <p className="text-[4.5rem] font-semibold leading-none text-white sm:text-[5.5rem]">{count}</p>
      <p className="max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
        The counter increments instantly when you tap the action button. Save the count locally for a premium, offline-first experience.
      </p>
    </section>
  )
}
