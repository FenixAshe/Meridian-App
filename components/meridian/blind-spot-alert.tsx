import { AlertTriangle } from "lucide-react"

export function BlindSpotAlert() {
  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5 sm:p-6">
      <div className="flex gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <div className="space-y-1.5 font-sans">
          <h4 className="font-serif text-base font-semibold tracking-tight text-amber-900">
            MERIDIAN BLIND SPOT ALERT - Neither option accounts for application deadlines and visa timing
          </h4>
          <p className="text-sm leading-relaxed text-amber-800/90">
            Both plans assume the choice can wait. But German master's deadlines are ~9 months out, and student visa processing can take 8–12 weeks on top of that. Taking the internship now does not have to close the Germany door — but only if you start the language requirement and gather transcripts in parallel this semester.
          </p>
        </div>
      </div>
    </div>
  )
}