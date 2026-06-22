'use client'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, Briefcase, Clock, GraduationCap, Loader2, MapPin, MoreHorizontal, Rocket, Sparkles, Wallet } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LandingScreen } from '@/components/wizard/landing-screen'
import { OptionCard } from '@/components/wizard/option-card'
import { TextInput, TextAreaInput } from '@/components/wizard/fields'
import { FieldError, REQUIRED_MESSAGE } from '@/components/wizard/field-error'

const TOTAL_STEPS = 5
type Errors = Record<string, string>

export interface FormData {
  level: string
  levelOther: string
  northStar: string
  pressure: string
  pressureOther: string
  target: string
  vision: string
  optionA: string
  optionB: string
}

const initialData: FormData = {
  level: '', levelOther: '', northStar: '', pressure: '', pressureOther: '', target: '', vision: '', optionA: '', optionB: '',
}

// الكومبوننت بيستقبل onSubmit عشان يبعت الداتا للملف الرئيسي page.tsx
export function IntakeWizard({ onSubmit, isAnalyzing }: { onSubmit: (data: FormData) => void, isAnalyzing: boolean }) {
  const [step, setStep] = useState(0)
  const [data, setData] = useState<FormData>(initialData)
  const [errors, setErrors] = useState<Errors>({})

  const update = (patch: Partial<FormData>) => setData((d) => ({ ...d, ...patch }))
  const clearError = (key: string) => {
    setErrors((e) => {
      if (!e[key]) return e
      const next = { ...e }
      delete next[key]
      return next
    })
  }

  const isEmpty = (v: string) => v.trim().length === 0

  function validateStep(current: number): Errors {
    const e: Errors = {}
    if (current === 1) {
      if (isEmpty(data.level)) e.level = REQUIRED_MESSAGE
      else if (data.level === 'Others' && isEmpty(data.levelOther)) e.levelOther = REQUIRED_MESSAGE
    } else if (current === 2) {
      if (isEmpty(data.northStar)) e.northStar = REQUIRED_MESSAGE
    } else if (current === 3) {
      if (isEmpty(data.pressure)) e.pressure = REQUIRED_MESSAGE
      else if (data.pressure === 'Other' && isEmpty(data.pressureOther)) e.pressureOther = REQUIRED_MESSAGE
    } else if (current === 4) {
      if (isEmpty(data.target)) e.target = REQUIRED_MESSAGE
    } else if (current === 5) {
      if (isEmpty(data.vision)) e.vision = REQUIRED_MESSAGE
      if (isEmpty(data.optionA)) e.optionA = REQUIRED_MESSAGE
      if (isEmpty(data.optionB)) e.optionB = REQUIRED_MESSAGE
    }
    return e
  }

  function handleContinue() {
    const e = validateStep(step)
    if (Object.keys(e).length > 0) {
      setErrors(e)
      return
    }
    setErrors({})
    if (step === TOTAL_STEPS) {
      onSubmit(data) // إرسال البيانات
      return
    }
    setStep((s) => s + 1)
  }

  function handleBack() {
    setErrors({})
    setStep((s) => Math.max(0, s - 1))
  }

  if (step === 0) return <Shell><LandingScreen onStart={() => setStep(1)} /></Shell>

  const progress = (step / TOTAL_STEPS) * 100

  return (
    <Shell>
      <div className="mx-auto w-full max-w-2xl">
        <div className="mb-8">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold uppercase tracking-[0.14em] text-teal-600">Step {step} of {TOTAL_STEPS}</span>
            <span className="text-sm font-medium text-slate-500">{Math.round(progress)}% complete</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-teal-600 transition-all duration-500 ease-out" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div key={step} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {step === 1 && <StepOne data={data} errors={errors} update={update} clearError={clearError} />}
          {step === 2 && <StepTwo data={data} errors={errors} update={update} clearError={clearError} />}
          {step === 3 && <StepThree data={data} errors={errors} update={update} clearError={clearError} />}
          {step === 4 && <StepFour data={data} errors={errors} update={update} clearError={clearError} />}
          {step === 5 && <StepFive data={data} errors={errors} update={update} clearError={clearError} />}
        </div>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-slate-100 pt-6">
          <button type="button" onClick={handleBack} className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors">
            <ArrowLeft className="size-4" /> Back
          </button>
          
          <button type="button" onClick={handleContinue} disabled={isAnalyzing} className={cn('group inline-flex items-center gap-2.5 rounded-full bg-teal-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-600/20 transition-all hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-80 disabled:cursor-not-allowed')}>
            {isAnalyzing ? (
              <><Loader2 className="size-4 animate-spin" /> Analyzing Options...</>
            ) : step === TOTAL_STEPS ? (
              <><Sparkles className="size-4" /> Create My Profile</>
            ) : (
              <>Continue <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></>
            )}
          </button>
        </div>
      </div>
    </Shell>
  )
}

function Shell({ children }: { children: React.ReactNode }) { return <main className="flex min-h-svh flex-col items-center justify-center bg-white px-5 py-12 sm:px-8"><div className="w-full max-w-5xl">{children}</div></main> }
function StepHeader({ title, subtitle }: { title: string; subtitle: string }) { return <header className="mb-7"><h2 className="font-serif text-3xl font-medium leading-tight text-slate-900 sm:text-4xl">{title}</h2><p className="mt-3 text-base leading-relaxed text-slate-500">{subtitle}</p></header> }

interface StepProps { data: FormData; errors: Errors; update: (patch: Partial<FormData>) => void; clearError: (key: string) => void }

function StepOne({ data, errors, update, clearError }: StepProps) {
  const options = [
    { label: 'Student', icon: GraduationCap, description: 'Still in school or university.' },
    { label: 'Recent Graduate', icon: Rocket, description: 'Finished within the last year or two.' },
    { label: 'Early Career', icon: Briefcase, description: 'A few years into working life.' },
    { label: 'Others', icon: MoreHorizontal, description: 'None of these fit quite right.' },
  ]
  return (
    <section>
      <StepHeader title="Where are you right now?" subtitle="Your current academic or career level." />
      <div className="grid gap-4 sm:grid-cols-2">
        {options.map((opt) => (
          <OptionCard key={opt.label} label={opt.label} description={opt.description} icon={opt.icon} selected={data.level === opt.label} invalid={Boolean(errors.level)} onSelect={() => { update({ level: opt.label }); clearError('level') }} />
        ))}
      </div>
      <FieldError message={errors.level} />
      {data.level === 'Others' && (
        <div className="mt-5"><label className="mb-2 block text-sm font-medium">Tell us where you are</label><TextInput value={data.levelOther} onChange={(e) => { update({ levelOther: e.target.value }); clearError('levelOther') }} invalid={Boolean(errors.levelOther)} /><FieldError message={errors.levelOther} /></div>
      )}
    </section>
  )
}

function StepTwo({ data, errors, update, clearError }: StepProps) {
  return (
    <section>
      <StepHeader title="What's your long term north star?" subtitle="The future you're ultimately moving toward." />
      <TextInput value={data.northStar} placeholder="e.g. AI Researcher, Startup Founder, Product Leader" onChange={(e) => { update({ northStar: e.target.value }); clearError('northStar') }} invalid={Boolean(errors.northStar)} />
      <FieldError message={errors.northStar} />
    </section>
  )
}

function StepThree({ data, errors, update, clearError }: StepProps) {
  const options = [
    { label: 'Time', icon: Clock, description: 'Not enough hours to commit.' },
    { label: 'Money', icon: Wallet, description: 'Budget shapes what I can do.' },
    { label: 'Location', icon: MapPin, description: 'Where I am limits my options.' },
  ]
  return (
    <section>
      <StepHeader title="What's putting the most pressure on you right now?" subtitle="The factor that limits your choices most." />
      <div className="grid gap-4 sm:grid-cols-3">
        {options.map((opt) => (
          <OptionCard key={opt.label} label={opt.label} description={opt.description} icon={opt.icon} selected={data.pressure === opt.label} invalid={Boolean(errors.pressure)} onSelect={() => { update({ pressure: opt.label }); clearError('pressure') }} />
        ))}
      </div>
      <button type="button" onClick={() => { update({ pressure: 'Other' }); clearError('pressure') }} className={cn('mt-4 flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition-all', data.pressure === 'Other' ? 'border-teal-600 bg-teal-50 ring-1 ring-teal-600/30' : 'border-slate-200 bg-white hover:border-teal-500/40')}>
        <span className={cn('flex size-9 items-center justify-center rounded-xl border', data.pressure === 'Other' ? 'bg-teal-600 text-white border-teal-600' : 'bg-slate-50 text-slate-500')}><MoreHorizontal className="size-5" /></span>
        <span className="font-semibold">Other</span>
      </button>
      <FieldError message={errors.pressure} />
      {data.pressure === 'Other' && (
        <div className="mt-5"><label className="mb-2 block text-sm font-medium">What's the main pressure?</label><TextAreaInput value={data.pressureOther} onChange={(e) => { update({ pressureOther: e.target.value }); clearError('pressureOther') }} invalid={Boolean(errors.pressureOther)} /><FieldError message={errors.pressureOther} /></div>
      )}
    </section>
  )
}

function StepFour({ data, errors, update, clearError }: StepProps) {
  return (
    <section>
      <StepHeader title="Your 12-month target" subtitle="What you want to achieve within a year." />
      <TextAreaInput value={data.target} placeholder="e.g. Land my first internship and ship a real project to my portfolio." onChange={(e) => { update({ target: e.target.value }); clearError('target') }} invalid={Boolean(errors.target)} />
      <FieldError message={errors.target} />
    </section>
  )
}

function StepFive({ data, errors, update, clearError }: StepProps) {
  return (
    <section>
      <StepHeader title="Your 5-year vision and options" subtitle="Where you're headed, and the two options you're weighing." />
      <div>
        <label className="mb-2 block text-sm font-medium">Where do you see yourself in five years?</label>
        <TextAreaInput value={data.vision} placeholder="e.g. Lead an engineering team building products people rely on every day." onChange={(e) => { update({ vision: e.target.value }); clearError('vision') }} invalid={Boolean(errors.vision)} />
        <FieldError message={errors.vision} />
      </div>
      <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
        <h3 className="font-serif text-xl font-medium">The two options you're weighing</h3>
        <p className="mt-1.5 text-sm text-slate-500">Describe both options in plain language so Meridian can evaluate them.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold">Option A</label>
            <TextAreaInput value={data.optionA} placeholder="Describe the first option you're stressing over..." className="min-h-[120px] bg-white" onChange={(e) => { update({ optionA: e.target.value }); clearError('optionA') }} invalid={Boolean(errors.optionA)} />
            <FieldError message={errors.optionA} />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold">Option B</label>
            <TextAreaInput value={data.optionB} placeholder="Describe the second option you're stressing over..." className="min-h-[120px] bg-white" onChange={(e) => { update({ optionB: e.target.value }); clearError('optionB') }} invalid={Boolean(errors.optionB)} />
            <FieldError message={errors.optionB} />
          </div>
        </div>
      </div>
    </section>
  )
}