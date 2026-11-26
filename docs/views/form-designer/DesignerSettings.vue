<script setup lang="ts">
import type { LewFormOption } from 'lew-ui'
import type { Ref } from 'vue'
import type { DeepSeekConfig, DeepSeekEffort, DeepSeekModelInfo } from './deepseek'
import { Info, RefreshCw, ShieldCheck } from '@lucide/vue'
import { useLocalStorage } from '@vueuse/core'
import * as Yup from 'yup'
import {
  BUILTIN_DEEPSEEK_MODELS,
  DEEPSEEK_EFFORTS,
  isOfficialDeepSeekURL,
  listModels,
  RECOMMENDED_DEEPSEEK_EFFORT,
  RECOMMENDED_DEEPSEEK_MODEL,
} from './deepseek'
import { getErrorText, getModelDescription, getModelName, isBuiltinModel, t } from './utils'

const props = defineProps<{
  config: DeepSeekConfig
}>()

const emit = defineEmits<{
  save: [config: DeepSeekConfig]
}>()

const visible = defineModel<boolean>('visible', { default: false })

const URL_PATTERN = /^https?:\/\/\S+$/i
const MODEL_ID_PATTERN = /^[\w.:/@-]+$/
const MAX_FETCHED_MODELS = 20

const formRef = ref()
const selectedModel = ref(props.config.model)
const customModel = ref('')
const modelError = ref('')
const draftEffort = ref<DeepSeekEffort>(props.config.effort)
const currentBaseURL = ref(props.config.baseURL)
const refreshing = ref(false)
const fetchedCache = useLocalStorage('lew-form-designer:model-list', {
  baseURL: '',
  models: [],
}) as Ref<{ baseURL: string, models: DeepSeekModelInfo[] }>

const draftModel = computed(() => customModel.value.trim() || selectedModel.value)
const isOfficial = computed(() => isOfficialDeepSeekURL(currentBaseURL.value))

function normalizeURL(url: string) {
  return String(url || '').trim().replace(/\/+$/, '').toLowerCase()
}

const fetchedModels = computed(() =>
  normalizeURL(fetchedCache.value.baseURL) === normalizeURL(currentBaseURL.value)
    ? fetchedCache.value.models || []
    : [],
)

const options = computed<LewFormOption[]>(() => [
  {
    field: 'apiKey',
    label: 'API Key',
    as: 'input',
    rule: Yup.string().trim().required(t('apiKeyRequired')),
    props: {
      type: 'password',
      showPassword: true,
      clearable: true,
      placeholder: 'sk-...',
    },
  },
  {
    field: 'baseURL',
    label: t('baseURL'),
    as: 'input',
    tips: t('baseURLTips'),
    rule: Yup.string().trim().matches(URL_PATTERN, t('baseURLInvalid')).required(t('baseURLInvalid')),
    props: {
      clearable: true,
      placeholder: 'https://api.deepseek.com',
    },
  },
])

const modelList = computed<DeepSeekModelInfo[]>(() => {
  let list: DeepSeekModelInfo[] = BUILTIN_DEEPSEEK_MODELS
  if (fetchedModels.value.length) {
    const fetchedMap = new Map(fetchedModels.value.map(model => [model.id, model]))
    list = [
      ...BUILTIN_DEEPSEEK_MODELS
        .filter(model => fetchedMap.has(model.id))
        .map(model => ({ ...model, ...pickDefined(fetchedMap.get(model.id)!) })),
      ...fetchedModels.value.filter(model => !isBuiltinModel(model.id)),
    ]
  }
  return list
})

const hasNewerModels = computed(() => isOfficial.value && modelList.value.some(model => !isBuiltinModel(model.id)))
const showProxyHint = computed(() => !isOfficial.value && !fetchedModels.value.length)
const customModelNotOffered = computed(() =>
  Boolean(customModel.value.trim())
  && fetchedModels.value.length > 0
  && !fetchedModels.value.some(model => model.id === customModel.value.trim()),
)

const modelCards = computed(() =>
  modelList.value.map((model) => {
    const tags: { text: string, color: 'green' | 'blue' | 'orange' }[] = []
    if (model.id === RECOMMENDED_DEEPSEEK_MODEL) {
      tags.push({ text: t('tagRecommended'), color: 'green' })
      if (!hasNewerModels.value)
        tags.push({ text: t('tagLatest'), color: 'blue' })
    }
    else if (!isBuiltinModel(model.id) && isOfficial.value) {
      tags.push({ text: t('tagNew'), color: 'orange' })
    }
    return {
      id: model.id,
      name: getModelName(model),
      desc: getModelDescription(model),
      tags,
      checked: !customModel.value.trim() && selectedModel.value === model.id,
    }
  }),
)

const currentModel = computed(() => modelList.value.find(model => model.id === draftModel.value))

function isEffortSupported(effort: DeepSeekEffort) {
  const levels = currentModel.value?.effortLevels
  return effort === 'disabled' || !levels || levels.includes(effort)
}

const effortCards = computed(() =>
  DEEPSEEK_EFFORTS.map(effort => ({
    value: effort,
    title: t(`efforts.${effort}.title`),
    desc: t(`efforts.${effort}.desc`),
    supported: isEffortSupported(effort),
    recommended: effort === RECOMMENDED_DEEPSEEK_EFFORT,
  })),
)

function pickDefined<T extends object>(value: T): Partial<T> {
  return Object.fromEntries(Object.entries(value).filter(([, item]) => item !== undefined)) as Partial<T>
}

function ensureEffortSupported() {
  if (!isEffortSupported(draftEffort.value)) {
    draftEffort.value = isEffortSupported(RECOMMENDED_DEEPSEEK_EFFORT) ? RECOMMENDED_DEEPSEEK_EFFORT : 'disabled'
  }
}

function selectModel(id: string) {
  selectedModel.value = id
  customModel.value = ''
  modelError.value = ''
  ensureEffortSupported()
}

function handleCustomModelChange() {
  modelError.value = ''
  ensureEffortSupported()
}

function selectEffort(effort: DeepSeekEffort) {
  if (isEffortSupported(effort)) {
    draftEffort.value = effort
  }
}

// 列表变化时让当前模型落在卡片或手动填写框中的一处，避免选中项被隐藏
function syncModelSelection() {
  const model = draftModel.value
  if (!model)
    return
  const inList = modelList.value.some(item => item.id === model)
  selectedModel.value = inList ? model : ''
  customModel.value = inList ? '' : model
}

watch(modelList, syncModelSelection)

function handleFormChange(form: Record<string, any>) {
  currentBaseURL.value = String(form?.baseURL || '').trim()
}

function fillForm() {
  const { apiKey, baseURL, model, effort } = props.config
  formRef.value?.setForm({ apiKey, baseURL })
  currentBaseURL.value = baseURL
  selectedModel.value = model
  customModel.value = ''
  modelError.value = ''
  draftEffort.value = effort
  syncModelSelection()
}

watch(visible, (value) => {
  if (value) {
    nextTick(fillForm)
  }
})

async function refreshModels() {
  const { apiKey, baseURL } = formRef.value?.getForm() || {}
  const key = String(apiKey || '').trim()
  const url = String(baseURL || '').trim()
  if (!key || !URL_PATTERN.test(url)) {
    LewMessage.warning(t('modelRefreshNeedKey'))
    return
  }

  refreshing.value = true
  try {
    const list = await listModels({ config: { apiKey: key, baseURL: url } })
    const deepseekModels = list.filter(model => /deepseek/i.test(model.id))
    const models = (deepseekModels.length ? deepseekModels : list).slice(0, MAX_FETCHED_MODELS)
    if (!models.length) {
      LewMessage.warning(t('modelRefreshEmpty'))
      return
    }
    currentBaseURL.value = url
    fetchedCache.value = { baseURL: url, models }
    LewMessage.success(t('modelRefreshed', { count: models.length }))
  }
  catch (error) {
    LewMessage.error(getErrorText(error))
  }
  finally {
    refreshing.value = false
  }
}

async function save() {
  const model = draftModel.value
  modelError.value = !model ? t('modelRequired') : MODEL_ID_PATTERN.test(model) ? '' : t('modelInvalid')
  const valid = await formRef.value?.validate()
  if (!valid || modelError.value) {
    return false
  }
  const { apiKey, baseURL } = formRef.value.getForm()
  emit('save', {
    apiKey: String(apiKey || '').trim(),
    baseURL: String(baseURL || '').trim(),
    model,
    effort: draftEffort.value,
  })
  LewMessage.success(t('saved'))
}
</script>

<template>
  <lew-modal
    v-model:visible="visible"
    :title="t('settings')"
    width="580px"
    close-by-esc
    :footer-buttons="[
      { props: { type: 'light', color: 'gray', size: 'small', text: t('cancel') } },
      { props: { type: 'fill', color: 'primary', size: 'small', text: t('save'), request: save } },
    ]"
  >
    <div class="designer-settings">
      <lew-form
        ref="formRef"
        direction="y"
        :options="options"
        @mounted="fillForm"
        @change="handleFormChange"
      />

      <section class="settings-section">
        <div class="settings-section-header">
          <div>
            <div class="settings-section-title">
              {{ t('model') }}
            </div>
            <div class="settings-section-hint">
              {{ t('modelHint') }}
            </div>
          </div>
          <lew-button
            type="text"
            size="small"
            :loading="refreshing"
            @click="refreshModels"
          >
            <RefreshCw :size="14" />
            {{ t('modelRefresh') }}
          </lew-button>
        </div>
        <div v-if="showProxyHint" class="settings-proxy-hint">
          <Info :size="14" />
          <span>{{ t('modelProxyHint') }}</span>
        </div>
        <div class="settings-models" role="radiogroup" :aria-label="t('model')">
          <div
            v-for="model in modelCards"
            :key="model.id"
            class="settings-card settings-model"
            :class="{ 'settings-card-active': model.checked }"
            role="radio"
            tabindex="0"
            :aria-checked="model.checked"
            @click="selectModel(model.id)"
            @keydown.enter.space.prevent="selectModel(model.id)"
          >
            <span class="settings-radio" />
            <div class="settings-model-main">
              <div class="settings-model-head">
                <span class="settings-card-title">{{ model.name }}</span>
                <lew-tag
                  v-for="tag in model.tags"
                  :key="tag.text"
                  type="light"
                  size="small"
                  :color="tag.color"
                >
                  {{ tag.text }}
                </lew-tag>
                <span class="settings-model-id">{{ model.id }}</span>
              </div>
              <div class="settings-card-desc">
                {{ model.desc }}
              </div>
            </div>
          </div>
        </div>
        <div class="settings-custom-model">
          <lew-input
            v-model="customModel"
            size="small"
            clearable
            :placeholder="t('modelCustomPlaceholder')"
            @change="handleCustomModelChange"
          />
          <div v-if="modelError" class="settings-custom-model-error">
            {{ modelError }}
          </div>
          <div v-else-if="customModelNotOffered" class="settings-custom-model-warning">
            {{ t('modelNotOffered', { model: customModel.trim() }) }}
          </div>
        </div>
      </section>

      <section class="settings-section">
        <div class="settings-section-header">
          <div>
            <div class="settings-section-title">
              {{ t('effort') }}
            </div>
            <div class="settings-section-hint">
              {{ t('effortHint') }}
            </div>
          </div>
        </div>
        <div class="settings-efforts" role="radiogroup" :aria-label="t('effort')">
          <div
            v-for="effort in effortCards"
            :key="effort.value"
            class="settings-card settings-effort"
            :class="{
              'settings-card-active': draftEffort === effort.value,
              'settings-card-disabled': !effort.supported,
            }"
            role="radio"
            :tabindex="effort.supported ? 0 : -1"
            :aria-checked="draftEffort === effort.value"
            :aria-disabled="!effort.supported"
            @click="selectEffort(effort.value)"
            @keydown.enter.space.prevent="selectEffort(effort.value)"
          >
            <div class="settings-effort-head">
              <span class="settings-card-title">{{ effort.title }}</span>
              <lew-tag
                v-if="effort.recommended"
                type="light"
                size="small"
                color="green"
              >
                {{ t('tagRecommended') }}
              </lew-tag>
            </div>
            <div class="settings-card-desc">
              {{ effort.supported ? effort.desc : t('effortUnsupported') }}
            </div>
          </div>
        </div>
      </section>

      <div class="designer-settings-notice">
        <ShieldCheck :size="16" />
        <span>{{ t('keyNotice') }}</span>
      </div>
    </div>
  </lew-modal>
</template>

<style lang="scss" scoped>
.designer-settings {
  display: flex;
  flex-direction: column;
  gap: 22px;
  max-height: 68vh;
  overflow-y: auto;
  padding: 20px 24px 8px;
  box-sizing: border-box;
}

.settings-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.settings-section-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}

.settings-section-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--lew-text-color-1);
}

.settings-section-hint {
  margin-top: 4px;
  font-size: 12px;
  line-height: 1.5;
  color: var(--lew-text-color-5);
}

.settings-card {
  position: relative;
  padding: 12px 14px;
  border: 1px solid var(--lew-bgcolor-3);
  border-radius: var(--lew-border-radius-small);
  background-color: var(--lew-bgcolor-0);
  box-sizing: border-box;
  cursor: pointer;
  outline: none;
  transition:
    border-color var(--lew-form-transition-ease),
    background-color var(--lew-form-transition-ease),
    box-shadow var(--lew-form-transition-ease);

  &:hover {
    border-color: var(--lew-color-primary-light-active);
    background-color: var(--lew-bgcolor-2);
  }

  &:focus-visible {
    box-shadow: 0 0 0 3px var(--lew-color-primary-light);
  }
}

.settings-card-active,
.settings-card-active:hover {
  border-color: var(--lew-color-primary);
  background-color: var(--lew-color-primary-light);
}

.settings-card-disabled,
.settings-card-disabled:hover {
  border-color: var(--lew-bgcolor-3);
  background-color: var(--lew-bgcolor-2);
  opacity: 0.5;
  cursor: not-allowed;
}

.settings-card-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--lew-text-color-1);
}

.settings-card-desc {
  margin-top: 4px;
  font-size: 12px;
  line-height: 1.6;
  color: var(--lew-text-color-5);
}

.settings-models {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.settings-model {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.settings-radio {
  flex-shrink: 0;
  width: 14px;
  height: 14px;
  margin-top: 3px;
  border: 1.5px solid var(--lew-text-color-6);
  border-radius: 50%;
  box-sizing: border-box;
  transition:
    border-color var(--lew-form-transition-ease),
    border-width var(--lew-form-transition-ease);
}

.settings-card-active .settings-radio {
  border-width: 4px;
  border-color: var(--lew-color-primary);
}

.settings-model-main {
  flex: 1;
  min-width: 0;
}

.settings-model-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.settings-model-id {
  margin-left: auto;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  color: var(--lew-text-color-5);
}

.settings-proxy-hint {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  padding: 8px 10px;
  font-size: 12px;
  line-height: 1.6;
  color: var(--lew-color-blue-dark);
  background-color: var(--lew-color-blue-light);
  border-radius: var(--lew-border-radius-small);

  svg {
    flex-shrink: 0;
    margin-top: 3px;
  }
}

.settings-custom-model-error,
.settings-custom-model-warning {
  margin-top: 6px;
  font-size: 12px;
  line-height: 1.5;
}

.settings-custom-model-error {
  color: var(--lew-color-error);
}

.settings-custom-model-warning {
  color: var(--lew-color-orange-dark);
}

.settings-efforts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.settings-effort-head {
  display: flex;
  align-items: center;
  gap: 6px;
}

.designer-settings-notice {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 10px 12px;
  font-size: 12px;
  line-height: 1.6;
  color: var(--lew-color-green-dark);
  background-color: var(--lew-color-green-light);
  border-radius: var(--lew-border-radius-small);

  svg {
    flex-shrink: 0;
    margin-top: 2px;
  }
}
</style>
