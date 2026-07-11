export interface ClassProbability {
  code: string
  name: string
  probability: number
}

export interface PredictionResponse {
  prediction: string
  code: string
  confidence: number
  risk: string
  description: string
  recommendation: string
  probabilities: Record<string, number>
  top5: ClassProbability[]
  prediction_time_ms: number
  model_version: string
  val_accuracy: number
}

export interface HealthResponse {
  status: string
  model_loaded: boolean
  device: string
  model_version: string
}
