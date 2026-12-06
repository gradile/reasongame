const cells = [1, 0, 1, 0, 1, 0, 1, 0, -1]

export function PatternGrid() {
  return (
    <div
      aria-hidden="true"
      className="grid w-full max-w-64 shrink-0 grid-cols-3 gap-3 self-center md:max-w-72"
    >
      {cells.map((cell, i) =>
        cell === -1 ? (
          <div
            key={i}
            className="flex aspect-square items-center justify-center rounded-lg border-2 border-dashed border-primary font-heading text-4xl font-bold text-primary"
          >
            ?
          </div>
        ) : (
          <div
            key={i}
            className={`aspect-square rounded-lg ${cell ? 'bg-primary' : 'border-2 border-primary'}`}
          />
        ),
      )}
    </div>
  )
}
