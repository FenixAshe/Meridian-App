import { TrendingUp, TrendingDown, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Option } from "./data"

function DimensionRow({
  name,
  score,
  status,
  detail,
}: Option["dimensions"][number]) {
  const isStrong = status === "STRONG"
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-700">{name}</span>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
              isStrong
                ? "bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-200"
                : "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200",
            )}
          >
            {status}
          </span>
        </div>
        <span className="text-sm font-semibold tabular-nums text-slate-900">
          {score}
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className={cn(
            "h-full rounded-full",
            isStrong ? "bg-teal-500" : "bg-rose-400",
          )}
          style={{ width: `${score}%` }}
        />
      </div>
      <p className="text-[13px] leading-relaxed text-slate-500">{detail}</p>
    </div>
  )
}

export function ComparisonCard({ option }: { option: Option }) {
  const recommended = option.recommended
  return (
    <div
      className={cn(
        "relative flex flex-col rounded-2xl border bg-white p-6 sm:p-7 h-full",
        recommended
          ? "border-teal-300 shadow-[0_0_0_1px_rgba(20,184,166,0.15),0_12px_40px_-12px_rgba(20,184,166,0.35)]"
          : "border-slate-200 shadow-[0_8px_30px_-16px_rgba(15,23,42,0.25)]",
      )}
    >
      {recommended && (
        <div className="absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full bg-teal-600 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white shadow-sm">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          Meridian's Pick
        </div>
      )}
      <div className="flex items-start justify-between gap-4 pt-1">
        <div className="flex items-start gap-3">
          <span
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold",
              recommended
                ? "bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-200"
                : "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200",
            )}
          >
            {option.letter}
          </span>
          <div>
            <h3 className="text-base font-semibold leading-tight text-slate-900 text-balance">
              {option.title}
            </h3>
            <p className="mt-0.5 text-[13px] text-slate-500">
              {option.subtitle}
            </p>
          </div>
        </div>
        <div className="shrink-0 text-right">
          <div className="flex items-center justify-end gap-1">
            <span className="text-2xl font-bold tabular-nums text-slate-900">
              {option.composite}
            </span>
            {recommended ? (
              <TrendingUp className="h-4 w-4 text-teal-600" aria-hidden="true" />
            ) : (
              <TrendingDown
                className="h-4 w-4 text-slate-400"
                aria-hidden="true"
              />
            )}
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
            Composite
          </span>
        </div>
      </div>
      <div className="mt-6 space-y-5 border-t border-slate-100 pt-6">
        {option.dimensions.map((d) => (
          <DimensionRow key={d.name} {...d} />
        ))}
      </div>
      <div
        className={cn(
          "mt-auto pt-6", // يدفع الملخص للأسفل ليصبح متوازياً
        )}
      >
        <div className={cn(
          "rounded-xl px-4 py-3 text-sm font-semibold",
          recommended
            ? "bg-teal-50 text-teal-800"
            : "bg-slate-50 text-slate-700",
        )}>
           {option.summary}
        </div>
      </div>
    </div>
  )
}
