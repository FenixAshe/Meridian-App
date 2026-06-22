export type DimensionStatus = "STRONG" | "AT RISK" | "WEAK"
export type Dimension = {
  name: string
  score: number
  status: DimensionStatus
  detail: string
}
export type Option = {
  key: string
  letter: string
  title: string
  subtitle: string
  composite: number
  recommended: boolean
  summary: string
  dimensions: Dimension[]
}
