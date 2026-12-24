import type React from "react"
import type { FigureId } from "@/lib/content"
import { MaskChart } from "@/components/mask-chart"

/** Frame shared by every figure: a quiet panel with a numbered caption underneath. */
export function Figure({ n, caption, children }: { n?: number; caption: React.ReactNode; children: React.ReactNode }) {
  return (
    <figure className="m-0">
      <div className="border border-rule bg-[#141310] p-5 sm:p-7">{children}</div>
      <figcaption className="mt-3 flex gap-3 text-sm leading-relaxed text-paper-dim">
        {n !== undefined && <span className="label shrink-0 pt-[3px] text-ember">Fig. {n}</span>}
        <span className="text-pretty">{caption}</span>
      </figcaption>
    </figure>
  )
}

type Step = { title: string; note?: string; branch?: { title: string; note?: string } }

/** A vertical schematic: numbered stages joined by a hairline, with optional side branches. */
export function Flow({ steps }: { steps: Step[] }) {
  return (
    <ol className="relative m-0 list-none p-0">
      <span aria-hidden className="absolute bottom-3 left-[0.6rem] top-3 w-px bg-rule-strong" />
      {steps.map((s, i) => {
        const last = i === steps.length - 1
        return (
          <li key={s.title} className="relative pb-4 pl-9 last:pb-0">
            <span
              aria-hidden
              className={`absolute left-0 top-[0.2rem] flex h-5 w-5 items-center justify-center border font-mono text-[0.6rem] ${
                last ? "border-ember bg-ember text-ink" : "border-rule-strong bg-[#141310] text-paper-faint"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <span className="text-[0.95rem] text-paper">{s.title}</span>
              {s.note && <span className="font-mono text-xs text-paper-faint">{s.note}</span>}
            </div>
            {s.branch && (
              <div className="mt-2 flex items-baseline gap-2 border-l border-dashed border-ember/60 pl-3 text-sm">
                <span aria-hidden className="font-mono text-ember">↺</span>
                <span className="text-paper-dim">{s.branch.title}</span>
                {s.branch.note && <span className="font-mono text-xs text-paper-faint">{s.branch.note}</span>}
              </div>
            )}
          </li>
        )
      })}
    </ol>
  )
}

/** Horizontal bars on a shared 0–100 scale, one series. */
export function Meters({ rows }: { rows: { label: string; value: number; display: string }[] }) {
  return (
    <div className="space-y-4">
      {rows.map((r) => (
        <div key={r.label}>
          <div className="mb-1.5 flex items-baseline justify-between gap-4 text-sm">
            <span className="text-paper-dim">{r.label}</span>
            <span className="font-mono text-paper">{r.display}</span>
          </div>
          <div className="h-2 w-full bg-rule" role="img" aria-label={`${r.label}: ${r.display}`}>
            <div className="h-full rounded-r-[3px] bg-ember" style={{ width: `${r.value}%` }} />
          </div>
        </div>
      ))}
      <div aria-hidden className="flex justify-between font-mono text-[0.65rem] text-paper-faint">
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
  )
}

function Tag({ children }: { children: React.ReactNode }) {
  return <p className="label mb-4">{children}</p>
}

/** The figure for a given entry. `n` is the figure number on the current page. */
export function EntryFigure({ id, n }: { id: FigureId; n?: number }) {
  switch (id) {
    case "agent-flow":
      return (
        <Figure
          n={n}
          caption="How a question becomes an answer. Schema retrieval keeps the prompt small; validation and a clarification step sit between the model and the database."
        >
          <Tag>Natural language → SQL · simplified</Tag>
          <Flow
            steps={[
              { title: "Question in plain language", note: "an HR or payroll question" },
              { title: "Retrieve the relevant schema", note: "~70 tables → a few" },
              {
                title: "Plan the query",
                note: "structured QueryPlan",
                branch: { title: "Ambiguous? Ask the user first", note: "human-in-the-loop" },
              },
              { title: "Generate and validate SQL", note: "before it touches data" },
              { title: "Run it and answer", note: "streamed, with guardrails" },
            ]}
          />
          <div className="mt-7 border-t border-rule pt-5">
            <Tag>Regression suites</Tag>
            <Meters
              rows={[
                { label: "Response guardrails", value: 100, display: "150 / 150" },
                { label: "Streaming", value: 100, display: "150 / 150" },
              ]}
            />
          </div>
        </Figure>
      )
    case "infomorph-pipeline":
      return (
        <Figure n={n} caption="One article in, one narrated video out. Every stage is a separate model or service the backend had to orchestrate.">
          <Tag>Article → video</Tag>
          <Flow
            steps={[
              { title: "Collect articles", note: "async scraping" },
              { title: "Clean and prepare text" },
              { title: "Summarise", note: "PEGASUS" },
              { title: "Translate English ↔ Urdu", note: "MarianMT" },
              { title: "Narrate", note: "ElevenLabs TTS" },
              { title: "Animate a presenter", note: "First Order Motion Model" },
              { title: "Narrated news video", note: "30–120 s" },
            ]}
          />
        </Figure>
      )
    case "soccer-pca":
      return (
        <Figure n={n} caption="PCA kept about 6% of the feature dimensions and still 98.52% of the variance, which made temporal modelling of 36,366 windows practical.">
          <Tag>Compression before the temporal model</Tag>
          <Meters
            rows={[
              { label: "Feature dimensions kept", value: 6, display: "≈ 6%" },
              { label: "Variance retained", value: 98.52, display: "98.52%" },
            ]}
          />
          <div className="mt-7 border-t border-rule pt-5">
            <Tag>Tracking</Tag>
            <Flow
              steps={[
                { title: "Detect players", note: "YOLOv5-l" },
                { title: "Track identities across frames", note: "DeepSORT" },
                { title: "Project onto a 2D pitch", note: "homography" },
              ]}
            />
          </div>
        </Figure>
      )
    case "mask-metrics":
      return (
        <Figure
          n={n}
          caption="Accuracy ranks ResNet50 first. Macro F1, which weighs all three classes equally, ranks MobileNetV2 first by a wide margin. Reported values; accuracies are approximate."
        >
          <MaskChart />
        </Figure>
      )
    case "nmt-architecture":
      return (
        <Figure n={n} caption="The model, written from the cell up in PyTorch rather than loaded from a library.">
          <Tag>Encoder–decoder with attention</Tag>
          <Flow
            steps={[
              { title: "Urdu sentence", note: "tokenised, padded" },
              { title: "Bidirectional encoder", note: "custom LSTM cells" },
              { title: "Masked attention", note: "ignores padding" },
              { title: "Decoder", note: "teacher forcing, grad clipping" },
              { title: "English sentence", note: "BLEU-evaluated" },
            ]}
          />
        </Figure>
      )
  }
}
