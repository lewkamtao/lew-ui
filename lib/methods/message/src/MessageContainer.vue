<script lang="ts" setup>
import { getUniqueId } from 'lew-ui/utils'
import MessageItem from './MessageItem.vue'

interface MessageAddOptions {
  type: string
  content: string
  duration: number
  customId?: string
  onClose?: () => void
}

interface MessageItemState {
  id: string
  customId?: string
  type: string
  content: string
  duration: number
  remaining: number
  startedAt: number
  count: number
  paused: boolean
  onClose?: () => void
}

const MAX_VISIBLE = 5
const MAX_WHILE_HOVER = 8
const RESUME_DELAY = 120

const messages = ref<MessageItemState[]>([])
const hovering = ref(false)

const timers = new Map<string, ReturnType<typeof setTimeout>>()
let resumeTimer: ReturnType<typeof setTimeout> | null = null
let hoverDepth = 0
let trimming = false

function clearTimer(id: string) {
  const timer = timers.get(id)
  if (!timer)
    return
  clearTimeout(timer)
  timers.delete(id)
}

function startTimer(id: string, ms: number) {
  if (ms <= 0)
    return
  clearTimer(id)
  timers.set(id, setTimeout(remove, ms, id))
}

function restartTiming(item: MessageItemState, duration: number) {
  item.duration = duration
  item.remaining = duration
  item.startedAt = Date.now()
  item.paused = hovering.value
  clearTimer(item.id)
  if (!hovering.value && duration > 0)
    startTimer(item.id, duration)
}

function bringToFront(item: MessageItemState) {
  const index = messages.value.findIndex(entry => entry.id === item.id)
  if (index > 0) {
    messages.value.splice(index, 1)
    messages.value.unshift(item)
  }
}

function remove(id: string) {
  const index = messages.value.findIndex(item => item.id === id)
  if (index === -1)
    return
  const [item] = messages.value.splice(index, 1)
  clearTimer(id)
  if (messages.value.length === 0) {
    hoverDepth = 0
    hovering.value = false
    if (resumeTimer) {
      clearTimeout(resumeTimer)
      resumeTimer = null
    }
  }
  try {
    item.onClose?.()
  }
  catch (error) {
    console.error('[LewMessage] onClose error:', error)
  }
}

function enforceLimit() {
  if (trimming)
    return
  trimming = true
  try {
    const limit = hovering.value ? MAX_WHILE_HOVER : MAX_VISIBLE
    let guard = 0
    while (messages.value.length > limit && guard < 20) {
      guard += 1
      const oldest = messages.value[messages.value.length - 1]
      if (!oldest)
        break
      const before = messages.value.length
      remove(oldest.id)
      if (messages.value.length >= before)
        break
    }
  }
  finally {
    trimming = false
  }
}

function pauseAll() {
  hovering.value = true
  const now = Date.now()
  messages.value.forEach((item) => {
    if (item.paused)
      return
    item.paused = true
    const timer = timers.get(item.id)
    if (!timer)
      return
    clearTimer(item.id)
    item.remaining = Math.max(0, item.remaining - (now - item.startedAt))
  })
}

function resumeAll() {
  hovering.value = false
  enforceLimit()
  const now = Date.now()
  messages.value.forEach((item) => {
    item.paused = false
    if (item.duration > 0 && item.remaining > 0)
      item.startedAt = now
    if (item.duration > 0 && item.remaining > 0)
      startTimer(item.id, item.remaining)
  })
}

function handleEnter() {
  hoverDepth += 1
  if (resumeTimer) {
    clearTimeout(resumeTimer)
    resumeTimer = null
  }
  pauseAll()
}

function handleLeave() {
  hoverDepth = Math.max(0, hoverDepth - 1)
  if (hoverDepth > 0)
    return
  if (resumeTimer)
    clearTimeout(resumeTimer)
  resumeTimer = setTimeout(() => {
    resumeTimer = null
    if (hoverDepth === 0)
      resumeAll()
  }, RESUME_DELAY)
}

function add(options: MessageAddOptions): string {
  const { type, content, duration, customId, onClose } = options

  if (customId) {
    const existing = messages.value.find(item => item.customId === customId)
    if (existing) {
      existing.type = type
      existing.content = content
      existing.count = 1
      if (onClose)
        existing.onClose = onClose
      restartTiming(existing, duration)
      return existing.id
    }
  }
  else {
    const duplicate = messages.value.find(item =>
      !item.customId && item.type === type && item.content === content,
    )
    if (duplicate) {
      duplicate.count += 1
      if (onClose)
        duplicate.onClose = onClose
      restartTiming(duplicate, duration)
      if (!hovering.value)
        bringToFront(duplicate)
      return duplicate.id
    }
  }

  const id = getUniqueId()
  messages.value.unshift({
    id,
    customId,
    type,
    content,
    duration,
    remaining: duration,
    startedAt: Date.now(),
    count: 1,
    paused: hovering.value,
    onClose,
  })

  if (!hovering.value && duration > 0)
    startTimer(id, duration)
  enforceLimit()
  return id
}

function closeByCustomId(customId: string) {
  const item = messages.value.find(entry => entry.customId === customId)
  if (item)
    remove(item.id)
}

onUnmounted(() => {
  timers.forEach(timer => clearTimeout(timer))
  timers.clear()
  if (resumeTimer)
    clearTimeout(resumeTimer)
})

defineExpose({ add, remove, closeByCustomId })
</script>

<template>
  <div class="lew-message-root">
    <TransitionGroup name="lew-message" tag="div" class="lew-message-list">
      <div
        v-for="item in messages"
        :key="item.id"
        class="lew-message-row"
      >
        <MessageItem
          :type="item.type"
          :content="item.content"
          :count="item.count"
          :duration="item.duration"
          @close="remove(item.id)"
          @mouseenter="handleEnter"
          @mouseleave="handleLeave"
        />
      </div>
    </TransitionGroup>
  </div>
</template>

<style lang="scss">
.lew-message-root {
  position: fixed;
  top: max(20px, env(safe-area-inset-top));
  right: 0;
  left: 0;
  z-index: 99999;
  display: flex;
  justify-content: center;
  padding: 0 16px;
  pointer-events: none;
}

.lew-message-list {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.lew-message-row {
  display: flex;
  justify-content: center;
  width: 100%;
  margin-bottom: 10px;
  pointer-events: none;

  &:last-child {
    margin-bottom: 0;
  }
}

.lew-message-enter-active,
.lew-message-leave-active {
  transition:
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.22s ease;
}

.lew-message-enter-from,
.lew-message-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.lew-message-leave-active {
  position: absolute;
  right: 0;
  left: 0;
  width: 100%;
  margin-bottom: 0;
}

.lew-message-move {
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (prefers-reduced-motion: reduce) {
  .lew-message-enter-active,
  .lew-message-leave-active,
  .lew-message-move {
    transition: none;
  }
}
</style>
