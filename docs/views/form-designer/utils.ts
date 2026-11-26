import type { DeepSeekConfig, DeepSeekModelInfo } from './deepseek'
import docsLocale from 'docs/locals'

export const t = (key: string, params?: Record<string, any>) => docsLocale.t(`formDesigner.${key}`, params)

const ERROR_KEY_MAP: Record<string, string> = {
  network: 'errorNetwork',
  unauthorized: 'errorUnauthorized',
  balance: 'errorBalance',
  rate_limit: 'errorRateLimit',
  model: 'errorModel',
  truncated: 'errorTruncated',
  http: 'errorHttp',
  parse: 'errorParse',
  empty: 'errorEmpty',
}

const RAW_MESSAGE_CODES = ['http', 'network', 'model']

export function getErrorText(error: any, params?: Record<string, any>) {
  const code = error?.code as string
  const text = t(ERROR_KEY_MAP[code] || 'errorHttp', params)
  if ((RAW_MESSAGE_CODES.includes(code) || !ERROR_KEY_MAP[code]) && error?.message) {
    return `${text}\n${error.message}`
  }
  return text
}

const MODEL_COPY_KEYS: Record<string, string> = {
  'deepseek-flash': 'flash',
  'deepseek-v4-pro': 'pro',
}

export function isBuiltinModel(id: string) {
  return Boolean(MODEL_COPY_KEYS[id])
}

export function getModelName(model: Pick<DeepSeekModelInfo, 'id' | 'name'>) {
  const key = MODEL_COPY_KEYS[model.id]
  return key ? t(`modelCatalog.${key}.name`) : model.name || model.id
}

export function getModelDescription(model: DeepSeekModelInfo) {
  const key = MODEL_COPY_KEYS[model.id]
  if (key)
    return t(`modelCatalog.${key}.desc`)
  const context = model.contextWindow ? t('modelContext', { size: formatTokens(model.contextWindow) }) : ''
  return [t('modelUnknownDesc'), context].filter(Boolean).join(' · ')
}

export function getModelLabel(config: Pick<DeepSeekConfig, 'model' | 'effort'>) {
  const key = MODEL_COPY_KEYS[config.model]
  const name = key ? t(`modelCatalog.${key}.short`) : config.model
  return `${name} · ${t(`efforts.${config.effort}.title`)}`
}

function formatTokens(value: number) {
  if (value >= 1024 * 1024)
    return `${Math.round(value / (1024 * 1024))}M`
  return `${Math.round(value / 1024)}K`
}
