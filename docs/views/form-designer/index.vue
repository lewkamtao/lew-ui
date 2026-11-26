<script setup lang="ts">
import type { Ref } from 'vue'
import type { DeepSeekConfig } from './deepseek'
import type { DesignerMessage, DesignerSchema } from './schema'
import { Braces, Copy, Download, Eye, RotateCcw, ShieldCheck } from '@lucide/vue'
import { StorageSerializers, useLocalStorage, watchDebounced } from '@vueuse/core'
import { downloadObjectAsFile } from 'docs/lib/utils'
import docsLocale from 'docs/locals'
import { DEFAULT_DEEPSEEK_CONFIG, normalizeDeepSeekConfig, streamChatCompletion } from './deepseek'
import DesignerChat from './DesignerChat.vue'
import DesignerSettings from './DesignerSettings.vue'
import { buildChatMessages } from './prompt'
import {
  getExportFileName,
  getSchemaStats,
  getTemplateSchema,
  normalizeSchema,
  parseAIResponse,
} from './schema'
import { getErrorText, getModelLabel, t } from './utils'

const STORAGE_PREFIX = 'lew-form-designer'
const MAX_STORED_MESSAGES = 40

const config = useLocalStorage(
  `${STORAGE_PREFIX}:deepseek`,
  { ...DEFAULT_DEEPSEEK_CONFIG },
  { mergeDefaults: true },
) as Ref<DeepSeekConfig>
config.value = normalizeDeepSeekConfig(config.value)
const modelLabel = computed(() => getModelLabel(config.value))
const customSchema = useLocalStorage(`${STORAGE_PREFIX}:schema`, null, {
  serializer: StorageSerializers.object,
}) as Ref<DesignerSchema | null>
const activeMessageId = useLocalStorage(`${STORAGE_PREFIX}:active`, '') as Ref<string>
const messages = ref<DesignerMessage[]>(loadMessages())

const isConfigured = computed(() => Boolean(config.value.apiKey?.trim()))
const schema = computed<DesignerSchema>(() => {
  const source = customSchema.value
  if (!source)
    return getTemplateSchema(docsLocale.getLocale())
  return normalizeSchema(source, source.title)
})
const stats = computed(() => getSchemaStats(schema.value.form))
const formJSON = computed(() => JSON.stringify(schema.value.form, null, 2))

const activeTab = ref('preview')
const tabOptions = computed(() => [
  { label: t('preview'), value: 'preview' },
  { label: 'JSON', value: 'json' },
])

const settingsVisible = ref(false)
const dataVisible = ref(false)
const formData = ref<Record<string, any>>({})
const previewFormRef = ref()
const formKey = ref(0)

const jsonText = ref(formJSON.value)
const jsonDirty = computed(() => jsonText.value !== formJSON.value)

watch(schema, () => {
  formKey.value++
})

watch(formJSON, (value) => {
  jsonText.value = value
})

function loadMessages(): DesignerMessage[] {
  try {
    const list = JSON.parse(localStorage.getItem(`${STORAGE_PREFIX}:messages`) || '[]')
    if (!Array.isArray(list))
      return []
    return list.map((message: DesignerMessage) =>
      message.status === 'pending' ? { ...message, status: 'stopped', content: t('stopped') } : message,
    )
  }
  catch {
    return []
  }
}

watchDebounced(
  messages,
  (list: DesignerMessage[]) => {
    const stored = list.slice(-MAX_STORED_MESSAGES).map(({ reasoning: _reasoning, ...message }) => message)
    localStorage.setItem(`${STORAGE_PREFIX}:messages`, JSON.stringify(stored))
  },
  { debounce: 600, deep: true },
)

function cloneSchema(value: DesignerSchema): DesignerSchema {
  return JSON.parse(JSON.stringify(value))
}

function createId() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`
}

function createError(code: string) {
  return Object.assign(new Error(code), { code })
}

const generating = ref(false)
let abortController: AbortController | null = null

async function handleSend(text: string) {
  const input = text.trim()
  if (!input || generating.value)
    return
  if (!isConfigured.value) {
    settingsVisible.value = true
    return
  }

  const history = messages.value.slice()
  messages.value.push(
    { id: createId(), role: 'user', content: input },
    { id: createId(), role: 'assistant', content: '', status: 'pending', reasoning: '', received: 0 },
  )
  const target = messages.value[messages.value.length - 1]

  abortController = new AbortController()
  generating.value = true
  try {
    const content = await streamChatCompletion({
      config: config.value,
      messages: buildChatMessages({ history, current: schema.value, input }),
      signal: abortController.signal,
      onDelta: ({ content, reasoning }) => {
        if (content)
          target.received = (target.received || 0) + content.length
        if (reasoning)
          target.reasoning = (target.reasoning || '') + reasoning
      },
    })

    let raw: Record<string, any>
    try {
      raw = parseAIResponse(content)
    }
    catch {
      throw createError('parse')
    }

    const next = normalizeSchema(raw, schema.value.title)
    const nextStats = getSchemaStats(next.form)
    if (!nextStats.fields) {
      throw createError('empty')
    }

    customSchema.value = next
    activeMessageId.value = target.id
    activeTab.value = 'preview'
    target.status = 'done'
    target.content = typeof raw.reply === 'string' && raw.reply.trim() ? raw.reply.trim() : t('defaultReply')
    target.stats = nextStats
    target.snapshot = cloneSchema(next)
  }
  catch (error: any) {
    if (error?.code === 'aborted') {
      target.status = 'stopped'
      target.content = t('stopped')
    }
    else {
      target.status = 'error'
      target.errorCode = error?.code
      target.content = getErrorText(error, { model: config.value.model })
    }
  }
  finally {
    generating.value = false
    abortController = null
  }
}

function handleStop() {
  abortController?.abort()
}

function handleRetry(id: string) {
  const index = messages.value.findIndex(message => message.id === id)
  const userMessage = messages.value[index - 1]
  if (index < 1 || userMessage?.role !== 'user')
    return
  messages.value.splice(index - 1, 2)
  handleSend(userMessage.content)
}

function handleRestore(id: string) {
  const message = messages.value.find(item => item.id === id)
  if (!message?.snapshot)
    return
  customSchema.value = cloneSchema(message.snapshot)
  activeMessageId.value = id
  LewMessage.success(t('restored'))
}

function handleClear() {
  messages.value = []
  activeMessageId.value = ''
}

function handleSaveConfig(value: DeepSeekConfig) {
  config.value = value
}

async function handleValidate() {
  const valid = await previewFormRef.value?.validate()
  if (!valid) {
    LewMessage.warning(t('validateFail'))
    return
  }
  formData.value = previewFormRef.value.getForm()
  dataVisible.value = true
}

async function handleCopy() {
  try {
    await navigator.clipboard.writeText(formJSON.value)
    LewMessage.success(t('copied'))
  }
  catch {
    LewMessage.error(t('copyFailed'))
  }
}

function handleExport() {
  downloadObjectAsFile(schema.value.form, getExportFileName(schema.value.title), 2)
  LewMessage.success(t('exported'))
}

function handleReset() {
  LewDialog.warning({
    title: t('resetTitle'),
    content: t('resetContent'),
    footerButtons: [
      { props: { text: t('cancel'), color: 'gray', type: 'light', size: 'small' } },
      {
        props: {
          text: t('reset'),
          type: 'fill',
          color: 'warning',
          size: 'small',
          request: () => {
            customSchema.value = null
            activeMessageId.value = ''
          },
        },
      },
    ],
  })
}

function handleApplyJSON() {
  let parsed: unknown
  try {
    parsed = JSON.parse(jsonText.value)
  }
  catch (error: any) {
    LewMessage.error(t('jsonInvalid', { message: error?.message || '' }))
    return
  }
  const next = normalizeSchema(
    { title: schema.value.title, description: schema.value.description, form: parsed },
    schema.value.title,
  )
  customSchema.value = next
  activeMessageId.value = ''
  jsonText.value = formJSON.value
  LewMessage.success(t('applied'))
}

function handleDiscardJSON() {
  jsonText.value = formJSON.value
}
</script>

<template>
  <div class="form-designer">
    <section class="designer-preview">
      <div class="preview-toolbar">
        <div class="preview-heading">
          <span class="preview-heading-title">{{ t('title') }}</span>
          <lew-tag type="light" size="small" color="blue">
            {{ t('stats', stats) }}
          </lew-tag>
        </div>
        <lew-tabs
          :key="docsLocale.getLocale()"
          v-model="activeTab"
          :options="tabOptions"
          size="small"
        />
        <div class="preview-actions">
          <lew-button
            v-if="activeTab === 'preview'"
            size="small"
            type="light"
            @click="handleValidate"
          >
            <Eye :size="14" />
            {{ t('validate') }}
          </lew-button>
          <lew-button size="small" type="light" color="gray" @click="handleReset">
            <RotateCcw :size="14" />
            {{ t('reset') }}
          </lew-button>
          <lew-button size="small" type="light" color="gray" @click="handleCopy">
            <Copy :size="14" />
            {{ t('copyJson') }}
          </lew-button>
          <lew-button size="small" @click="handleExport">
            <Download :size="14" />
            {{ t('exportJson') }}
          </lew-button>
        </div>
      </div>

      <div v-show="activeTab === 'preview'" class="preview-body lew-scrollbar">
        <div class="preview-canvas">
          <div class="preview-canvas-header">
            <div class="preview-canvas-title">
              {{ schema.title || t('untitled') }}
            </div>
            <div v-if="schema.description" class="preview-canvas-desc">
              {{ schema.description }}
            </div>
          </div>
          <lew-form
            v-if="stats.fields"
            :key="formKey"
            ref="previewFormRef"
            v-bind="schema.form"
          />
          <div v-else class="preview-empty">
            {{ t('empty') }}
          </div>
        </div>
      </div>

      <div v-show="activeTab === 'json'" class="json-body">
        <div class="json-tips">
          <Braces :size="14" />
          <span>{{ t('jsonTips') }}</span>
        </div>
        <textarea
          v-model="jsonText"
          class="json-editor lew-scrollbar"
          spellcheck="false"
        />
        <div class="json-footer">
          <lew-button size="small" type="light" color="gray" :disabled="!jsonDirty" @click="handleDiscardJSON">
            {{ t('discard') }}
          </lew-button>
          <lew-button size="small" :disabled="!jsonDirty" @click="handleApplyJSON">
            {{ t('apply') }}
          </lew-button>
        </div>
      </div>
    </section>

    <aside class="designer-aside">
      <DesignerChat
        :messages="messages"
        :generating="generating"
        :configured="isConfigured"
        :model="modelLabel"
        :active-message-id="activeMessageId"
        @send="handleSend"
        @stop="handleStop"
        @retry="handleRetry"
        @restore="handleRestore"
        @clear="handleClear"
        @settings="settingsVisible = true"
      />
    </aside>

    <DesignerSettings
      v-model:visible="settingsVisible"
      :config="config"
      @save="handleSaveConfig"
    />

    <lew-modal
      v-model:visible="dataVisible"
      :title="t('formData')"
      width="560px"
      close-by-esc
      close-on-click-overlay
      :footer-buttons="[{ props: { type: 'fill', size: 'small', text: t('close') } }]"
    >
      <div class="data-modal">
        <div class="data-modal-tips">
          <ShieldCheck :size="16" />
          <span>{{ t('validatePass') }}</span>
        </div>
        <pre class="lew-scrollbar">{{ JSON.stringify(formData, null, 2) }}</pre>
      </div>
    </lew-modal>
  </div>
</template>

<style lang="scss" scoped>
.form-designer {
  display: flex;
  height: calc(100vh - 60px);
  border-top: var(--lew-border);
  background-color: var(--lew-bgcolor-2);
  box-sizing: border-box;
}

.designer-preview {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}

.preview-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-shrink: 0;
  height: 56px;
  padding: 0 20px;
  border-bottom: var(--lew-border);
  background-color: var(--lew-bgcolor-0);
  box-sizing: border-box;

  .preview-heading {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    white-space: nowrap;
  }

  .preview-heading-title {
    font-size: 15px;
    font-weight: 600;
    color: var(--lew-text-color-1);
  }

  .preview-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }
}

.preview-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 32px;
  box-sizing: border-box;
}

.preview-canvas {
  max-width: 960px;
  margin: 0 auto;
  padding: 36px 40px 44px;
  background-color: var(--lew-bgcolor-0);
  border-radius: var(--lew-border-radius-medium);
  box-shadow: var(--lew-pop-shadow);
  box-sizing: border-box;

  .preview-canvas-header {
    margin-bottom: 32px;
  }

  .preview-canvas-title {
    font-size: 22px;
    font-weight: 700;
    color: var(--lew-text-color-0);
  }

  .preview-canvas-desc {
    margin-top: 8px;
    font-size: 13px;
    line-height: 1.6;
    color: var(--lew-text-color-5);
  }
}

.preview-empty {
  padding: 60px 0;
  font-size: 13px;
  text-align: center;
  color: var(--lew-text-color-5);
}

.json-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  padding: 16px 20px 20px;
  box-sizing: border-box;
  gap: 12px;

  .json-tips {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: var(--lew-text-color-5);
  }

  .json-editor {
    flex: 1;
    min-height: 0;
    width: 100%;
    padding: 16px;
    font-family: Menlo, Monaco, Consolas, 'Courier New', monospace;
    font-size: 12px;
    line-height: 1.6;
    color: var(--lew-text-color-1);
    background-color: var(--lew-bgcolor-0);
    border: var(--lew-border);
    border-radius: var(--lew-border-radius-small);
    outline: none;
    resize: none;
    box-sizing: border-box;
    tab-size: 2;
    transition: border-color var(--lew-form-transition-ease);

    &:focus {
      border-color: var(--lew-color-primary);
    }
  }

  .json-footer {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
  }
}

.designer-aside {
  flex-shrink: 0;
  width: 400px;
  border-left: var(--lew-border);
}

.data-modal {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 24px 4px;
  box-sizing: border-box;

  .data-modal-tips {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: var(--lew-color-green-dark);
  }

  pre {
    max-height: 50vh;
    margin: 0;
    padding: 16px;
    overflow: auto;
    font-size: 12px;
    line-height: 1.6;
    background-color: var(--lew-bgcolor-2);
    border-radius: var(--lew-border-radius-small);
  }
}

@media (max-width: 1024px) {
  .form-designer {
    flex-direction: column;
    height: auto;
    min-height: calc(100vh - 60px);
  }

  .preview-toolbar {
    flex-wrap: wrap;
    height: auto;
    padding: 12px 16px;
  }

  .preview-body {
    padding: 16px;
  }

  .preview-canvas {
    padding: 24px 20px;
  }

  .json-body {
    min-height: 60vh;
  }

  .designer-aside {
    width: 100%;
    height: 80vh;
    border-left: none;
    border-top: var(--lew-border);
  }
}
</style>
