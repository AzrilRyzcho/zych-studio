export default function Marquee() {
  const text = 'Subscribe to our newsletter'
  const items = Array(8).fill(text)

  return (
    <div className="w-full bg-secondary-container/20 border-b border-secondary-container/30 overflow-hidden py-3">
      <div className="flex whitespace-nowrap animate-marquee">
        {items.map((t, i) => (
          <div
            key={i}
            className="text-on-surface-variant text-label-sm tracking-[0.2em] uppercase mx-4"
          >
            {t}
          </div>
        ))}
      </div>
    </div>
  )
}
