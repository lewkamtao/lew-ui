import type {
  LewMessageInstance,
  LewMessageMethod,
  LewMessageOptions,
  LewMessageRequestResult,
  LewMessageType,
} from 'lew-ui/types'
import { locale } from 'lew-ui/locals'
import { getUniqueId } from 'lew-ui/utils'
import { h, render } from 'vue'
import MessageContainer from './MessageContainer.vue'

interface MessageAddOptions {
  type: string
  content: string
  duration: number
  customId?: string
  onClose?: () => void
}

interface MessageContainerExposed {
  add: (options: MessageAddOptions) => string
  remove: (id: string) => void
  closeByCustomId: (customId: string) => void
}

const MESSAGE_TYPES: LewMessageType[] = ['warning', 'error', 'info', 'normal', 'success', 'loading']
const MIN_LOADING_MS = 250

let containerInstance: MessageContainerExposed | null = null
let containerElement: HTMLDivElement | null = null

function getContainer(): MessageContainerExposed | null {
  if (typeof document === 'undefined')
    return null

  if (!containerInstance) {
    containerElement = document.createElement('div')
    containerElement.setAttribute('data-lew-message-root', '')
    document.body.appendChild(containerElement)

    const vnode = h(MessageContainer)
    render(vnode, containerElement)
    containerInstance = vnode.component?.exposed as MessageContainerExposed
  }
  return containerInstance
}

export function destroyMessageContainer(): void {
  if (containerElement) {
    render(null, containerElement)
    containerElement.remove()
    containerElement = null
    containerInstance = null
  }
}

function normalizeDuration(duration: unknown, fallback = 3000): number {
  if (typeof duration !== 'number' || Number.isNaN(duration))
    return fallback
  if (duration <= 0)
    return 0
  return duration
}

function normalizeType(type: unknown): LewMessageType | null {
  if (typeof type === 'string' && MESSAGE_TYPES.includes(type as LewMessageType))
    return type as LewMessageType
  return null
}

function showMessage(options: {
  type: string
  content: string
  duration: number
  id?: string
  onClose?: () => void
}) {
  const container = getContainer()
  if (!container) {
    console.warn('[LewMessage] Failed to create message container')
    return
  }
  container.add({
    type: options.type,
    content: options.content,
    duration: options.duration,
    customId: options.id,
    onClose: typeof options.onClose === 'function' ? options.onClose : undefined,
  })
}

function createMessage(type: LewMessageType): LewMessageMethod {
  return (e: string | LewMessageOptions) => {
    const options = typeof e === 'string' ? { content: e } : e
    showMessage({
      type,
      content: options.content || '',
      duration: normalizeDuration(options.duration),
      id: options.id,
      onClose: options.onClose,
    })
  }
}

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

async function waitMinLoading(startedAt: number) {
  const elapsed = Date.now() - startedAt
  if (elapsed < MIN_LOADING_MS)
    await sleep(MIN_LOADING_MS - elapsed)
}

function readRequestError(error: unknown): { content: string, duration: number } {
  if (typeof error === 'string' && error) {
    return { content: error, duration: 3000 }
  }
  if (error && typeof error === 'object') {
    const record = error as { content?: unknown, duration?: unknown, message?: unknown }
    const content = typeof record.content === 'string'
      ? record.content
      : typeof record.message === 'string' && record.message
        ? record.message
        : locale.t('message.requestFail')
    return {
      content,
      duration: normalizeDuration(record.duration),
    }
  }
  return {
    content: locale.t('message.requestFail'),
    duration: 3000,
  }
}

const LewMessage: LewMessageInstance = {
  name: 'LewMessage',
  timer: {} as Record<string, NodeJS.Timeout>,

  warning: createMessage('warning'),
  error: createMessage('error'),
  info: createMessage('info'),
  normal: createMessage('normal'),
  success: createMessage('success'),
  loading: createMessage('loading'),

  close: ({ id }: { id: string }) => {
    const container = getContainer()
    if (container)
      container.closeByCustomId(id)
  },

  request: async ({ loadingMessage }, asyncFn) => {
    const loadingId = getUniqueId()
    const startedAt = Date.now()

    LewMessage.loading({
      id: loadingId,
      content: loadingMessage,
      duration: 0,
    })

    try {
      const result: LewMessageRequestResult | undefined = await asyncFn()
      await waitMinLoading(startedAt)
      const type = normalizeType(result?.type) ?? 'success'
      LewMessage[type]({
        id: loadingId,
        content: result?.content ?? locale.t('message.requestSuccess'),
        duration: normalizeDuration(result?.duration),
      })
    }
    catch (error) {
      await waitMinLoading(startedAt)
      const { content, duration } = readRequestError(error)
      LewMessage.error({
        id: loadingId,
        content,
        duration,
      })
    }
  },

  message: ({ type, e }: { type: string, e: LewMessageOptions }) => {
    showMessage({
      type,
      content: e.content || '',
      duration: normalizeDuration(e.duration),
      id: e.id,
      onClose: e.onClose,
    })
  },
}

export default LewMessage
