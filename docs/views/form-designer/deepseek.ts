export type DeepSeekEffort = 'disabled' | 'low' | 'high' | 'max'

export interface DeepSeekConfig {
  apiKey: string
  baseURL: string
  model: string
  effort: DeepSeekEffort
}

export interface DeepSeekModelInfo {
  id: string
  name?: string
  contextWindow?: number
  effortLevels?: string[]
}

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export type DeepSeekErrorCode = 'network' | 'unauthorized' | 'balance' | 'rate_limit' | 'model' | 'truncated' | 'http' | 'aborted'

export const RECOMMENDED_DEEPSEEK_MODEL = 'deepseek-flash'
export const RECOMMENDED_DEEPSEEK_EFFORT: DeepSeekEffort = 'low'

export const DEFAULT_DEEPSEEK_CONFIG: DeepSeekConfig = {
  apiKey: '',
  baseURL: 'https://api.deepseek.com',
  model: RECOMMENDED_DEEPSEEK_MODEL,
  effort: RECOMMENDED_DEEPSEEK_EFFORT,
}

export const DEEPSEEK_EFFORTS: DeepSeekEffort[] = ['disabled', 'low', 'high', 'max']

export const BUILTIN_DEEPSEEK_MODELS: DeepSeekModelInfo[] = [
  { id: 'deepseek-flash', name: 'DeepSeek-V4.1-Flash', contextWindow: 1048576, effortLevels: ['low', 'high', 'max'] },
  { id: 'deepseek-v4-pro', name: 'DeepSeek-V4-Pro', contextWindow: 1048576, effortLevels: ['low', 'high', 'max'] },
]

// deepseek-chat / deepseek-reasoner were discontinued on 2026-07-24; third-party proxies may still serve them
const LEGACY_MODEL_MAP: Record<string, Partial<DeepSeekConfig>> = {
  'deepseek-chat': { model: 'deepseek-flash', effort: 'disabled' },
  'deepseek-reasoner': { model: 'deepseek-flash', effort: 'high' },
  'deepseek-v4-flash': { model: 'deepseek-flash' },
  'deepseek-v4-flash-vision-exp': { model: 'deepseek-flash' },
}

export function isOfficialDeepSeekURL(url: string) {
  return /^https?:\/\/api\.deepseek\.com(?:[/?#]|$)/i.test(url.trim())
}

export function normalizeDeepSeekConfig(raw: Partial<DeepSeekConfig> | null | undefined): DeepSeekConfig {
  const config = { ...DEFAULT_DEEPSEEK_CONFIG, ...raw }
  config.model = String(config.model || '').trim() || DEFAULT_DEEPSEEK_CONFIG.model
  const legacy = LEGACY_MODEL_MAP[config.model]
  if (legacy && isOfficialDeepSeekURL(config.baseURL)) {
    Object.assign(config, legacy)
  }
  if (!DEEPSEEK_EFFORTS.includes(config.effort)) {
    config.effort = DEFAULT_DEEPSEEK_CONFIG.effort
  }
  return config
}

export class DeepSeekError extends Error {
  code: DeepSeekErrorCode

  constructor(code: DeepSeekErrorCode, message = '') {
    super(message || code)
    this.name = 'DeepSeekError'
    this.code = code
  }
}

const STATUS_CODE_MAP: Record<number, DeepSeekErrorCode> = {
  401: 'unauthorized',
  402: 'balance',
  429: 'rate_limit',
}

// 官方返回 "Model Not Exist"，one-api / new-api 类中转平台会提示分组内无该模型
const MODEL_ERROR_PATTERN = /model.{0,24}(?:not[\s_-]*exist|not[\s_-]*found|does not exist|not supported|unavailable)|no available channel|模型.{0,24}(?:不存在|不支持|不可用|无可用)|无可用渠道/i

function getErrorCode(status: number, message: string): DeepSeekErrorCode {
  if (MODEL_ERROR_PATTERN.test(message))
    return 'model'
  return STATUS_CODE_MAP[status] || 'http'
}

async function readErrorMessage(response: Response) {
  try {
    const data = await response.json()
    return data?.error?.message || ''
  }
  catch {
    return ''
  }
}

function getEndpoint(config: Pick<DeepSeekConfig, 'baseURL'>, path: string) {
  return `${config.baseURL.trim().replace(/\/+$/, '')}${path}`
}

export async function listModels({
  config,
  signal,
}: {
  config: Pick<DeepSeekConfig, 'apiKey' | 'baseURL'>
  signal?: AbortSignal
}): Promise<DeepSeekModelInfo[]> {
  let response: Response
  try {
    response = await fetch(getEndpoint(config, '/models'), {
      headers: { Authorization: `Bearer ${config.apiKey.trim()}` },
      signal,
    })
  }
  catch (error: any) {
    throw new DeepSeekError(signal?.aborted ? 'aborted' : 'network', error?.message)
  }
  if (!response.ok) {
    const message = await readErrorMessage(response)
    throw new DeepSeekError(getErrorCode(response.status, message), message || `HTTP ${response.status}`)
  }

  const data = await response.json().catch(() => null)
  const list: any[] = Array.isArray(data?.data) ? data.data : []
  return list
    .filter(item => typeof item?.id === 'string' && item.id)
    .map(item => ({
      id: item.id,
      name: typeof item.name === 'string' ? item.name : undefined,
      contextWindow: typeof item.context_window === 'number' ? item.context_window : undefined,
      effortLevels: Array.isArray(item.effort?.supported_levels) ? item.effort.supported_levels : undefined,
    }))
}

export async function streamChatCompletion({
  config,
  messages,
  signal,
  onDelta,
}: {
  config: DeepSeekConfig
  messages: ChatMessage[]
  signal?: AbortSignal
  onDelta?: (delta: { content?: string, reasoning?: string }) => void
}) {
  const url = getEndpoint(config, '/chat/completions')
  const thinking = config.effort !== 'disabled'
  const body: Record<string, unknown> = {
    model: config.model,
    messages,
    stream: true,
    response_format: { type: 'json_object' },
    thinking: { type: thinking ? 'enabled' : 'disabled' },
    // 思考模式下思维链与答案共享输出上限
    max_tokens: thinking ? 65536 : 16384,
  }
  if (thinking) {
    body.reasoning_effort = config.effort
  }
  else {
    body.temperature = 0.6
  }

  let response: Response
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.apiKey.trim()}`,
      },
      body: JSON.stringify(body),
      signal,
    })
  }
  catch (error: any) {
    throw new DeepSeekError(signal?.aborted ? 'aborted' : 'network', error?.message)
  }

  if (!response.ok) {
    const message = await readErrorMessage(response)
    throw new DeepSeekError(getErrorCode(response.status, message), message || `HTTP ${response.status}`)
  }
  if (!response.body) {
    throw new DeepSeekError('network', 'Empty response body')
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let content = ''
  let finishReason: string | null = null

  const handleLine = (line: string) => {
    const trimmed = line.trim()
    if (!trimmed.startsWith('data:'))
      return
    const payload = trimmed.slice(5).trim()
    if (!payload || payload === '[DONE]')
      return

    let data: any
    try {
      data = JSON.parse(payload)
    }
    catch {
      return
    }
    if (data?.error) {
      const message = String(data.error.message || 'Stream error')
      throw new DeepSeekError(getErrorCode(0, message), message)
    }
    const choice = data?.choices?.[0]
    const delta = choice?.delta || {}
    if (delta.reasoning_content) {
      onDelta?.({ reasoning: delta.reasoning_content })
    }
    if (delta.content) {
      content += delta.content
      onDelta?.({ content: delta.content })
    }
    if (choice?.finish_reason) {
      finishReason = choice.finish_reason
    }
  }

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done)
        break
      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() ?? ''
      lines.forEach(handleLine)
    }
    handleLine(buffer + decoder.decode())
  }
  catch (error: any) {
    if (error instanceof DeepSeekError)
      throw error
    throw new DeepSeekError(signal?.aborted ? 'aborted' : 'network', error?.message)
  }

  if (finishReason === 'length') {
    throw new DeepSeekError('truncated')
  }
  return content
}
