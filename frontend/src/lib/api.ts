import axios from 'axios'
import type { HealthResponse, PredictionResponse } from '../types'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export const api = axios.create({ baseURL: API_URL, timeout: 30000 })

export async function predictImage(file: File): Promise<PredictionResponse> {
  const form = new FormData()
  form.append('file', file)
  const { data } = await api.post<PredictionResponse>('/predict', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export async function checkHealth(): Promise<HealthResponse> {
  const { data } = await api.get<HealthResponse>('/health')
  return data
}
