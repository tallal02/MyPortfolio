"use client"

import { useState } from "react"

// Reported results from the face mask project (accuracy as a 0–1 fraction so both share one axis).
const data = [
  { model: "ResNet50", accuracy: 0.9, f1: 0.57 },
  { model: "MobileNetV2", accuracy: 0.86, f1: 0.74 },
  { model: "EfficientNetB0", accuracy: 0.87, f1: 0.52 },
]

// Validated for colour-blind separation on the #141310 panel.
const series = [
  { key: "accuracy", label: "Accuracy (≈)", color: "#e0703c", fmt: (v: number) => `≈ ${Math.round(v * 100)}%` },
  { key: "f1", label: "Macro F1", color: "#4f9fd0", fmt: (v: number) => v.toFixed(2) },
] as const

const H = 180 // plot height in px
const ticks = [0, 0.25, 0.5, 0.75, 1]

export function MaskChart() {
  const [hover, setHover] = useState<string | null>(null)
  const [table, setTable] = useState(false)

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="label">Three pretrained CNNs, two metrics</p>
        <ul className="flex gap-4 text-xs text-paper-dim" aria-label="Legend">
          {series.map((s) => (
            <li key={s.key} className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-[2px]" style={{ background: s.color }} />
              {s.label}
            </li>
          ))}
        </ul>
      </div>

      {table ? (
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-rule text-paper-faint">
              <th className="py-2 font-normal">Model</th>
              <th className="py-2 text-right font-normal">Accuracy</th>
              <th className="py-2 text-right font-normal">Macro F1</th>
            </tr>
          </thead>
          <tbody className="font-mono">
            {data.map((d) => (
              <tr key={d.model} className="border-b border-rule">
                <td className="py-2 font-sans text-paper">{d.model}</td>
                <td className="py-2 text-right text-paper-dim">≈ {Math.round(d.accuracy * 100)}%</td>
                <td className="py-2 text-right text-paper-dim">{d.f1.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="flex" role="img" aria-label="Accuracy and macro F1 for ResNet50, MobileNetV2 and EfficientNetB0">
          {/* y axis */}
          <div className="relative mr-3 w-7 shrink-0" style={{ height: H }} aria-hidden>
            {ticks.map((t) => (
              <span key={t} className="absolute right-0 -translate-y-1/2 font-mono text-[0.65rem] text-paper-faint" style={{ top: H - t * H }}>
                {String(t)}
              </span>
            ))}
          </div>

          <div className="relative flex-1">
            {/* gridlines */}
            <div className="absolute inset-x-0 top-0" style={{ height: H }} aria-hidden>
              {ticks.map((t) => (
                <div key={t} className={`absolute inset-x-0 h-px ${t === 0 ? "bg-rule-strong" : "bg-rule"}`} style={{ top: H - t * H }} />
              ))}
            </div>

            <div className="relative grid grid-cols-3">
              {data.map((d) => (
                <div key={d.model} className="flex flex-col items-center">
                  <div className="flex items-end gap-[2px]" style={{ height: H }}>
                    {series.map((s) => {
                      const v = d[s.key]
                      const id = `${d.model}-${s.key}`
                      const on = hover === id
                      return (
                        <div
                          key={s.key}
                          className="relative flex h-full w-8 cursor-default items-end justify-center sm:w-10"
                          onMouseEnter={() => setHover(id)}
                          onMouseLeave={() => setHover(null)}
                          onFocus={() => setHover(id)}
                          onBlur={() => setHover(null)}
                          tabIndex={0}
                          aria-label={`${d.model}, ${s.label}: ${s.fmt(v)}`}
                        >
                          <div
                            className="w-full max-w-[24px] rounded-t-[4px] transition-opacity"
                            style={{
                              height: v * H,
                              background: s.color,
                              opacity: hover && !on ? 0.45 : 1,
                            }}
                          />
                          {on && (
                            <div className="pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 -translate-y-2 whitespace-nowrap border border-rule-strong bg-ink px-2.5 py-1.5 text-xs shadow-lg" style={{ bottom: v * H }}>
                              <span className="block text-paper-faint">{d.model}</span>
                              <span className="text-paper">
                                {s.label}: <span className="font-mono">{s.fmt(v)}</span>
                              </span>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                  <span className="mt-2 font-mono text-[0.7rem] text-paper-dim">{d.model}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setTable((t) => !t)}
        className="mt-5 font-mono text-[0.7rem] uppercase tracking-label text-paper-faint transition-colors hover:text-ember"
      >
        {table ? "Show chart" : "Show as table"}
      </button>
    </div>
  )
}
