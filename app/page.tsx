'use client'
import { useState } from 'react'
import { CheckCircle2 } from "lucide-react"
import { IntakeWizard, type FormData } from "@/components/wizard/page"
import { ComparisonCard } from "@/components/meridian/comparison-card"
import type { Option } from "@/components/meridian/data"
import { BlindSpotAlert } from "@/components/meridian/blind-spot-alert"
import { ReasoningTrace } from "@/components/meridian/reasoning-trace"

const API_ANALYZE_URL = process.env.NEXT_PUBLIC_API_ANALYZE_URL ?? '/api/analyze'

export default function Page() {
  const [view, setView] = useState<'wizard' | 'results'>('wizard')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [apiResults, setApiResults] = useState<any>(null)
  const [userInputs, setUserInputs] = useState<FormData | null>(null)

  const handleWizardSubmit = async (data: FormData) => {
    setIsAnalyzing(true)
    setUserInputs(data)
    
    try {
      const payload = {
        ...data,
        level: data.level === 'Others' ? data.levelOther : data.level,
        pressure: data.pressure === 'Other' ? data.pressureOther : data.pressure,
      }
      
      const res = await fetch(API_ANALYZE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      
      if (!res.ok) throw new Error("فشل الاتصال بالذكاء الاصطناعي")
      
      const json = await res.json()
      setApiResults(json)
      setView('results')
    } catch (err) {
      console.error(err)
      alert("عذراً، تأكد من تشغيل ملف البايثون app.py أولاً ليعمل التحليل!")
    } finally {
      setIsAnalyzing(false)
    }
  }

  if (view === 'wizard') {
    return <IntakeWizard onSubmit={handleWizardSubmit} isAnalyzing={isAnalyzing} />
  }

 
  const formatCardData = (index: number, letter: string): Option | null => {
    if (!apiResults || !apiResults[index]) return null
    const res = apiResults[index]
    const analysis = res.analysis ?? {}
    const isRecommended = res.recommended
    
  
    const getScore = (status: string) => status === "STRONG" ? 85 : status === "WEAK" ? 45 : 60
    const getDimension = (key: string) => ({
      status: analysis[key]?.status ?? "WEAK",
      detail: analysis[key]?.explanation ?? "No explanation returned by the analysis service.",
      score: getScore(analysis[key]?.status),
    })
    const goalAlignment = getDimension('goal_alignment')
    const constraintFit = getDimension('constraint_fit')
    const opportunityCost = getDimension('opportunity_cost')
    const riskProfile = getDimension('risk_profile')

    return {
      key: letter,
      letter: letter,
      title: res.option_name ?? (index === 0 ? userInputs?.optionA : userInputs?.optionB) ?? `Option ${letter}`,
      subtitle: index === 0 ? "Option A Analysis" : "Option B Analysis",
      composite: isRecommended ? 82 : 55,
      recommended: isRecommended,
      summary: isRecommended ? "Recommended path based on your constraints" : "Risks outweigh the alignment",
      dimensions: [
        { name: "Goal Alignment", ...goalAlignment },
        { name: "Constraint Fit", ...constraintFit },
        { name: "Opportunity Cost", ...opportunityCost },
        { name: "Risk Profile", ...riskProfile },
      ]
    }
  }

  const optionA = formatCardData(0, "A")
  const optionB = formatCardData(1, "B")

  return (
    <main className="min-h-screen bg-slate-50/60 pb-16">
      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-14 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex justify-center">
          <span className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-500 shadow-sm">
            Meridian
          </span>
        </div>

        <header className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-baseline gap-2.5">
            <span className="text-xl font-bold tracking-tight text-slate-900">Meridian</span>
            <span className="text-sm text-slate-400">Decision Intelligence</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1.5 text-[13px] font-medium text-teal-700 ring-1 ring-inset ring-teal-200">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Profile Completed & Evaluated
          </span>
        </header>

        <section className="mt-8">
          <h1 className="text-2xl font-bold leading-snug tracking-tight text-slate-900 text-balance sm:text-[28px]">
            Should I choose: "{userInputs?.optionA}" or "{userInputs?.optionB}"?
          </h1>
          <p className="mt-3 text-sm font-semibold text-teal-700">
            Recommendation: Option {apiResults?.[0]?.recommended ? "A" : "B"}
          </p>
        </section>

        <section className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 items-stretch">
          {optionA && <ComparisonCard option={optionA} />}
          {optionB && <ComparisonCard option={optionB} />}
        </section>

        {/* المكونات الإضافية اللي عندك (تأكد إن ملفاتها موجودة عندك) */}
        <section className="mt-6"><BlindSpotAlert /></section>
        <section className="mt-6"><ReasoningTrace /></section>
        
        <div className="mt-12 flex justify-center">
          <button onClick={() => setView('wizard')} className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition">
            Start New Assessment
          </button>
        </div>
      </div>
    </main>
  )
}
