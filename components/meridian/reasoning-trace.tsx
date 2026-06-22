'use client'
import { useState } from 'react'
import { ChevronDown, Compass } from 'lucide-react'
import { cn } from '../../lib/utils'

export function ReasoningTrace() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden font-sans">
      {/* Button to toggle reasoning trace details */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between p-6 text-left focus:outline-none"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
            <Compass className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              How did Meridian think through this?
            </h3>
            <p className="text-xs text-slate-500">View decision reasoning trace & weightings</p>
          </div>
        </div>
        <ChevronDown
          className={cn(
            "h-5 w-5 text-slate-400 transition-transform duration-300",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {/* Expanded reasoning trace details */}
      {isOpen && (
        <div className="border-t border-slate-100 bg-slate-50/50 p-6 space-y-6">
          <div className="grid gap-6 md:grid-cols-3">
            {/* Section 1: How dimensions were weighted */}
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-slate-800">How dimensions were weighted</h4>
              <ul className="list-disc pl-4 text-xs text-slate-600 space-y-2">
                <li>Constraint Fit and Risk Profile were weighted highest (30% each) because money and time are your tightest limits as a student.</li>
                <li>Goal Alignment (25%) reflects how well each option serves your long-term career in software.</li>
                <li>Opportunity Cost (15%) was scored as what you give up over the next two years by choosing one option now.</li>
              </ul>
            </div>

            {/* Section 2: Why the Internship scored higher */}
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-slate-800">Why the Internship scored higher</h4>
              <ul className="list-disc pl-4 text-xs text-slate-600 space-y-2">
                <li>The Master's has strong Goal Alignment (78) but a failing Constraint Fit (42) — two years of low income and relocation costs.</li>
                <li>The Internship trades a little long-term ceiling for immediate income, real experience, and far lower financial risk.</li>
                <li>Across modeled outcomes, the Internship keeps the most future options open — including still pursuing the degree later.</li>
              </ul>
            </div>

            {/* Section 3: What would change the recommendation */}
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-slate-800">What would change the recommendation</h4>
              <ul className="list-disc pl-4 text-xs text-slate-600 space-y-2">
                <li>Winning a fully-funded scholarship or DAAD grant would lift the Master's Constraint Fit above the decision threshold.</li>
                <li>Starting German language prep and transcripts now neutralizes the flagged deadline blind spot.</li>
                <li>If your goal shifts toward research or a PhD over industry work, the weighting swings toward the Master's.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}