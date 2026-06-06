'use client'

export default function ActionButton({ onTap }) {
  const handleTap = () => {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(20)
    }
    onTap()
  }

  return (
    <button
      type="button"
      onClick={handleTap}
      className="flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 via-amber-300 to-amber-500 text-[3.5rem] font-black text-slate-950 shadow-[0_28px_80px_rgba(251,191,36,0.3)] transition duration-200 hover:scale-[1.03] focus:outline-none focus:ring-4 focus:ring-amber-300/40 sm:h-44 sm:w-44"
      aria-label="Increment counter"
    >
      +
    </button>
  )
}
