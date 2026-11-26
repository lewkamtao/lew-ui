<script setup lang="ts">
import type { DesignerMessage } from './schema'
import {
  Bot,
  KeyRound,
  LoaderCircle,
  MessageSquarePlus,
  Settings2,
  Sparkles,
  WandSparkles,
} from '@lucide/vue'
import docsLocale from 'docs/locals'

const props = defineProps<{
  messages: DesignerMessage[]
  generating: boolean
  configured: boolean
  model: string
  activeMessageId: string
}>()

const emit = defineEmits<{
  send: [text: string]
  stop: []
  retry: [id: string]
  restore: [id: string]
  clear: []
  settings: []
}>()

const t = (key: string, params?: Record<string, any>) => docsLocale.t(`formDesigner.${key}`, params)

const SETTINGS_ERROR_CODES = ['model', 'unauthorized']

const input = ref('')
const scrollRef = ref<HTMLElement | null>(null)

const examples = computed(() => [t('example1'), t('example2'), t('example3')])

const isMac = /Mac|iPhone|iPad/i.test(navigator.userAgent)
const sendHint = computed(() => t('sendHint', { key: isMac ? '⌘' : 'Ctrl' }))

function submit() {
  const text = input.value.trim()
  if (!text || props.generating)
    return
  if (!props.configured) {
    emit('settings')
    return
  }
  emit('send', text)
  input.value = ''
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' && (event.metaKey || event.ctrlKey) && !event.isComposing) {
    event.preventDefault()
    submit()
  }
}

function useExample(text: string) {
  input.value = text
}

const lastMessage = computed(() => props.messages[props.messages.length - 1])

watch(
  () => [
    props.messages.length,
    lastMessage.value?.status,
    lastMessage.value?.received,
    lastMessage.value?.reasoning?.length,
  ],
  () => {
    nextTick(() => {
      const el = scrollRef.value
      if (el)
        el.scrollTop = el.scrollHeight
    })
  },
  { immediate: true },
)
</script>

<template>
  <div class="designer-chat">
    <div class="chat-header">
      <div class="chat-title">
        <Sparkles :size="18" />
        <span>{{ t('assistant') }}</span>
        <lew-tag v-if="configured" type="light" color="green" size="small">
          {{ model }}
        </lew-tag>
      </div>
      <div class="chat-actions">
        <lew-button
          v-tooltip="{ content: t('clear') }"
          type="text"
          color="gray"
          size="small"
          single-icon
          :disabled="!messages.length || generating"
          @click="emit('clear')"
        >
          <MessageSquarePlus :size="16" />
        </lew-button>
        <lew-button
          v-tooltip="{ content: t('settings') }"
          type="text"
          color="gray"
          size="small"
          single-icon
          @click="emit('settings')"
        >
          <Settings2 :size="16" />
        </lew-button>
      </div>
    </div>

    <div ref="scrollRef" class="chat-messages lew-scrollbar">
      <div v-if="!configured" class="chat-notice">
        <KeyRound :size="16" />
        <span>{{ t('notConfigured') }}</span>
        <lew-button size="mini" type="light" @click="emit('settings')">
          {{ t('configure') }}
        </lew-button>
      </div>

      <div v-if="!messages.length" class="chat-welcome">
        <div class="chat-welcome-icon">
          <WandSparkles :size="22" />
        </div>
        <div class="chat-welcome-title">
          {{ t('welcomeTitle') }}
        </div>
        <div class="chat-welcome-desc">
          {{ t('welcomeDesc') }}
        </div>
        <div class="chat-examples">
          <div
            v-for="example in examples"
            :key="example"
            class="chat-example"
            @click="useExample(example)"
          >
            {{ example }}
          </div>
        </div>
      </div>

      <div
        v-for="message in messages"
        :key="message.id"
        class="chat-message"
        :class="`chat-message-${message.role}`"
      >
        <div v-if="message.role === 'user'" class="chat-bubble">
          {{ message.content }}
        </div>
        <template v-else>
          <div class="chat-avatar">
            <Bot :size="16" />
          </div>
          <div class="chat-reply">
            <template v-if="message.status === 'pending'">
              <div class="chat-status">
                <LoaderCircle :size="14" class="chat-spin" />
                <span>
                  {{ message.received ? t('generating') : t('thinking') }}
                </span>
                <span v-if="message.received" class="chat-status-count">
                  {{ t('received', { count: message.received }) }}
                </span>
              </div>
              <div v-if="message.reasoning" class="chat-reasoning lew-scrollbar">
                {{ message.reasoning }}
              </div>
            </template>
            <template v-else>
              <div
                class="chat-reply-text"
                :class="{
                  'chat-reply-error': message.status === 'error',
                  'chat-reply-muted': message.status === 'stopped',
                }"
              >
                {{ message.content }}
              </div>
              <div v-if="message.status === 'done' && message.stats" class="chat-reply-meta">
                <lew-tag type="light" size="small" color="blue">
                  {{ t('stats', message.stats) }}
                </lew-tag>
                <lew-tag
                  v-if="message.id === activeMessageId"
                  type="light"
                  size="small"
                  color="green"
                >
                  {{ t('currentVersion') }}
                </lew-tag>
                <lew-button
                  v-else-if="message.snapshot"
                  type="text"
                  size="mini"
                  :disabled="generating"
                  @click="emit('restore', message.id)"
                >
                  {{ t('restore') }}
                </lew-button>
              </div>
              <div v-if="message.status === 'error'" class="chat-reply-meta">
                <lew-button
                  v-if="SETTINGS_ERROR_CODES.includes(message.errorCode || '')"
                  type="light"
                  size="mini"
                  :disabled="generating"
                  @click="emit('settings')"
                >
                  {{ t('openSettings') }}
                </lew-button>
                <lew-button
                  type="light"
                  :color="SETTINGS_ERROR_CODES.includes(message.errorCode || '') ? 'gray' : 'primary'"
                  size="mini"
                  :disabled="generating"
                  @click="emit('retry', message.id)"
                >
                  {{ t('retry') }}
                </lew-button>
              </div>
            </template>
          </div>
        </template>
      </div>
    </div>

    <div class="chat-composer" @keydown="handleKeydown">
      <lew-textarea
        v-model="input"
        :placeholder="t('inputPlaceholder')"
        height="96px"
        min-height="96px"
        max-height="240px"
        resize="vertical"
      />
      <div class="chat-composer-footer">
        <span class="chat-composer-hint">{{ sendHint }}</span>
        <lew-button
          v-if="generating"
          size="small"
          type="light"
          color="error"
          @click="emit('stop')"
        >
          {{ t('stop') }}
        </lew-button>
        <lew-button
          v-else
          size="small"
          :disabled="!input.trim()"
          @click="submit"
        >
          {{ t('send') }}
        </lew-button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.designer-chat {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  background-color: var(--lew-bgcolor-0);
}

.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
  height: 56px;
  padding: 0 12px 0 20px;
  border-bottom: var(--lew-border);
  box-sizing: border-box;

  .chat-title {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    font-size: 15px;
    font-weight: 600;
    color: var(--lew-text-color-1);

    svg {
      color: var(--lew-color-primary);
    }
  }

  .chat-actions {
    display: flex;
    align-items: center;
    gap: 2px;
  }
}

.chat-messages {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 20px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.chat-notice {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  font-size: 13px;
  color: var(--lew-color-orange-dark);
  background-color: var(--lew-color-orange-light);
  border-radius: var(--lew-border-radius-small);

  span {
    flex: 1;
  }
}

.chat-welcome {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px 4px 0;
  text-align: center;

  .chat-welcome-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    color: var(--lew-color-primary);
    background-color: var(--lew-color-primary-light);
  }

  .chat-welcome-title {
    margin-top: 14px;
    font-size: 16px;
    font-weight: 600;
    color: var(--lew-text-color-1);
  }

  .chat-welcome-desc {
    margin-top: 6px;
    font-size: 13px;
    line-height: 1.6;
    color: var(--lew-text-color-5);
  }
}

.chat-examples {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  margin-top: 20px;

  .chat-example {
    padding: 10px 12px;
    font-size: 13px;
    line-height: 1.6;
    text-align: left;
    color: var(--lew-text-color-2);
    background-color: var(--lew-bgcolor-2);
    border-radius: var(--lew-border-radius-small);
    cursor: pointer;
    transition:
      background-color var(--lew-form-transition-ease),
      color var(--lew-form-transition-ease);

    &:hover {
      color: var(--lew-color-primary);
      background-color: var(--lew-color-primary-light);
    }
  }
}

.chat-message {
  display: flex;
  gap: 10px;
}

.chat-message-user {
  justify-content: flex-end;

  .chat-bubble {
    max-width: 85%;
    padding: 9px 12px;
    font-size: 13px;
    line-height: 1.6;
    white-space: pre-wrap;
    word-break: break-word;
    color: var(--lew-color-button-primary-fill-text);
    background-color: var(--lew-color-button-primary-fill);
    border-radius: 12px 12px 2px;
  }
}

.chat-message-assistant {
  align-items: flex-start;

  .chat-avatar {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    color: var(--lew-color-primary);
    background-color: var(--lew-color-primary-light);
  }

  .chat-reply {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
    min-width: 0;
    padding-top: 4px;
  }

  .chat-reply-text {
    font-size: 13px;
    line-height: 1.7;
    white-space: pre-wrap;
    word-break: break-word;
    color: var(--lew-text-color-1);
  }

  .chat-reply-error {
    color: var(--lew-color-error-dark);
  }

  .chat-reply-muted {
    color: var(--lew-text-color-5);
  }

  .chat-reply-meta {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
  }
}

.chat-status {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--lew-text-color-3);

  .chat-status-count {
    color: var(--lew-text-color-5);
  }
}

.chat-spin {
  color: var(--lew-color-primary);
  animation: chat-spin 1s linear infinite;
}

@keyframes chat-spin {
  to {
    transform: rotate(360deg);
  }
}

.chat-reasoning {
  max-height: 160px;
  overflow-y: auto;
  padding: 8px 10px;
  font-size: 12px;
  line-height: 1.6;
  white-space: pre-wrap;
  color: var(--lew-text-color-5);
  background-color: var(--lew-bgcolor-2);
  border-radius: var(--lew-border-radius-small);
}

.chat-composer {
  flex-shrink: 0;
  padding: 12px 16px 16px;
  border-top: var(--lew-border);

  .chat-composer-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 10px;
  }

  .chat-composer-hint {
    font-size: 12px;
    color: var(--lew-text-color-6);
  }
}
</style>
